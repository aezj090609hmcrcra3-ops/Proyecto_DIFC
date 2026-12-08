import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser, login, logout } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("dif_session");
    if (!token) {
      setChecking(false);
      return;
    }
    getCurrentUser()
      .then((result) => setUser(result.user))
      .catch(() => {
        localStorage.removeItem("dif_session");
        setUser(null);
      })
      .finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    const clearSession = () => setUser(null);
    window.addEventListener("dif:unauthorized", clearSession);
    return () => window.removeEventListener("dif:unauthorized", clearSession);
  }, []);

  async function signIn(credentials) {
    const result = await login(credentials);
    localStorage.setItem("dif_session", result.token);
    setUser(result.user);
  }

  async function signOut() {
    try {
      if (localStorage.getItem("dif_session")) await logout();
    } finally {
      localStorage.removeItem("dif_session");
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider value={{ user, checking, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
