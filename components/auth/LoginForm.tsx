"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginForm() {
  const [email, setEmail] = useState("");

  const router = useRouter();

  const { login, loginAsGuest } = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    login(email);

    router.push("/");
  };

  return (
    <div className="card p-4 shadow">
      <h2 className="mb-4">Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          className="form-control mb-3"
          placeholder="Enter Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="btn btn-primary w-100">Login</button>
      </form>

      <button
        className="btn btn-outline-secondary w-100 mt-3"
        onClick={() => {
          loginAsGuest();

          router.push("/");
        }}
      >
        Continue as Guest
      </button>
    </div>
  );
}
