import { Link, useNavigate } from 'react-router-dom'
import Footer from '../../components/../components/../components/foterPublic/Index'
import Navbar from '../../components/../components/../components/navbarPublic/Index'
import { useAuthStore } from '../../store/useAuthStore'

export default function PerfilPage() {
  const { user, clearAuth } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    clearAuth() // Limpa o token e os dados do usuário do estado e do localStorage
    navigate('/login') // Redireciona para a página de login
  }

  return (
    <>
      <Navbar />
      <div style={{ padding: '2rem', minHeight: '70vh' }}>
        <h1>Página de Perfil</h1>
        {user && (
          <div>
            <p>Olá, <strong>{user.nome}</strong>! Bem-vindo ao seu perfil.</p>
            <p>Email: {user.email}</p>
            <p>Nível de Acesso: {user.role}</p>

            {/* Botão que leva ao painel específico do usuário */}
            <div style={{ marginTop: '2rem' }}>
              <button onClick={handleLogout} className="btn-default" style={{ backgroundColor: '#dc3545', color: 'white', borderColor: '#dc3545' }}>Sair</button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}