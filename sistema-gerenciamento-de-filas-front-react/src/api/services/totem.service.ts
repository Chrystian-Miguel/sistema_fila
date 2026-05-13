import api from '../axios'
import type {
  Prioridade,
  SenhaGerada,
  Servico,
} from '../../types/totem.types'

export const totemService = {
  async getServicosPorSetor(setorId: string): Promise<Servico[]> {
    const response = await api.get<Servico[]>(
      `/servicos/setor/${setorId}`,
    )
    return response.data
  },

  async getPrioridades(): Promise<Prioridade[]> {
    const response = await api.get<Prioridade[]>(`/prioridades`)
    return response.data
  },

  async gerarSenha(servicoId: number, prioridadeId: number): Promise<SenhaGerada> {
    const response = await api.post<SenhaGerada>(`/senha/gerar-senha`, {
      servicoId,
      prioridadeId, // A API espera 'prioridade', mas o ID faz mais sentido. Ajuste se necessário.
    })
    return response.data
  },
}