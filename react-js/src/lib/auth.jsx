import { createContext, useContext, useEffect, useState } from "react";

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

  useEffect(() => {
    setUser(readStoredUser());
  }, []);

  const login = (email, password) => {
    void password;
    const next = { name: nameFromEmail(email), email };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setUser(next);
  };

  const logout = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
