"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";
import { User } from "@/types/user";

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  loginAsGuest: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === "undefined") {
      return null;
    }

    const storedUser = localStorage.getItem("user");

    return storedUser ? JSON.parse(storedUser) : null;
  });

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
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
