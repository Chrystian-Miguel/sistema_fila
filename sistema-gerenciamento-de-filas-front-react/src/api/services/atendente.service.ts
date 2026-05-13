import api from '../axios'
import type {
  Caixa,
  ChamarSenhaPayload,
  SenhaAtendida,
  Setor,
} from '../../types/atendente.types'

export const atendenteService = {
  
  async getSetores(): Promise<Setor[]> {
    const response = await api.get<Setor[]>(`/setores`)
    return response.data
  },

  async getCaixasPorSetor(setorId: number): Promise<Caixa[]> {
    const response = await api.get<Caixa[]>(`/caixas/setor/${setorId}`)
    return response.data
  },

  async chamarProxima(payload: ChamarSenhaPayload): Promise<SenhaAtendida> {
    const response = await api.post<SenhaAtendida>(
      `/fila/chamar-proxima`,
      payload,
    )
    return response.data
  },

  async chamarProximaPrioritaria(
    payload: ChamarSenhaPayload,
  ): Promise<SenhaAtendida> {
    const response = await api.post<SenhaAtendida>(
      `/fila/chamar-proxima-prioritaria`,
      payload,
    )
    return response.data
  },

  async chamarProximaNormal(
    payload: ChamarSenhaPayload,
  ): Promise<SenhaAtendida> {
    const response = await api.post<SenhaAtendida>(
      `/fila/chamar-proxima-normal`,
      payload,
    )
    return response.data
  },
}
