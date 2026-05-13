import api from '../axios'
import type { AuthResponse } from '../../types/user.types'
import type { LoginSchema } from '../../components/formularioDeLogin/formularioDeLogin'

export const authService = {
  async login(credentials: LoginSchema): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(
      `/auth/login`,
      credentials,
    )
    return response.data
  },
}