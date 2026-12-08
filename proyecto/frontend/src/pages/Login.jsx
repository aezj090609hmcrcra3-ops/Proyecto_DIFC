import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ArrowRight, HeartHandshake, ShieldCheck, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError("Escribe tu correo y contraseña para continuar.");
      return;
    }
    setBusy(true);
    try {
      await signIn({ username, password });
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-page">
      <section className="login-art">
        <div className="login-brand"><span className="brand-mark brand-mark-light"><HeartHandshake size={24} /></span><div><strong>DIF <span>familiar</span></strong><small>Asistencia jurídica</small></div></div>
        <div className="art-copy">
          <span className="eyebrow eyebrow-light">UNIDAD DE ASISTENCIA JURÍDICA</span>
          <h1>Un lugar para<br />encontrar <em>orientación.</em></h1>
          <p>Acompañamos a las familias con cercanía, respeto y atención especializada.</p>
          <blockquote>“Escuchar también es una forma de cuidar.”<small>Atención centrada en las personas</small></blockquote>
        </div>
        <div className="art-footer">Orientación · Acompañamiento · Bienestar familiar</div>
      </section>
      <section className="login-panel">
        <div className="login-panel-inner">
          <div className="eyebrow"><span className="eyebrow-dot" /> PORTAL DE ATENCIÓN</div>
          <h2>Qué bueno tenerte<br />de vuelta.</h2>
          <p>Ingresa a tu espacio de trabajo para continuar acompañando.</p>
          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="username">Correo institucional</label>
            <input id="username" type="email" autoComplete="username" placeholder="nombre@dif.gob.mx" value={username} onChange={(event) => setUsername(event.target.value)} />
            <label htmlFor="password">Contraseña</label>
            <div className="password-wrapper">
            <input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Tu contraseña" value={password} onChange={(event) => setPassword(event.target.value)} />
            <button type="button" className="password-toggle" onClick={() => setShowPassword((prev) => !prev)} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"} >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            </div>
            {error && <div className="form-error" role="alert">{error}</div>}
            <button className="button-primary login-submit" type="submit" disabled={busy}>{busy ? "Verificando acceso…" : <>Entrar a mi espacio <ArrowRight size={18} /></>}</button>
          </form>
          <div className="login-secure"><ShieldCheck size={17} /> Acceso protegido · Tu sesión es privada</div>
          <div className="demo-access"><strong>Acceso de demostración</strong><span>admin@dif.local · DIF2026!</span><small>Solo para pruebas locales.</small></div>
          <div className="login-legal">Plataforma de uso interno · DIF Familiar</div>
        </div>
      </section>
    </div>
  );
}
