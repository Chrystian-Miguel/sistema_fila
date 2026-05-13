import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { authService } from '../../api/services/auth.service'
import { useAuthStore } from '../../store/useAuthStore'
import './formularioDeLogin.css'

// 1. Definir o schema de validação com Zod
const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  senha: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres'),
})

// Exportar o tipo inferido do schema para usar no serviço
export type LoginSchema = z.infer<typeof loginSchema>

export default function Login() {
  const navigate = useNavigate()
  const { setToken } = useAuthStore()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  })

  // 2. Função que será chamada na submissão do formulário
  const onSubmit = async (data: LoginSchema) => {
    try {
      const responseData = await authService.login(data)

      // --- DEBUG: Visualizar o Token ---
      console.log('Token Bruto:', responseData.token)
      try {
        // Decodifica a segunda parte do token (payload) para ver os dados
        const payload = JSON.parse(atob(responseData.token.split('.')[1]))
        console.log('Parâmetros do Token (Claims):', payload)
      } catch (e) {
        console.error('Erro ao decodificar token para visualização', e)
      }
      // --------------------------------

      const user = {
        id: responseData.id, // Certifique-se que sua API retorna o ID aqui
        nome: responseData.nome,
        email: responseData.email,
        role: responseData.role,
      }

      setToken(responseData.token, user) // Salva o token e o usuário no estado global

      // Redireciona com base no papel (role) do usuário
      switch (user.role) {
        case 'ADMIN':
          navigate('/painel-admin')
          break
        case 'ATENDENTE':
          navigate('/painel-atendente')
          break
        default: 
          navigate('/painel-usuario')
      }
    } catch (error) {
      // Define um erro genérico no formulário caso o login falhe
      setError('root', {
        type: 'manual',
        message: 'Email ou senha inválidos.',
      })
      console.error('Falha no login:', error)
    }
  }

  return (
    <div className="login-form-wrapper">
      <h1 className="login-title">Bem-vindo de volta!</h1>
      <p className="login-subtitle">Acesse sua conta para continuar.</p>
      {/* 3. Estrutura do formulário */}
      <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input id="email" {...register('email')} type="email" placeholder="seu@email.com" />
          {errors.email && <p className="error-message">{errors.email.message}</p>}
        </div>

        <div className="input-group">
          <label htmlFor="senha">Senha</label>
          <input id="senha" {...register('senha')} type="password" placeholder="Sua senha" />
          {errors.senha && <p className="error-message">{errors.senha.message}</p>}
        </div>

        {errors.root && <p className="error-message server-error">{errors.root.message}</p>}

        <button type="submit" className="login-button" disabled={isSubmitting}>
          {isSubmitting ? 'Entrando...' : 'Entrar'}
        </button>
        <Link to="/register" className="register-link">
          Não tem uma conta? Cadastre-se
        </Link>
      </form>
    </div>
  )
}