"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";

export default function AdminLoginPage() {
  const { login } = useAuth() || {};
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");

  if (!login) {
    // if login is missing the provider is not mounted
    return (
      <div style={{ padding: 20 }}>
        <h2>Admin Login</h2>
        <p style={{ color: "crimson" }}>
          AuthProvider not initialized. Make sure you wrapped the app in AuthProvider.
        </p>
      </div>
    );
  }

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await login({ email: form.email, password: form.password });
      router.push("/admin/dad/custom-requests"); // redirect to admin page
    } catch (error) {
      console.error(error);
      setErr(error?.response?.data?.message || error.message || "Login failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Login</h2>
      {err && <div style={{ color: "crimson" }}>{err}</div>}

      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 420 }}>
        <input name="email" placeholder="Email" value={form.email} onChange={handle} className="form-field" />
        <input name="password" placeholder="Password" value={form.password} onChange={handle} type="password" className="form-field" />
        <button className="btn btn-primary" type="submit">Login</button>
      </form>
    </div>
  );
}
