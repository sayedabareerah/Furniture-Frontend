"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../lib/api"; // uses NEXT_PUBLIC_API_BASE_URL

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // load token from localStorage if present
    const t = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
    if (t) {
      setToken(t);
      api.defaults.headers.common["Authorization"] = `Bearer ${t}`;
      // optional: fetch admin info
      (async () => {
        try {
          const res = await api.get("/auth/me"); // if your API exposes this
          setAdmin(res.data.admin || null);
        } catch (e) {
          // ignore
          setAdmin(null);
        } finally {
          setLoading(false);
        }
      })();
    } else {
      setLoading(false);
    }
  }, []);

  const login = async ({ email, password }) => {
    const res = await api.post("/auth/login", { email, password });
    const token = res.data.token || res.data?.accessToken || null;
    if (!token) throw new Error("No token received");
    localStorage.setItem("admin_token", token);
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    setToken(token);
    // fetch admin profile if available
    try {
      const info = await api.get("/auth/me");
      setAdmin(info.data.admin || null);
    } catch (e) {
      setAdmin(null);
    }
    return { token, admin: res.data.admin || null };
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    delete api.defaults.headers.common["Authorization"];
    setToken(null);
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};