export interface Servico {
  id: number
  descricao: string
  tempoMedioAtendimento: number
  tag: string
  setorId: number
}

export interface Prioridade {
  id: number
  descricao: string
}

export interface SenhaGerada {
  id: number
  numeroSenha: string
  dataHoraEmissao: string
  status: string
  servicoId: number
  prioridadeId: number
}