import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { totemService } from '../../api/services/totem.service'
import type {
  Prioridade,
  SenhaGerada,
  Servico,
} from '../../types/totem.types'
import './css/Totem.css'

export default function TotemPanel() {
  const { setorId } = useParams<{ setorId: string }>()

  const [step, setStep] = useState<'servicos' | 'prioridades' | 'senha'>(
    'servicos',
  )
  const [servicos, setServicos] = useState<Servico[]>([])
  const [prioridades, setPrioridades] = useState<Prioridade[]>([])
  const [selectedServico, setSelectedServico] = useState<Servico | null>(null)
  const [generatedSenha, setGeneratedSenha] = useState<SenhaGerada | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Carrega os serviços do setor ao iniciar
  useEffect(() => {
    if (!setorId) {
      setError('ID do setor não fornecido.')
      setLoading(false)
      return
    }
    totemService
      .getServicosPorSetor(setorId)
      .then((data) => setServicos(data))
      .catch(() => setError('Falha ao carregar os serviços.'))
      .finally(() => setLoading(false))
  }, [setorId])

  // Ação ao selecionar um serviço
  const handleSelectServico = async (servico: Servico) => {
    setSelectedServico(servico)
    setLoading(true)
    try {
      const data = await totemService.getPrioridades()
      setPrioridades(data)
      setStep('prioridades')
    } catch {
      setError('Falha ao carregar as prioridades.')
    } finally {
      setLoading(false)
    }
  }

  // Ação ao selecionar uma prioridade
  const handleSelectPrioridade = async (prioridade: Prioridade) => {
    if (!selectedServico) return
    setLoading(true)
    try {
      const data = await totemService.gerarSenha(selectedServico.id, prioridade.id)
      setGeneratedSenha(data)
      setStep('senha')
    } catch {
      setError('Falha ao gerar a senha.')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="totem-container"><p>Carregando...</p></div>
  if (error) return <div className="totem-container"><p className="error-message">{error}</p></div>

  return (
    <div className="totem-container">
      <div className="totem-card">
        {step === 'servicos' && (
          <>
            <h1 className="totem-title">Escolha o Serviço</h1>
            <div className="options-grid">
              {servicos.map((servico) => (
                <button key={servico.id} className="option-button" onClick={() => handleSelectServico(servico)}>
                  {servico.descricao}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'prioridades' && (
          <>
            <h1 className="totem-title">Selecione a Prioridade</h1>
            <div className="options-grid">
              {prioridades.map((prioridade) => (
                <button key={prioridade.id} className="option-button" onClick={() => handleSelectPrioridade(prioridade)}>
                  {prioridade.descricao}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'senha' && generatedSenha && (
          <div className="senha-gerada-container">
            <h1 className="totem-title">Sua Senha</h1>
            <p className="senha-numero">{generatedSenha.numeroSenha}</p>
            <p className="senha-servico">Serviço: {selectedServico?.descricao}</p>
            <p className="senha-info">Dirija-se ao guichê quando sua senha for chamada.</p>
          </div>
        )}
      </div>
    </div>
  )
}