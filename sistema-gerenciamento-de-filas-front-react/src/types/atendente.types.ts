export interface Setor {
  id: number
  nome: string
}

export interface Caixa {
  id: number
  nome: string
  tag: string
  descricao: string
}

export interface SenhaAtendida {
  senha: string
  status: string
  prioridade: string
  setor: string
  nomeServico: string
  dataDeCriacao: string
  dataDeProcessamento: string
  dataDeConclusao: string | null
  atendidoPor: string
  nomeCaixa: string
}

export interface ChamarSenhaPayload {
  atendenteId: number
  caixaId: number
}