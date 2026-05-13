import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

import api from '../api/axios' // Corrigido: Importando a mesma instância 'api' usada nos services.
import Swal from 'sweetalert2'
import { useAuthStore } from '../store/useAuthStore'

export function AuthInterceptor({ children }: { children: ReactNode }) {
  const navigate = useNavigate()

  const { clearAuth } = useAuthStore()
  const [isInterceptorSetup, setIsInterceptorSetup] = useState(false)

  useEffect(() => {

    const interceptor = api.interceptors.response.use(
      (response) => response,
      async (error) => {
 
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
          const data = error.response.data

          // Verifica se é o erro específico OU um erro genérico de permissão (403/401)
          // Isso garante que o popup abra mesmo se o backend mandar um erro padrão
          if ((data && data.error === 'Acesso negado') || error.response.status === 403 || error.response.status === 401) {
            
            const errorMessage = data?.message || 'Sua sessão expirou ou você não tem permissão. Faça login novamente.'
            const errorTitle = data?.error || 'Acesso Negado'

            // 1. Exibe o Popup com a mensagem do backend
            await Swal.fire({
              icon: 'error',
              title: errorTitle,
              text: errorMessage,
              confirmButtonText: 'Fazer Login',
              confirmButtonColor: '#d33',
              allowOutsideClick: false, // Impede que o usuário feche o modal clicando fora
              backdrop: true
            })

            // 2. Realiza o Logout (limpa o estado do usuário)
            clearAuth()

            // 3. Redireciona para a tela de login
            navigate('/login')

            // 4. TRUQUE: Retorna uma Promise que nunca resolve.
            // Isso impede que o .catch() do PainelAtendente seja executado,
            // evitando que a mensagem "Falha ao carregar setores" apareça enquanto redireciona.
            return new Promise(() => {})
          }
        }
        // É importante rejeitar a promise para que outros tratamentos de erro possam ser executados
        return Promise.reject(error)
      }
    )

    // Marca que o interceptor foi configurado com sucesso
    setIsInterceptorSetup(true)

    // Função de limpeza: remove o interceptor quando o componente for desmontado para evitar duplicidade
    return () => {
      api.interceptors.response.eject(interceptor)
    }
  }, [navigate, clearAuth])

  // Só renderiza o restante da aplicação (children) DEPOIS que o interceptor estiver pronto
  return isInterceptorSetup ? <>{children}</> : null
}