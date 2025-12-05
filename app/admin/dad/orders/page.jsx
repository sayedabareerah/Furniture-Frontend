"use client";

import React, { useEffect, useState } from "react";
import api from "../../../../lib/api";
import { useAuth } from "../../../../context/AuthContext";
import { useRouter } from "next/navigation";

/**
 * Admin Orders (Dad)
 * - List orders for store = DAD
 * - Update order status
 * - View order details (items + customer + address)
 */

export default function AdminOrdersPage() {
  const { admin, loading } = useAuth() || {};
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    if (!loading && !admin) {
      router.push("/admin/login");
    }
  }, [admin, loading, router]);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    setLoadingOrders(true);
    setError("");
    try {
      const res = await api.get("/orders?store=DAD");
      const list = res.data.orders ?? res.data;
      setOrders(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("fetch orders err", err);
      setError(err?.response?.data?.message || "Failed to load orders");
    } finally {
      setLoadingOrders(false);
    }
  }

  async function updateStatus(orderId, status) {
    if (!confirm(`Set order ${orderId} to ${status}?`)) return;
    setUpdatingId(orderId);
    try {
      // backend expected body might be { status: "PROCESSING" } or { orderStatus: "..." } — adapt if needed
      const res = await api.patch(`/orders/${orderId}`, { status });
      const updated = res.data.order ?? res.data;
      setOrders((list) => list.map((o) => (o._id === updated._id ? updated : o)));
    } catch (err) {
      console.error("update status err", err);
      alert("Update failed: " + (err?.response?.data?.message || err.message));
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin — Orders (Dad)</h2>
      {error && <div style={{ color: "crimson" }}>{error}</div>}
      {loadingOrders ? <div>Loading orders...</div> : orders.length === 0 ? <div>No orders yet</div> : (
        <div style={{ display: "grid", gap: 12 }}>
          {orders.map((o) => (
            <div key={o._id} className="admin-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 700 }}>Order #{o._id}</div>
                  <div style={{ color: "var(--muted)" }}>{new Date(o.createdAt).toLocaleString()}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div>Status: <strong>{o.status}</strong></div>
                  <div>Total: ₹{o.total || o.amount || (o.items?.reduce((s,i)=>s + (i.price||0),0) ?? 0)}</div>
                </div>
              </div>

              <div style={{ marginTop: 8, display: "flex", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>Customer</div>
                  <div>{o.customerName} • {o.customerPhone}</div>
                  <div style={{ color: "var(--muted)" }}>{o.customerEmail}</div>

                  <div style={{ marginTop: 8 }}>
                    <div style={{ fontWeight: 700 }}>Address</div>
                    <div>{o.address?.street} , {o.address?.area}</div>
                    <div>{o.address?.city} • {o.address?.pincode}</div>
                    <div style={{ color: "var(--muted)" }}>Landmark: {o.address?.landmark}</div>
                  </div>
                </div>

                <div style={{ width: 320 }}>
                  <div style={{ fontWeight: 700 }}>Items</div>
                  <div style={{ display: "grid", gap: 6, marginTop: 6 }}>
                    {o.items?.map((it) => (
                      <div key={it.productId || it._id} style={{ display: "flex", justifyContent: "space-between" }}>
                        <div>{it.name}</div>
                        <div>₹{it.price}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: 12, display: "flex", gap: 8, justifyContent: "flex-end" }}>
                    <button className="btn btn-outline" onClick={() => updateStatus(o._id, "PROCESSING")} disabled={updatingId===o._id}>Mark Processing</button>
                    <button className="btn btn-outline" onClick={() => updateStatus(o._id, "COMPLETED")} disabled={updatingId===o._id}>Mark Completed</button>
                    <button className="btn" style={{ background: "#fff", border: "1px solid #f44336", color: "#b91c1c" }} onClick={() => updateStatus(o._id, "CANCELLED")} disabled={updatingId===o._id}>Cancel</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
