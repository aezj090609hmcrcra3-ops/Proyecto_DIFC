import { CalendarDays, ClipboardList, HeartHandshake, House, LogOut, Scale, Users } from "lucide-react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/dashboard", label: "Resumen", icon: House },
  { to: "/personas", label: "Personas atendidas", icon: Users },
  { to: "/expedientes", label: "Expedientes", icon: ClipboardList },
  { to: "/citas", label: "Agenda", icon: CalendarDays },
  { to: "/profesionales", label: "Equipo jurídico", icon: HeartHandshake },
];

export default function AppLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const pageName = links.find((item) => item.to === location.pathname)?.label || "Resumen";

  async function handleSignOut() {
    await signOut();
    navigate("/login", { replace: true });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark"><Scale size={22} /></div>
          <div><strong>DIF <span>familiar</span></strong><small>Asistencia jurídica</small></div>
        </div>
        <div className="sidebar-caption">ESPACIO DE TRABAJO</div>
        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              <Icon size={19} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-note">
          <HeartHandshake size={20} />
          <strong>Atención con enfoque humano</strong>
          <span>Un espacio para acompañar a cada familia.</span>
        </div>
        <div className="sidebar-footer">
          <div className="user-avatar">{(user?.full_name || "U")[0]}</div>
          <div className="user-data"><strong>{user?.full_name}</strong><span>{user?.role}</span></div>
          <button className="icon-button" onClick={handleSignOut} title="Cerrar sesión"><LogOut size={18} /></button>
        </div>
      </aside>
      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumbs"><span>Asistencia jurídica</span><b>/</b><strong>{pageName}</strong></div>
          <span className="today-label">{new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long" }).format(new Date())}</span>
        </header>
        <main className="page-content"><Outlet /></main>
        <footer className="app-footer"><span>DIF · Unidad de Asistencia Jurídica Familiar</span><span>Atención cercana, orientación clara</span></footer>
      </div>
    </div>
  );
}
