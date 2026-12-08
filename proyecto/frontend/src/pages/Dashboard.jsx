import { useEffect, useState } from "react";
import { CalendarDays, Clock3, FileText, HeartHandshake, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { getDashboard } from "../services/api";

const cards = [
  { key: "people", label: "Personas atendidas", icon: Users, path: "/personas" },
  { key: "open_cases", label: "Expedientes activos", icon: FileText, path: "/expedientes" },
  { key: "today_appointments", label: "Citas de hoy", icon: CalendarDays, path: "/citas" },
  { key: "professionals", label: "Equipo profesional", icon: HeartHandshake, path: "/profesionales" },
];

function displayDate(value, options) {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : new Intl.DateTimeFormat("es-MX", options).format(parsed);
}

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard().then(setDashboard).catch((requestError) => setError(requestError.message));
  }, []);

  const greeting = new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  return (
    <div className="dashboard-page">
      <section className="welcome-banner">
        <div><span className="eyebrow eyebrow-light">{greeting}</span><h1>Un día a la vez,<br /><em>una familia a la vez.</em></h1><p>Tu acompañamiento hace la diferencia. Aquí tienes lo que está pasando hoy.</p><Link className="welcome-link" to="/expedientes">Ver expedientes <span>→</span></Link></div>
        <div className="welcome-art"><HeartHandshake size={78} strokeWidth={1.2} /><span>cuidar · orientar · acompañar</span></div>
      </section>
      {error && <div className="notice notice-error" role="alert">{error}</div>}
      <div className="section-heading"><div><span className="eyebrow">EN UN VISTAZO</span><h2>Tu espacio de trabajo</h2></div><Link className="button-soft" to="/citas"><CalendarDays size={16} /> Abrir agenda</Link></div>
      <section className="stats-grid">
        {cards.map(({ key, label, icon: Icon, path }) => <Link to={path} className="stat-card" key={key}><div className="stat-icon"><Icon size={20} /></div><span className="stat-label">{label}</span><strong className="stat-value">{dashboard?.stats?.[key] ?? "—"}</strong><span className="stat-hint">Ver registros →</span></Link>)}
      </section>
      <section className="dashboard-lower">
        <div className="surface-card">
          <div className="surface-heading"><div><span className="eyebrow">PRÓXIMOS ENCUENTROS</span><h3>Tu agenda cercana</h3></div><Link to="/citas">Ver agenda →</Link></div>
          {!dashboard ? <p>Cargando agenda…</p> : dashboard.upcoming_appointments.length === 0 ? <p>No hay citas próximas. <Link to="/citas">Agendar una cita</Link></p> : dashboard.upcoming_appointments.map((item) => <div className="appointment-row" key={item.id}><div className="appointment-date"><strong>{displayDate(item.start_at, { day: "2-digit" })}</strong><span>{displayDate(item.start_at, { month: "short" })}</span></div><div className="appointment-info"><strong>{item.person_name}</strong><span>{item.appointment_type} · {item.professional_name}</span></div><span className="appointment-time"><Clock3 size={14} />{displayDate(item.start_at, { hour: "2-digit", minute: "2-digit" })}</span></div>)}
        </div>
        <div className="surface-card">
          <div className="surface-heading"><div><span className="eyebrow">SEGUIMIENTO</span><h3>Expedientes recientes</h3></div><Link to="/expedientes">Ver todos →</Link></div>
          {!dashboard ? <p>Cargando expedientes…</p> : dashboard.latest_cases.length === 0 ? <p>Aún no hay expedientes registrados.</p> : dashboard.latest_cases.map((item) => <Link to="/expedientes" className="recent-case-row" key={item.id}><span><strong>{item.title}</strong><small>{item.person_name} · {item.case_type}</small></span><span className="status-chip">{item.status}</span></Link>)}
        </div>
      </section>
    </div>
  );
}
