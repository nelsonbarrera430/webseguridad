import Header from './components/Header'
import LoginForm from './components/LoginForm'
import InfoPanel from './components/InfoPanel'
import Footer from './components/Footer'

/* ✅ A11Y-F: Skip link — permite saltar la navegación con teclado (WCAG 2.4.1) */
function SkipLink() {
  return (
    <a href="#contenido-principal" className="skip-link">
      Saltar al contenido principal
    </a>
  )
}

export default function App() {
  return (
    <>
      <SkipLink />

      {/* ✅ A11Y-G: Estructura semántica con header, main, footer (WCAG 1.3.1) */}
      <Header />

      <main id="contenido-principal" tabIndex={-1}>
        <div className="login-container">
          <LoginForm />
          <InfoPanel />
        </div>
      </main>

      <Footer />
    </>
  )
}
