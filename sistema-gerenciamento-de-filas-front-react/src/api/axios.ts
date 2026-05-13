import axios from 'axios'
import { useAuthStore } from '../store/useAuthStore'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
})

// Interceptor de requisição
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token
    if (token) {
    
      const cleanToken = token.replace(/"/g, '').trim()
      config.headers.set('Authorization', `Bearer ${cleanToken}`)
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

export default api