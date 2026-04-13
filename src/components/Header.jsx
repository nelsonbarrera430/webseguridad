import { useState, useRef, useEffect } from 'react'

/* ✅ A11Y-B: Menú desplegable con WAI-ARIA (WCAG 4.1.2)
   - aria-expanded indica si el menú está abierto o cerrado
   - aria-controls vincula el botón con la lista que controla
   - aria-haspopup avisa al lector de pantalla que hay un menú
   - Escape cierra el menú y devuelve el foco al botón
   - Flechas ↑↓ navegan dentro del menú
*/
function NavMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const btnRef  = useRef(null)
  const menuRef = useRef(null)

  const links = ['Inicio', 'Cursos', 'Calendario', 'Soporte']

  /* Cerrar con Escape y devolver foco al botón */
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen])

  /* Cerrar al hacer clic fuera del menú */
  useEffect(() => {
    function handleClick(e) {
      if (
        !btnRef.current?.contains(e.target) &&
        !menuRef.current?.contains(e.target)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  /* ✅ A11Y-A: Navegación con flechas dentro del menú (WCAG 2.1.1) */
  function handleMenuKeyDown(e) {
    const items = Array.from(menuRef.current?.querySelectorAll('a') || [])
    const idx   = items.indexOf(document.activeElement)

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      items[(idx + 1) % items.length]?.focus()
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      items[(idx - 1 + items.length) % items.length]?.focus()
    }
  }

  return (
    <nav aria-label="Navegación principal">
      {/* Botón con ARIA */}
      <button
        ref={btnRef}
        id="menu-btn"
        className="menu-toggle"
        aria-expanded={isOpen}
        aria-controls="menu-list"
        aria-haspopup="true"
        onClick={() => setIsOpen(prev => !prev)}
      >
        Menú <span aria-hidden="true">{isOpen ? '▴' : '▾'}</span>
      </button>

      {/* Lista de navegación — hidden cuando está cerrado */}
      {isOpen && (
        <ul
          id="menu-list"
          ref={menuRef}
          className="nav-menu"
          role="list"
          onKeyDown={handleMenuKeyDown}
        >
          {links.map(link => (
            <li key={link}>
              <a href="#" className="nav-link">{link}</a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default function Header() {
  return (
    <header className="site-header" role="banner">
      <div className="header-inner">
        {/* ✅ A11Y-D: Imagen con alt descriptivo (WCAG 1.1.1) */}
        <img
          src="/src/assets/logo.svg"
          alt="Universidad Cooperativa de Colombia — Portal Académico"
          className="logo"
          width={44}
          height={44}
        />
        <span className="site-name">Portal Académico</span>
        <NavMenu />
      </div>
    </header>
  )
}
