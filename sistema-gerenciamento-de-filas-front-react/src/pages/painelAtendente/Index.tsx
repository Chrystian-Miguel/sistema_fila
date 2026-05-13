import { useEffect, useState } from 'react'
import { atendenteService } from '../../api/services/atendente.service'
import api from '../../api/axios'
import { useAuthStore } from '../../store/useAuthStore'
import './css/PainelAtendente.css'
import type { Caixa, SenhaAtendida, Setor } from '../../types/atendente.types'

export default function PainelAtendente() {
  const [step, setStep] = useState<'setor' | 'caixa' | 'painel'>('setor')
  const [setores, setSetores] = useState<Setor[]>([])
  const [guiches, setGuiches] = useState<Caixa[]>([])
  const [selectedSetor, setSelectedSetor] = useState<Setor | null>(null)
  const [selectedGuiche, setSelectedGuiche] = useState<Caixa | null>(null)
  const [senhaAtual, setSenhaAtual] = useState<SenhaAtendida | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { user } = useAuthStore()

  useEffect(() => {
    // Carrega os setores quando o componente é montado
    if (step === 'setor') {
      const fetchSetores = async () => {
        try {
          setError(null)
          const data = await atendenteService.getSetores()
          setSetores(data)
        } catch (err) {
          setError('Falha ao carregar setores. Tente novamente.')
          console.error(err)
        }
      }
      fetchSetores()
    }
    // Carrega os guichês quando um setor é selecionado
    else if (step === 'caixa' && selectedSetor) {
      const fetchGuiches = async () => {
        try {
          setError(null)
          const data = await atendenteService.getCaixasPorSetor(selectedSetor.id)
          setGuiches(data)
        } catch (err) {
          setError('Falha ao carregar guichês. Tente novamente.')
          console.error(err)
        }
      }
      fetchGuiches()
    }
  }, [step, selectedSetor])

  const handleSetorSelect = (setor: Setor) => {
    setSelectedSetor(setor)
    setStep('caixa')
  }

  const handleGuicheSelect = (guiche: Caixa) => {
    setSelectedGuiche(guiche)
    setStep('painel')
  }

  const handleChamarSenha = async (endpoint: string) => {
    if (!user || !selectedGuiche || !selectedSetor) return
    setError(null)
    try {
      // O endpoint e o corpo da requisição devem corresponder à sua API
      const response = await api.post<SenhaAtendida>(endpoint, {
        atendenteId: user.id,
        caixaId: selectedGuiche.id,
        servicoId: selectedSetor.id, // Verifique se é o ID do setor ou de um serviço específico
      })
      setSenhaAtual(response.data)
    } catch (err: any) {
      // A API pode retornar um 404 ou outra resposta quando não há senhas
      if (err.response && err.response.status === 404) {
        setError('Nenhuma senha disponível para chamada no momento.')
      } else {
        setError('Ocorreu um erro ao chamar a senha.')
      }
      setSenhaAtual(null)
      console.error(err)
    }
  }

  const handleFinalizarAtendimento = async () => {
    if (!senhaAtual) return;
    try {
      // Adicione aqui a chamada para a API para finalizar o atendimento, se houver
      // await api.post(`/api/fila/finalizar/${senhaAtual.id}`)
      setSenhaAtual(null)
    } catch (err) {
      setError('Erro ao finalizar atendimento.')
      console.error(err)
    }
  }

  const handleVoltar = () => {
    setSenhaAtual(null)
    setError(null)
    if (step === 'painel') {
      setStep('caixa')
    } else if (step === 'caixa') {
      setStep('setor')
    }
  }

  const renderStep = () => {
    switch (step) {
      case 'setor':
        return (
          <div className="selection-container">
            <h1>Selecione o Setor de Atendimento</h1>
            {error && <p className="error-message">{error}</p>}
            <div className="options-grid">
              {setores.map((setor) => (
                <button key={setor.id} onClick={() => handleSetorSelect(setor)} className="option-button">
                  {setor.nome}
                </button>
              ))}
            </div>
          </div>
        )
      case 'caixa':
        return (
          <div className="selection-container">
            <h1>Selecione o Guichê/Caixa</h1>
            {error && <p className="error-message">{error}</p>}
            <div className="options-grid">
              {guiches.map((guiche) => (
                <button key={guiche.id} onClick={() => handleGuicheSelect(guiche)} className="option-button">
                  {guiche.nome || guiche.descricao}
                </button>
              ))}
            </div>
            <button onClick={handleVoltar} className="btn-secondary" style={{ marginTop: '2rem' }}>
              Voltar para Setores
            </button>
          </div>
        )
      case 'painel':
        return (
          <div className="call-panel">
            <div className="panel-header">
              <h2>{selectedSetor?.nome} - {selectedGuiche?.nome || selectedGuiche?.descricao}</h2>
              <button onClick={handleVoltar} className="btn-secondary">Trocar Guichê</button>
            </div>
            <div className="senha-display">
              {senhaAtual ? (
                <>
                  <span className="senha-label">Senha Chamada</span>
                  <span className="senha-numero">{senhaAtual.senha}</span>
                  <span className="senha-servico">{senhaAtual.nomeServico}</span>
                </>
              ) : (
                <span className="senha-placeholder">Aguardando chamada...</span>
              )}
            </div>
            {error && <p className="error-message">{error}</p>}
            <div className="action-buttons">
              <button onClick={() => handleChamarSenha('/api/fila/chamar-proxima')} className="btn-call">Chamar Próxima</button>
              <button onClick={() => handleChamarSenha('/api/fila/chamar-proxima-prioritaria')} className="btn-call btn-prioridade">Prioritária</button>
              <button onClick={() => handleChamarSenha('/api/fila/chamar-proxima-normal')} className="btn-call btn-normal">Normal</button>
              {senhaAtual && <button onClick={handleFinalizarAtendimento} className="btn-finish">Finalizar Atendimento</button>}
            </div>
          </div>
        )
    }
  }

  return (
    <div className="atendente-container">
      {renderStep()}
    </div>
  )
}