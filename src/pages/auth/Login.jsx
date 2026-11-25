import { apiFetch } from '../../api/http.js'
import { useState } from "react"
import { User, Lock, Eye, EyeOff, ArrowRight } from "lucide-react"
import "../../shared.css"
import './Login.css'
import { API_BASE } from "../../config"
import schoolLogo from '../../../dist/Flor wachina en violeta.png'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [mensaje, setMensaje] = useState("")
  const [remember, setRemember] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensaje("")

    if (!username.trim() || !password.trim()) {
      setMensaje("Completá usuario y contraseña para continuar.")
      return
    }

    try {
      setLoading(true)
      const response = await apiFetch(`${API_BASE}/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      })

      const data = await response.json().catch(() => ({}))

      if (response.ok) {
        const receivedToken = data.token || data.access || ""
        const receivedRol = data.rol || "sin_rol"
        const receivedRoles = data.roles || [receivedRol]
        const receivedNombre = data.nombre || username
        const receivedUserId = data.user_id || ""

        setMensaje("Login exitoso. Redirigiendo...")
        setIsSuccess(true)

        setTimeout(() => {
          onLogin({
            refresh: data.refresh,
            token: receivedToken,
            rol: receivedRol,
            roles: receivedRoles,
            nombre: receivedNombre,
            user_id: receivedUserId,
            remember,
          })
        }, 1500)
      } else {
        setMensaje(data.error || data.detail || "Usuario o contraseña incorrectos.")
      }
    } catch {
  setMensaje("No se pudo conectar con el servidor.");
} finally {
      setLoading(false)
    }
  }

  return (
    <main className="ml-login">
      <a className="ml-marca" href="/" aria-label="Santa Rosa de la Merced">
        <img src={schoolLogo} alt="" />
        <span>Santa Rosa de la Merced</span>
      </a>

      <section className="ml-capsula" aria-labelledby="ml-titulo">
        <div className="ml-bienvenida">
          <p>Santa Rosa de la Merced</p>
          <h1 id="ml-titulo">Bienvenid@</h1>
          <span>Ingresá para continuar</span>
        </div>

        <form className="ml-formulario" onSubmit={handleSubmit}>
          <div className="ml-campo">
            <label htmlFor="login-username">Usuario</label>
            <div className="ml-input">
              <User size={16} aria-hidden="true" />
              <input
                id="login-username"
                name="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Nombre de usuario"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                required
                disabled={loading || isSuccess}
              />
            </div>
          </div>

          <div className="ml-campo">
            <label htmlFor="login-password">Contraseña</label>
            <div className="ml-input">
              <Lock size={16} aria-hidden="true" />
              <input
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tu contraseña"
                autoComplete="current-password"
                required
                disabled={loading || isSuccess}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                aria-pressed={showPassword}
                disabled={loading || isSuccess}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <label className="ml-recordarme">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              disabled={loading || isSuccess}
            />
            Recordarme en este dispositivo
          </label>

          <button className="ml-ingresar" type="submit" disabled={loading || isSuccess}>
            {isSuccess ? "Acceso correcto" : loading ? "Ingresando..." : "Ingresar"}
            <ArrowRight size={17} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="ml-recuperar"
            onClick={() => setMensaje("Solicitá el cambio de contraseña en administración.")}
          >
            ¿Olvidaste tu contraseña?
          </button>

          {mensaje && (
            <p className={`ml-mensaje ${isSuccess ? "ml-exito" : ""}`} role={isSuccess ? "status" : "alert"}>
              {mensaje}
            </p>
          )}
        </form>
      </section>

      <footer className="ml-pie">
        Santa Rosa de la Merced
        <span>Un lugar para aprender y crecer</span>
      </footer>
    </main>
  )
}
