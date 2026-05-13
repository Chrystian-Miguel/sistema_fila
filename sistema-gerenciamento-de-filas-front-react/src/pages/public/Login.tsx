import FormularioDeLogin from '../../components/formularioDeLogin/formularioDeLogin'
import Footer from '../../components/foterPublic/Index'
import Navbar from '../../components/navbarPublic/Index'
import Logo from '../../../public/Logo2.png'
import './css/Login.css'

export default function LoginPage() {
  return (
    <div className="page-layout">
      <Navbar />
      <main className="login-page-container">
        <div className="login-form-section">
          <FormularioDeLogin />
        </div>
        <div className="login-image-section">
          <img src={Logo} alt="Logo da Empresa" />
        </div>
      </main>
      <Footer />
    </div>
  )
}