import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export interface User {
  id: string;
  nome: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  signup: (nome: string, email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const USERS_KEY = "eduadapt_users";
const SESSION_KEY = "eduadapt_session";

function getUsers(): Record<string, { nome: string; email: string; password: string }> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

function setUsers(users: Record<string, { nome: string; email: string; password: string }>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const session = localStorage.getItem(SESSION_KEY);
    if (session) {
      try {
        const parsed = JSON.parse(session);
        if (parsed?.id && parsed?.email) {
          const users = getUsers();
          const u = users[parsed.id];
          if (u) {
            setUser({ id: parsed.id, nome: u.nome, email: u.email });
          }
        }
      } catch {
        localStorage.removeItem(SESSION_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = (email: string, password: string) => {
    const users = getUsers();
    const entry = Object.entries(users).find(([, u]) => u.email.toLowerCase() === email.toLowerCase());
    if (!entry) return { success: false, error: "E-mail não encontrado." };
    if (entry[1].password !== password) return { success: false, error: "Senha incorreta." };
    const id = entry[0];
    const u = entry[1];
    const userObj = { id, nome: u.nome, email: u.email };
    setUser(userObj);
    localStorage.setItem(SESSION_KEY, JSON.stringify(userObj));
    return { success: true };
  };

  const signup = (nome: string, email: string, password: string) => {
    const users = getUsers();
    const exists = Object.values(users).some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { success: false, error: "E-mail já cadastrado." };
    const id = crypto.randomUUID();
    users[id] = { nome, email, password };
    setUsers(users);
    const userObj = { id, nome, email };
    setUser(userObj);
    localStorage.setItem(SESSION_KEY, JSON.stringify(userObj));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
