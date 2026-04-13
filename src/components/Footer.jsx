export default function Footer() {
  return (
    /* ✅ A11Y-G: footer semántico con role (WCAG 1.3.1) */
    <footer className="site-footer" role="contentinfo">
      <p>© 2024 Universidad Cooperativa de Colombia · Todos los derechos reservados</p>
      <p className="footer-note">
        Este portal cumple con los estándares WCAG 2.1 nivel AA y la Ley 1618 de 2013.
      </p>
    </footer>
  )
}
