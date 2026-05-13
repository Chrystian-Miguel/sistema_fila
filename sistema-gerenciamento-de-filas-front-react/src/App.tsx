import { Routes, Route, Outlet } from 'react-router-dom'
import Home from './pages/public/Home.tsx'
import LoginPage from './pages/public/Login.tsx'
import PainelAdmin from './pages/painelAdmin/Index.tsx'
import PainelUsuario from './pages/painelUsuario/Index.tsx'
import PainelAtendente from './pages/painelAtendente/Index.tsx'
import TotemPanel from './pages/totem/Index.tsx'
import ProtectedRoute from './ProtectedRoute.tsx'
import PerfilPage from './pages/perfilPage/Index.tsx'
import { AuthInterceptor } from './components/AuthInterceptor'
import Navbar from './components/navbarPublic/Index.tsx'

export function App() {
  return (
    <AuthInterceptor>
      <Routes>
      {/* Rotas Públicas */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/totem/:setorId" element={<TotemPanel />} />
      

      {/* Layout Global com Navbar para áreas logadas */}
      <Route element={<><Navbar /><Outlet /></>}>
        
        {/* Rota protegida para qualquer usuário logado */}
        <Route element={<ProtectedRoute />}>
          <Route path="/perfil" element={<PerfilPage />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route path="/painel-admin" element={<PainelAdmin />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['USER']} />}>
          <Route path="/painel-usuario" element={<PainelUsuario />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['ATENDENTE']} />}>
          <Route path="/painel-atendente" element={<PainelAtendente />} />
        </Route>

      </Route>
      
      </Routes>
    </AuthInterceptor>
  )
}

export default App
