import { createContext, useContext, useEffect, useState } from "react";
import { authApi, getToken, setToken } from "./api";

const STORAGE_KEY = "flowdesk-auth";

const AuthContext = createContext(null);

function readStoredUser() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function nameFromEmail(email) {
  const local = email.split("@")[0] ?? email;
  return (
    local
      .split(/[.\-_]/)
      .filter(Boolean)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(" ") || local
  );
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStoredUser();
    if (stored && getToken()) setUser(stored);
    setReady(true);
  }, []);

  const persist = (email) => {
    const next = { name: nameFromEmail(email), email };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setUser(next);
  };

  const login = async (email, password) => {
    const res = await authApi.login(email, password);
    setToken(res.token);
    persist(res.email);
  };

  const register = async (email, password) => {
    const res = await authApi.register(email, password);
    setToken(res.token);
    persist(res.email);
  };

  const logout = () => {
    setToken(null);
    window.localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, ready, login, register, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
