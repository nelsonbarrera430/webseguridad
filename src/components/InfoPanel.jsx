export default function InfoPanel() {
  const items = [
    'Consulta tus notas y calificaciones',
    'Revisa el calendario académico',
    'Accede a tus materiales de curso',
    'Comunícate con tus docentes',
  ]

  return (
    /* ✅ A11Y-G: aside semántico con aria-label (WCAG 1.3.1) */
    <aside className="info-panel" aria-label="Información del portal">
      <h2 className="info-title">Acceso institucional</h2>
      <ul className="info-list" role="list">
        {items.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="info-note">
        Si eres estudiante nuevo, solicita tus credenciales en la Secretaría Académica.
      </p>
    </aside>
  )
}
