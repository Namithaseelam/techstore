"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { User } from "@/types/user";

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  loginAsGuest: () => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  const login = (email: string) => {
    const loggedUser: User = {
      name: email.split("@")[0],
      email,
      isGuest: false,
    };

    localStorage.setItem("user", JSON.stringify(loggedUser));

    setUser(loggedUser);
  };

  const loginAsGuest = () => {
    const guest: User = {
      name: "Guest",
      email: "",
      isGuest: true,
    };

    localStorage.setItem("user", JSON.stringify(guest));

    setUser(guest);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        loginAsGuest,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
