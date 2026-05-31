"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Plus, Edit2, Trash2, Camera, Search, Filter, X, LayoutDashboard } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: number;
  price_medium: number;
  price_large: number;
  description: string;
  image: string;
  category: string;
  stocks: number;
  availability: string;
  rating: number;
}

const emptyForm = {
  name: "", category: "Dumplings", price: "", price_medium: "", price_large: "",
  description: "", stocks: "", existing_image: ""
};

export default function AdminMenuPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [filterCat, setFilterCat] = useState("All");
  const fileRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchProducts = async () => {
    setLoading(true);
    const res = await fetch("/api/products");
    const data = await res.json();
    if (Array.isArray(data)) {
      setProducts(data);
      const cats = Array.from(new Set(data.map((p: Product) => p.category)));
      setCategories(cats.length ? cats : ["Dumplings", "Spring Rolls", "Main Dish", "Dessert", "Drinks", "Others"]);
    }
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, []);

  const openAdd = () => {
    setEditProduct(null);
    setForm({ ...emptyForm });
    setImageFile(null);
    setImagePreview("");
    setShowForm(true);
  };

  const openEdit = (p: Product) => {
    setEditProduct(p);
    setForm({
      name: p.name, category: p.category,
      price: String(p.price), price_medium: String(p.price_medium),
      price_large: String(p.price_large), description: p.description,
      stocks: String(p.stocks), existing_image: p.image
    });
    setImagePreview(p.image);
    setImageFile(null);
    setShowForm(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (imageFile) fd.append("image", imageFile);

    const url = editProduct ? `/api/products/${editProduct.id}` : "/api/products";
    const method = editProduct ? "PUT" : "POST";

    const res = await fetch(url, { method, body: fd });
    const data = await res.json();

    if (res.ok) {
      showToast(editProduct ? "Product updated!" : "Product added!");
      setShowForm(false);
      fetchProducts();
    } else {
      showToast(data.error || "Something went wrong.", "error");
    }
    setSubmitting(false);
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Product deleted.");
      fetchProducts();
    } else {
      showToast("Delete failed.", "error");
    }
    setDeleteId(null);
  };

  const filtered = filterCat === "All" ? products : products.filter(p => p.category === filterCat);
  const getImageSrc = (img: string) => img?.startsWith("http") || img?.startsWith("/") ? img : `/assets/uploads/${img}`;

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", fontFamily: "var(--plus-jakarta-sans)" }}>

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: 24, right: 24, zIndex: 9999,
          background: toast.type === "success" ? "#22c55e" : "#ef4444",
          color: "#fff", padding: "14px 24px", borderRadius: 12,
          fontWeight: 700, boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
        }}>
          {toast.msg}
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteId && (
        <div style={{ position: "fixed", inset: 0, zIndex: 900, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#fff", padding: 40, borderRadius: 24, maxWidth: 400, textAlign: "center", boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}>
            <div style={{ width: 64, height: 64, background: "#fef2f2", color: "#ef4444", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}><Trash2 size={32} /></div>
            <h3 style={{ fontSize: 20, color: "var(--secondary-color)", margin: "0 0 12px" }}>Delete Product?</h3>
            <p style={{ fontSize: 14, color: "#64748b", margin: "0 0 32px" }}>This action cannot be undone. This product will be permanently removed from the menu.</p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
              <button onClick={() => setDeleteId(null)} style={{ flex: 1, padding: "14px", background: "#f1f5f9", border: "none", borderRadius: 12, color: "#64748b", fontWeight: 700, cursor: "pointer" }}>Cancel</button>
              <button onClick={() => handleDelete(deleteId)} style={{ flex: 1, padding: "14px", background: "#ef4444", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, cursor: "pointer" }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Form Modal */}
      {showForm && (
        <div style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: "#fff", borderRadius: 28, padding: 40, width: "100%", maxWidth: 600, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
              <h2 style={{ fontFamily: "var(--playfair-display)", fontSize: 28, color: "var(--secondary-color)", margin: 0 }}>
                {editProduct ? "Edit Product" : "Add New Product"}
              </h2>
              <button onClick={() => setShowForm(false)} style={{ background: "#f1f5f9", border: "none", width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#64748b" }}><X size={18} /></button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Image Upload */}
              <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                <div style={{ width: 100, height: 100, borderRadius: 20, overflow: "hidden", background: "#f8fafc", border: "1px dashed #cbd5e1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {imagePreview ? (
                    <img src={getImageSrc(imagePreview)} alt="preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <Camera size={32} color="#cbd5e1" />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: "var(--secondary-color)", marginBottom: 8 }}>Product Image</p>
                  <p style={{ fontSize: 12, color: "#94a3b8", marginBottom: 12 }}>Upload a high-quality image of the food. PNG, JPG max 5MB.</p>
                  <input ref={fileRef} type="file" accept="image/*" onChange={handleImageChange} style={{ display: "none" }} />
                  <button type="button" onClick={() => fileRef.current?.click()} style={{
                    padding: "10px 20px", background: "#fff", border: "1px solid #e2e8f0",
                    borderRadius: 12, color: "var(--secondary-color)", fontWeight: 600, cursor: "pointer", fontSize: 13
                  }}>
                    Browse Files
                  </button>
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Product Name</label>
                <input type="text" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  style={{ width: "100%", padding: "14px 16px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, fontSize: 15, outline: "none", boxSizing: "border-box" }} />
              </div>

              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Description</label>
                <textarea rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  style={{ width: "100%", padding: "14px 16px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, fontSize: 15, outline: "none", boxSizing: "border-box", resize: "none" }} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Category</label>
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                    style={{ width: "100%", padding: "14px 16px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, fontSize: 15, outline: "none", boxSizing: "border-box" }}>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Stocks Available</label>
                  <input type="number" required value={form.stocks} onChange={e => setForm(f => ({ ...f, stocks: e.target.value }))}
                    style={{ width: "100%", padding: "14px 16px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, fontSize: 15, outline: "none", boxSizing: "border-box" }} />
                </div>
              </div>

              {form.category === "Main Dish" ? (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, background: "#fdf4ff", padding: 20, borderRadius: 16, border: "1px dashed #f5d0fe" }}>
                  {[["Medium Price (₱)", "price_medium"], ["Large Price (₱)", "price_large"]].map(([label, key]) => (
                    <div key={key}>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#d946ef", marginBottom: 8 }}>{label}</label>
                      <input type="number" step="0.01" value={form[key as keyof typeof form]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        style={{ width: "100%", padding: "14px 16px", background: "#fff", border: "1px solid #f0abfc", borderRadius: 12, fontSize: 15, outline: "none", boxSizing: "border-box" }} />
                    </div>
                  ))}
                </div>
              ) : (
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Price (₱)</label>
                  <input type="number" step="0.01" required value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                    style={{ width: "100%", padding: "14px 16px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, fontSize: 15, outline: "none", boxSizing: "border-box" }} />
                </div>
              )}

              <button type="submit" disabled={submitting} style={{
                marginTop: 12, padding: 20, background: "var(--primary-color)", border: "none", borderRadius: 16, 
                color: "#fff", fontWeight: 800, fontSize: 16, cursor: submitting ? "not-allowed" : "pointer", opacity: submitting ? 0.7 : 1,
                boxShadow: "0 10px 24px rgba(177,69,74,0.2)"
              }}>
                {submitting ? "Saving Product..." : editProduct ? "Save Changes" : "Create Product"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ background: "#fff", padding: "24px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f1f5f9", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 48, height: 48, background: "rgba(177,69,74,0.08)", color: "var(--primary-color)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <LayoutDashboard size={24} />
          </div>
          <div>
            <h1 style={{ fontFamily: "var(--playfair-display)", fontSize: 24, margin: 0, color: "var(--secondary-color)" }}>Menu Management</h1>
            <p style={{ margin: 0, fontSize: 13, color: "#64748b", marginTop: 4 }}>Add, edit, or remove menu items</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <Link href="/admin" style={{ padding: "12px 24px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, color: "var(--secondary-color)", textDecoration: "none", fontSize: 14, fontWeight: 700 }}>← Dashboard</Link>
          <button onClick={openAdd} style={{ padding: "12px 24px", background: "var(--primary-color)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, boxShadow: "0 4px 12px rgba(177,69,74,0.2)" }}>
            <Plus size={18} /> Add Product
          </button>
        </div>
      </div>

      <div style={{ padding: 40, maxWidth: 1400, margin: "0 auto" }}>
        {/* Category Filter */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 16px", color: "#94a3b8" }}><Filter size={16} /></div>
          {["All", ...categories].map(c => (
            <button key={c} onClick={() => setFilterCat(c)}
              style={{
                padding: "8px 20px", borderRadius: 20, border: filterCat === c ? "none" : "1px solid #e2e8f0", 
                cursor: "pointer", fontWeight: 700, fontSize: 13,
                background: filterCat === c ? "var(--secondary-color)" : "#fff",
                color: filterCat === c ? "#fff" : "#64748b",
                transition: "all 0.2s"
              }}>{c}</button>
          ))}
        </div>

        {/* Product Grid */}
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {Array(6).fill(0).map((_, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 24, height: 320, border: "1px solid #f1f5f9" }}>
                <div style={{ height: 180, background: "#f1f5f9", borderRadius: "24px 24px 0 0", animation: "pulse 1.5s infinite" }} />
                <div style={{ padding: 24 }}>
                  <div style={{ height: 20, background: "#f1f5f9", borderRadius: 4, width: "60%", marginBottom: 12, animation: "pulse 1.5s infinite" }} />
                  <div style={{ height: 14, background: "#f8fafc", borderRadius: 4, width: "40%", animation: "pulse 1.5s infinite" }} />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", background: "#fff", borderRadius: 32, border: "1px dashed #cbd5e1" }}>
            <div style={{ width: 80, height: 80, background: "#f8fafc", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", color: "#cbd5e1" }}><Search size={32} /></div>
            <p style={{ fontSize: 18, color: "var(--secondary-color)", fontWeight: 600, margin: "0 0 8px" }}>No products found</p>
            <p style={{ color: "#94a3b8", fontSize: 14, margin: "0 0 24px" }}>Start by adding a new product to your menu.</p>
            <button onClick={openAdd} style={{ padding: "12px 28px", background: "var(--primary-color)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, cursor: "pointer" }}>Add First Product</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {filtered.map(p => (
              <div key={p.id} style={{ background: "#fff", borderRadius: 24, overflow: "hidden", border: "1px solid #f1f5f9", boxShadow: "0 4px 12px rgba(0,0,0,0.02)", transition: "transform 0.2s, box-shadow 0.2s" }} onMouseEnter={e => {e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.06)"}} onMouseLeave={e => {e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.02)"}}>
                <div style={{ position: "relative" }}>
                  <img src={getImageSrc(p.image)} alt={p.name} style={{ width: "100%", height: 180, objectFit: "cover" }} onError={(e) => { (e.target as HTMLImageElement).src = "/assets/food-hub.jpg"; }} />
                  <span style={{
                    position: "absolute", top: 12, right: 12,
                    background: p.availability === "Available" ? "#22c55e" : "#ef4444",
                    color: "#fff", padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 800,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                  }}>{p.availability}</span>
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <h3 style={{ fontFamily: "var(--playfair-display)", fontSize: 20, margin: 0, color: "var(--secondary-color)" }}>{p.name}</h3>
                    <span style={{ color: "var(--primary-color)", fontWeight: 800, fontSize: 16 }}>
                      {p.category === "Main Dish" ? `₱${p.price_medium}` : `₱${p.price}`}
                    </span>
                  </div>
                  <p style={{ fontSize: 13, color: "#64748b", margin: "0 0 20px" }}>{p.category} · {p.stocks} in stock</p>
                  
                  <div style={{ display: "flex", gap: 12 }}>
                    <button onClick={() => openEdit(p)} style={{ flex: 1, padding: "10px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, color: "var(--secondary-color)", fontWeight: 700, cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background="#f1f5f9"} onMouseLeave={e => e.currentTarget.style.background="#f8fafc"}><Edit2 size={14} /> Edit</button>
                    <button onClick={() => setDeleteId(p.id)} style={{ padding: "10px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 12, color: "#ef4444", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background="#fee2e2"} onMouseLeave={e => e.currentTarget.style.background="#fef2f2"}><Trash2 size={16} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <style dangerouslySetInnerHTML={{__html: `@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }`}} />
    </div>
  );
}
