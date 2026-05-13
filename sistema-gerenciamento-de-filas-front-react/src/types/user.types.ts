export interface User {
  id?: string // ID não está na resposta de login, tornando-o opcional
  nome: string
  email: string
  role: 'ADMIN' | 'USER' | 'ATENDENTE' // Ajuste os papéis conforme sua API
}

export interface AuthResponse {
  token: string
  nome: string
  email: string
  role: 'ADMIN' | 'USER' | 'ATENDENTE'
}