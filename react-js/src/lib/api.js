const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3003/api";
const TOKEN_KEY = "flowdesk-token";

export function getToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (typeof window === "undefined") return;
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json() : null;

  if (!res.ok) {
    throw new Error(data?.message || `Request failed with status ${res.status}`);
  }
  return data;
}

export const authApi = {
  register: (email, password) => request("/register", { method: "POST", body: { email, password } }),
  login: (email, password) => request("/login", { method: "POST", body: { email, password } }),
  logOut: () => request("/logOut", { method: "POST" }),
};

export const tasksApi = {
  getAll: () => request("/TaskGet", { method: "GET" }),
  create: (task) => request("/TaskAdd", { method: "POST", body: task }),
  update: (id, task) => request(`/TaskUpdate/${id}`, { method: "PUT", body: task }),
  remove: (id) => request(`/TaskDelete/${id}`, { method: "DELETE" }),
};

export const dashboardApi = {
  getStats: () => request("/dashboard", { method: "GET" }),
};
