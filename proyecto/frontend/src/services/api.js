const API_URL = import.meta.env.VITE_API_URL || "https://sistema-dif-uj1x.onrender.com/api";

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("dif_session");
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && !path.startsWith("/login")) {
      localStorage.removeItem("dif_session");
      window.dispatchEvent(new Event("dif:unauthorized"));
    }
    throw new Error(payload?.message || "No se pudo completar la solicitud.");
  }
  return payload;
}

export const login = (credentials) =>
  apiRequest("/login", { method: "POST", body: JSON.stringify(credentials) });
export const getCurrentUser = () => apiRequest("/me");
export const logout = () => apiRequest("/logout", { method: "POST" });
export const getDashboard = () => apiRequest("/dashboard");
export const getRecords = (resource) => apiRequest(`/${resource}`);
export const createRecord = (resource, values) =>
  apiRequest(`/${resource}`, { method: "POST", body: JSON.stringify(values) });
export const updateRecord = (resource, id, values) =>
  apiRequest(`/${resource}/${id}`, { method: "PUT", body: JSON.stringify(values) });
export const deleteRecord = (resource, id) =>
  apiRequest(`/${resource}/${id}`, { method: "DELETE" });
