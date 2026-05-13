import { useState } from 'react'
import { FaBars, FaXmark, FaUser, FaRightFromBracket, FaCaretDown, FaTableColumns } from 'react-icons/fa6'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Logo from '../../../public/Logo2.png'
import NavItem, {
  type NavItemInterface,
} from '../../components/navbarPublic/NavItem.tsx'
import { useAuthStore } from '../../store/useAuthStore'
import type { User } from '../../types/user.types'
import './css/index.css'

export default function Navbar() {
  const items: NavItemInterface[] = [
    {
      url: '/',
      label: 'Home',
    },
    {
      url: '/about',
      label: 'Sobre',
    },
  ]

  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [openMenu, setOpenMenu] = useState<boolean>(false)
  const [showUserMenu, setShowUserMenu] = useState<boolean>(false)
  const { user, clearAuth } = useAuthStore()

  // Função para determinar o link do painel com base no papel do usuário
  const getDashboardLink = (role: User['role'] | string) => {
    const normalizedRole = role ? role.toString().toUpperCase().replace('ROLE_', '') : ''

    switch (normalizedRole) {
      case 'ADMIN':
        return '/painel-admin'
      case 'ATENDENTE':
        return '/painel-atendente'
      default:
        return null
    }
  }

  const handleLogout = () => {
    clearAuth()
    navigate('/login')
  }

  return (
    <header>
      <nav className="navbar">
        <Link to="/">
          <img src={Logo} alt="Logo" width={50} height={50} />
        </Link>
        <ul className={`nav-items ${openMenu ? 'open' : ''}`}>
          {items.map((item) => (
            <NavItem
              key={item.url}
              url={item.url}
              label={item.label}
              isActive={pathname === item.url}
            />
          ))}
          {user ? (
            <>
              {getDashboardLink(user.role) && (
                <li className="nav-item-btns">
                  <Link to={getDashboardLink(user.role)!} className="btn-default">Acessar Painel</Link>
                </li>
              )}
              <li className="nav-item-user-dropdown">
                <div className="user-trigger" onClick={() => setShowUserMenu(!showUserMenu)}>
                  <span className="user-name">Olá, {user.nome.split(' ')[0]}</span>
                  <FaCaretDown />
                </div>
                
                {showUserMenu && (
                  <div className="dropdown-menu">
                    <Link to="/perfil" onClick={() => setShowUserMenu(false)}>
                      <FaUser /> Perfil
                    </Link>
                    <button onClick={handleLogout} className="btn-logout">
                      <FaRightFromBracket /> Sair
                    </button>
                  </div>
                )}
              </li>
            </>
          ) : (
            <li className="nav-item-btns">
              <Link to="/login" className="btn-default">Login</Link>
              <Link to="/register" className="btn-default">Register</Link>
            </li>
          )}
        </ul>
        <button className="btn-mobile" onClick={() => setOpenMenu(!openMenu)}>
          {openMenu ? <FaXmark /> : <FaBars />}
        </button>
      </nav>
    </header>
  )
}
