"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "../../context/AuthContext";

export default function AdminLink() {
  const { admin, loading } = useAuth() ?? {};

  if (loading) return null;
  const showAdmin = !!admin && admin.store === "DAD";
  if (!showAdmin) return null;

  return (
    <Link href="/admin/dashboard" className="df-link df-admin-btn">
      Admin
    </Link>
  );
}
