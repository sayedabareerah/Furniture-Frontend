"use client";

import React, { useEffect, useState } from "react";
import api from "../../../../lib/api";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../../context/AuthContext";

/**
 * Admin Products - Dad
 * - List products (store = DAD)
 * - Add product (simple form)
 * - Edit product (inline modal)
 * - Delete product
 *
 * Product shape used here (adjust fields if your backend expects different):
 * { name, description, price, category, stock, images: [url1, url2], store: "DAD" }
 */

export default function AdminProductsPage() {
  const { admin, loading } = useAuth() || {};
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: 1,
    images: "", // comma-separated urls input
  });

  const [editing, setEditing] = useState(null); // product being edited
  const [saving, setSaving] = useState(false);

  // Redirect to admin login if not logged in
  useEffect(() => {
    if (!loading && !admin) {
      router.push("/admin/login");
    }
  }, [admin, loading, router]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoadingProducts(true);
    setError("");
    try {
      const res = await api.get("/products?store=DAD");
      // backend might return { products: [...] } or raw array
      const list = res.data.products ?? res.data;
      setProducts(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("fetchProducts err", err);
      setError(err?.response?.data?.message || "Failed to load products");
    } finally {
      setLoadingProducts(false);
    }
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function normalizeImagesInput(imagesInput) {
    if (!imagesInput) return [];
    if (Array.isArray(imagesInput)) return imagesInput;
    return imagesInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  async function handleCreate(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: Number(form.price || 0),
        category: form.category || "Uncategorized",
        stock: Number(form.stock || 0),
        images: normalizeImagesInput(form.images),
        store: "DAD",
      };
      const res = await api.post("/products", payload);
      // add returned product
      const prod = res.data.product ?? res.data;
      setProducts((p) => [prod, ...p]);
      setForm({ name: "", description: "", price: "", category: "", stock: 1, images: "" });
    } catch (err) {
      console.error("create product err", err);
      setError(err?.response?.data?.message || "Create product failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts((p) => p.filter((x) => x._id !== id));
    } catch (err) {
      console.error("delete err", err);
      alert("Delete failed: " + (err?.response?.data?.message || err.message));
    }
  }

  // Start editing - open edit modal with product data
  function startEdit(prod) {
    setEditing({
      ...prod,
      imagesInput: (prod.images || []).join(", "),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleEditChange(e) {
    const { name, value } = e.target;
    setEditing((p) => ({ ...p, [name]: value }));
  }

  async function submitEdit(e) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const payload = {
        name: editing.name,
        description: editing.description,
        price: Number(editing.price || 0),
        category: editing.category,
        stock: Number(editing.stock || 0),
        images: normalizeImagesInput(editing.imagesInput),
      };
      const res = await api.patch(`/products/${editing._id}`, payload);
      const updated = res.data.product ?? res.data;
      setProducts((list) => list.map((p) => (p._id === updated._id ? updated : p)));
      setEditing(null);
    } catch (err) {
      console.error("edit err", err);
      setError(err?.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin — Products (Dad)</h2>

      <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
        {/* Create Product Form */}
        <form onSubmit={handleCreate} style={{ flex: 1, maxWidth: 540 }} className="admin-card">
          <h3 style={{ marginTop: 0 }}>Add New Product</h3>
          {error && <div style={{ color: "crimson", marginBottom: 8 }}>{error}</div>}
          <input name="name" className="form-field" placeholder="Name" value={form.name} onChange={handleFormChange} required />
          <input name="price" className="form-field" placeholder="Price (₹)" value={form.price} onChange={handleFormChange} required />
          <input name="category" className="form-field" placeholder="Category" value={form.category} onChange={handleFormChange} />
          <input name="stock" className="form-field" placeholder="Stock" value={form.stock} onChange={handleFormChange} />
          <textarea name="description" className="form-field" placeholder="Description" value={form.description} onChange={handleFormChange} />
          <input name="images" className="form-field" placeholder="Image URLs (comma separated)" value={form.images} onChange={handleFormChange} />
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? "Saving..." : "Add Product"}</button>
            <button type="button" className="btn btn-outline" onClick={() => setForm({ name: "", description: "", price: "", category: "", stock: 1, images: "" })}>Reset</button>
          </div>
        </form>

        {/* Products list */}
        <div style={{ flex: 2 }}>
          <h3 style={{ marginTop: 0 }}>Products</h3>
          {loadingProducts ? <div>Loading...</div> : products.length === 0 ? <div>No products yet</div> : (
            <div style={{ display: "grid", gap: 12 }}>
              {products.map((p) => (
                <div key={p._id} className="admin-card" style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ width: 120, height: 90, borderRadius: 8, overflow: "hidden", background: "#fff" }}>
                    <img src={p.images?.[0] || "/placeholder.jpg"} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700 }}>{p.name}</div>
                    <div style={{ color: "var(--muted)" }}>{p.category} • ₹{p.price} • stock: {p.stock ?? "-"}</div>
                    <div style={{ marginTop: 6 }}>{(p.description || "").slice(0, 120)}{p.description?.length > 120 ? "…" : ""}</div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <button className="btn btn-outline" onClick={() => startEdit(p)}>Edit</button>
                    <button className="btn" style={{ background: "#fff", border: "1px solid #f44336", color: "#b91c1c" }} onClick={() => handleDelete(p._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit modal / panel */}
      {editing && (
        <div style={{ position: "fixed", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 60 }}>
          <div style={{ width: 820, maxWidth: "95%", background: "white", borderRadius: 12, padding: 16, boxShadow: "0 20px 50px rgba(0,0,0,0.12)" }}>
            <h3>Edit Product</h3>
            <form onSubmit={submitEdit} style={{ display: "grid", gap: 8 }}>
              <input name="name" className="form-field" value={editing.name} onChange={handleEditChange} />
              <input name="price" className="form-field" value={editing.price} onChange={handleEditChange} />
              <input name="category" className="form-field" value={editing.category} onChange={handleEditChange} />
              <input name="stock" className="form-field" value={editing.stock} onChange={handleEditChange} />
              <textarea name="description" className="form-field" value={editing.description} onChange={handleEditChange} />
              <input name="imagesInput" className="form-field" value={editing.imagesInput} onChange={handleEditChange} placeholder="Image URLs (comma separated)" />
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-primary" type="submit">{saving ? "Saving..." : "Save"}</button>
                <button className="btn btn-outline" type="button" onClick={() => setEditing(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
