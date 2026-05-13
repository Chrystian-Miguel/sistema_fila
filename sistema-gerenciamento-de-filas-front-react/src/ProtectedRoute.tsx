import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from './store/useAuthStore'
import type { User } from './types/user.types'

interface ProtectedRouteProps {
  allowedRoles?: User['role'][]
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user } = useAuthStore()
  const location = useLocation()

  // 1. Verifica se o usuário está logado
  if (!user) {
    // Redireciona para a página de login, guardando a página que ele tentou acessar
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  const userRole = user.role ? user.role.toString().toUpperCase().replace('ROLE_', '') : ''

  // 2. Verifica se a rota exige um papel específico e se o usuário tem permissão
  if (allowedRoles && !allowedRoles.includes(userRole as User['role'])) {
    // O usuário está logado, mas não tem a permissão correta.
    // Redireciona para uma página de "Não Autorizado" ou para a home.
    // Por simplicidade, vamos redirecionar para a home.
    return <Navigate to="/" replace />
  }

  // 3. Se tudo estiver certo, renderiza a rota filha
  return <Outlet />
}