import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import ModulePage from "./pages/ModulePage";

function LoginRoute() {
  const { user, checking } = useAuth();
  if (checking) return <div className="app-loading">Preparando tu espacio…</div>;
  return user ? <Navigate to="/dashboard" replace /> : <Login />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginRoute />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/personas" element={<ModulePage resource="personas" />} />
          <Route path="/expedientes" element={<ModulePage resource="expedientes" />} />
          <Route path="/citas" element={<ModulePage resource="citas" />} />
          <Route path="/profesionales" element={<ModulePage resource="profesionales" />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return <AuthProvider><BrowserRouter><AppRoutes /></BrowserRouter></AuthProvider>;
}
