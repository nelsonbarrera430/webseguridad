# Portal Académico Accesible — React + Vite

Trabajo Independiente · Ingeniería Web · Semana 9  
Universidad Cooperativa de Colombia

---

## Framework utilizado

**React 18** con **Vite** como bundler.  
React permite crear componentes reutilizables con estado (`useState`, `useRef`, `useEffect`), lo que facilita implementar comportamientos accesibles como la gestión de foco, el estado del menú y la validación dinámica del formulario.

---

## Consideraciones A11Y implementadas

| Ref | Consideración | Criterio WCAG 2.1 | Componente |
|-----|--------------|-------------------|------------|
| **A** | Navegación completa por teclado (Tab, Escape, flechas ↑↓) | 2.1.1 Teclado — Nivel A | `Header.jsx` |
| **B** | WAI-ARIA en menú y botón contraseña (`aria-expanded`, `aria-pressed`, `aria-haspopup`) | 4.1.2 Nombre, función, valor — Nivel AA | `Header.jsx`, `LoginForm.jsx` |
| **C** | Contraste ≥ 4.5:1 en todos los textos | 1.4.3 Contraste mínimo — Nivel AA | `index.css` |
| **E** | Formulario accesible: labels vinculados, `aria-invalid`, errores con `role="alert"` | 1.3.1 + 3.3.1 — Nivel A | `LoginForm.jsx` |

---

## Instalación y ejecución

```bash
# 1. Clona el repositorio
git clone https://github.com/TU_USUARIO/a11y-portal-academico.git

# 2. Entra a la carpeta
cd a11y-portal-academico

# 3. Instala dependencias
npm install

# 4. Inicia el servidor de desarrollo
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en Chrome.

---

## Estructura del proyecto

```
a11y-portal-academico/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx              ← Punto de entrada React
│   ├── App.jsx               ← Componente raíz + skip link
│   ├── index.css             ← Estilos globales con contraste WCAG
│   ├── assets/
│   │   └── logo.svg          ← Logo con alt descriptivo
│   └── components/
│       ├── Header.jsx        ← Consideraciones A + B (menú ARIA)
│       ├── LoginForm.jsx     ← Consideraciones B + E (formulario)
│       ├── InfoPanel.jsx     ← Aside semántico
│       └── Footer.jsx        ← Footer semántico
├── capturas/
│   ├── lighthouse.png
│   ├── axe.png
│   └── wave.png
└── informe-tecnico.pdf
```

---

## Capturas del proyecto

> Agrega aquí tus capturas después de ejecutar:
```markdown
![Login](capturas/proyecto.png)
![Lighthouse](capturas/lighthouse.png)
![Axe DevTools](capturas/axe.png)
```

---

## Contexto legal

Ley 1618 de 2013 y Decreto 1421 de 2017 — Colombia.
