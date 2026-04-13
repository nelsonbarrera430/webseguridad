import { useState, useRef } from 'react'

/* ✅ A11Y-E: Componente de campo accesible reutilizable (WCAG 1.3.1 + 3.3.1)
   - label vinculado con htmlFor (equivalente a for= en HTML)
   - aria-required indica campo obligatorio
   - aria-describedby vincula el mensaje de error y la ayuda al input
   - aria-invalid cambia a true cuando hay error
   - role="alert" + aria-live="polite" anuncia el error al lector de pantalla
*/
function Field({ id, label, type = 'text', value, onChange, error, hint, required, children }) {
  return (
    <div className="field-group">
      <label className="field-label" htmlFor={id}>
        {label}
        {required && <span className="required" aria-hidden="true"> *</span>}
      </label>

      {/* Si se pasa children (ej: input con botón ojo), se usa eso */}
      {children ?? (
        <input
          id={id}
          type={type}
          className="field-input"
          value={value}
          onChange={onChange}
          required={required}
          aria-required={required}
          aria-describedby={`${id}-error${hint ? ` ${id}-hint` : ''}`}
          aria-invalid={!!error}
          autoComplete={type === 'email' ? 'email' : undefined}
          placeholder={type === 'email' ? 'usuario@ucc.edu.co' : 'Tu contraseña'}
        />
      )}

      {hint && (
        <span id={`${id}-hint`} className="field-hint">{hint}</span>
      )}

      {/* Mensaje de error — solo se renderiza si hay error */}
      <span
        id={`${id}-error`}
        className="field-error"
        role="alert"
        aria-live="polite"
      >
        {error ? `⚠ ${error}` : ''}
      </span>
    </div>
  )
}

/* ✅ A11Y-B: Botón mostrar/ocultar contraseña con aria-pressed y aria-label (WCAG 4.1.2) */
function PasswordField({ id, label, value, onChange, error, required }) {
  const [visible, setVisible] = useState(false)

  return (
    <Field id={id} label={label} error={error} required={required}>
      <div className="input-wrapper">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          className="field-input"
          value={value}
          onChange={onChange}
          required={required}
          aria-required={required}
          aria-describedby={`${id}-error`}
          aria-invalid={!!error}
          autoComplete="current-password"
          placeholder="Tu contraseña"
        />
        <button
          type="button"
          className="toggle-pass-btn"
          aria-pressed={visible}
          aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          onClick={() => setVisible(v => !v)}
        >
          <span aria-hidden="true">{visible ? '🙈' : '👁'}</span>
        </button>
      </div>
    </Field>
  )
}

/* ✅ Función de validación — devuelve objeto con errores por campo */
function validate(correo, contrasena) {
  const errors = {}

  if (!correo.trim()) {
    errors.correo = 'El correo institucional es obligatorio.'
  } else if (!correo.includes('@')) {
    errors.correo = 'Ingresa una dirección de correo válida. Ejemplo: usuario@ucc.edu.co'
  } else if (!correo.endsWith('@ucc.edu.co')) {
    errors.correo = 'Debes usar tu correo institucional que termina en @ucc.edu.co'
  }

  if (!contrasena) {
    errors.contrasena = 'La contraseña es obligatoria.'
  } else if (contrasena.length < 8) {
    errors.contrasena = 'La contraseña debe tener al menos 8 caracteres.'
  }

  return errors
}

export default function LoginForm() {
  const [correo,     setCorreo]     = useState('')
  const [contrasena, setContrasena] = useState('')
  const [recordar,   setRecordar]   = useState(false)
  const [errors,     setErrors]     = useState({})
  const [loading,    setLoading]    = useState(false)
  const [success,    setSuccess]    = useState(false)

  /* Referencias para mover el foco al primer campo con error */
  const correoRef    = useRef(null)
  const contrasenaRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    setSuccess(false)

    const newErrors = validate(correo, contrasena)
    setErrors(newErrors)

    /* ✅ A11Y-E: Mover el foco al primer campo con error (WCAG 3.3.1) */
    if (Object.keys(newErrors).length > 0) {
      if (newErrors.correo) {
        document.getElementById('correo')?.focus()
      } else if (newErrors.contrasena) {
        document.getElementById('contrasena')?.focus()
      }
      return
    }

    /* Sin errores: simular envío */
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 2000)
  }

  /* Limpiar error del campo cuando el usuario empieza a escribir */
  function handleCorreoChange(e) {
    setCorreo(e.target.value)
    if (errors.correo) setErrors(prev => ({ ...prev, correo: '' }))
  }

  function handleContrasenaChange(e) {
    setContrasena(e.target.value)
    if (errors.contrasena) setErrors(prev => ({ ...prev, contrasena: '' }))
  }

  return (
    <div className="login-card">
      <header className="card-header">
        <h1 className="card-title">Iniciar sesión</h1>
        <p className="card-subtitle">Ingresa tus datos institucionales para continuar</p>
      </header>

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-label="Formulario de inicio de sesión"
      >
        {/* ✅ A11Y-E: Campo correo accesible */}
        <Field
          id="correo"
          label="Correo institucional"
          type="email"
          value={correo}
          onChange={handleCorreoChange}
          error={errors.correo}
          hint="Usa tu correo institucional @ucc.edu.co"
          required
        />

        {/* ✅ A11Y-B + E: Campo contraseña con botón toggle ARIA */}
        <PasswordField
          id="contrasena"
          label="Contraseña"
          value={contrasena}
          onChange={handleContrasenaChange}
          error={errors.contrasena}
          required
        />

        {/* Checkbox recordar */}
        <div className="field-group field-group--inline">
          <input
            id="recordar"
            type="checkbox"
            className="checkbox-input"
            checked={recordar}
            onChange={e => setRecordar(e.target.checked)}
          />
          <label htmlFor="recordar" className="checkbox-label">
            Recordar mi sesión en este dispositivo
          </label>
        </div>

        {/* ✅ A11Y-A: Botón con estado de carga accesible */}
        <button
          type="submit"
          className="btn-submit"
          aria-busy={loading}
          disabled={loading}
        >
          {loading ? 'Ingresando…' : 'Ingresar al portal'}
        </button>

        {/* ✅ A11Y-E: Mensaje de éxito con role="status" (WCAG 4.1.3) */}
        {success && (
          <div
            className="form-success"
            role="status"
            aria-live="polite"
            tabIndex={-1}
          >
            ✓ Sesión iniciada correctamente. Redirigiendo…
          </div>
        )}

        <p className="form-footer-text">
          ¿Olvidaste tu contraseña?{' '}
          <a href="#" className="link">Recupérala aquí</a>
        </p>
      </form>
    </div>
  )
}
