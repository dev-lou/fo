"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, CircleDashed, ArrowRight, Eye, Phone, MapPin, Search, ListOrdered, X, ArrowLeft } from "lucide-react";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  
  // Image Modal
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        showToast("Order status updated.");
        fetchOrders();
      } else {
        showToast("Failed to update status.", "error");
      }
    } catch (err) {
      showToast("Network error.", "error");
    }
  };

  const getStatusColor = (status: string) => {
    if (status.includes("Pending")) return "#f59e0b";
    if (status === "Preparing") return "#3b82f6";
    if (status === "Out for Delivery") return "#8b5cf6";
    if (status === "Completed") return "#22c55e";
    if (status === "Cancelled") return "#ef4444";
    return "#64748b";
  };

  const Timeline = ({ currentStatus }: { currentStatus: string }) => {
    const steps = [
      { label: "Pending", match: "Pending" },
      { label: "Preparing", match: "Preparing" },
      { label: "Delivery", match: "Out for Delivery" },
      { label: "Completed", match: "Completed" }
    ];

    let currentIndex = steps.findIndex(s => currentStatus.includes(s.match));
    if (currentStatus === "Cancelled") return <div style={{ color: "#ef4444", fontWeight: 700, padding: 12, background: "#fef2f2", borderRadius: 8, textAlign: "center" }}>Order Cancelled</div>;
    
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "24px 0", position: "relative" }}>
        <div style={{ position: "absolute", top: 10, left: 20, right: 20, height: 2, background: "#e2e8f0", zIndex: 0 }} />
        {steps.map((step, idx) => {
          const isActive = idx <= currentIndex;
          return (
            <div key={step.label} style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ width: 24, height: 24, borderRadius: "50%", background: isActive ? getStatusColor(currentStatus) : "#fff", border: `2px solid ${isActive ? getStatusColor(currentStatus) : "#cbd5e1"}`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", transition: "all 0.3s" }}>
                {isActive && <CheckCircle2 size={14} />}
              </div>
              <span style={{ fontSize: 11, fontWeight: isActive ? 700 : 500, color: isActive ? "var(--secondary-color)" : "#94a3b8", textTransform: "uppercase" }}>{step.label}</span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", fontFamily: "var(--plus-jakarta-sans)", paddingBottom: 100 }}>
      {toast && (
        <div style={{
          position: "fixed", top: 24, right: 24, zIndex: 9999,
          background: toast.type === "success" ? "#22c55e" : "#ef4444",
          color: "#fff", padding: "14px 24px", borderRadius: 12,
          fontWeight: 700, boxShadow: "0 10px 30px rgba(0,0,0,0.15)", display: "flex", alignItems: "center", gap: 8
        }}>
          {toast.type === "success" ? <CheckCircle2 size={18} /> : <X size={18} />} {toast.msg}
        </div>
      )}

      {/* Image Modal */}
      {previewImage && (
        <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, animation: "fadeIn 0.2s" }} onClick={() => setPreviewImage(null)}>
          <div style={{ position: "relative", maxWidth: 600, width: "100%", background: "#fff", padding: 8, borderRadius: 24, boxShadow: "0 40px 80px rgba(0,0,0,0.2)" }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setPreviewImage(null)} style={{ position: "absolute", top: -40, right: 0, background: "rgba(255,255,255,0.8)", backdropFilter: "blur(4px)", border: "none", width: 40, height: 40, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--secondary-color)" }}><X size={20} /></button>
            <img src={previewImage} alt="Payment Proof" style={{ width: "100%", borderRadius: 16, objectFit: "contain", maxHeight: "80vh" }} />
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ background: "#fff", padding: "24px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f1f5f9", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 48, height: 48, background: "rgba(177,69,74,0.08)", color: "var(--primary-color)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ListOrdered size={24} />
          </div>
          <div>
            <h1 style={{ fontFamily: "var(--playfair-display)", fontSize: 24, margin: 0, color: "var(--secondary-color)" }}>Order Management</h1>
            <p style={{ margin: 0, fontSize: 13, color: "#64748b", marginTop: 4 }}>Track and process customer orders in real-time</p>
          </div>
        </div>
        <Link href="/admin" style={{ padding: "12px 24px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, color: "var(--secondary-color)", textDecoration: "none", fontSize: 14, fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
      </div>

      <div style={{ padding: 40, maxWidth: 1400, margin: "0 auto" }}>
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {Array(3).fill(0).map((_, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 24, height: 200, border: "1px solid #f1f5f9", animation: "pulse 1.5s infinite" }} />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", background: "#fff", borderRadius: 32, border: "1px dashed #cbd5e1" }}>
            <div style={{ width: 80, height: 80, background: "#f8fafc", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", color: "#cbd5e1" }}><Search size={32} /></div>
            <p style={{ fontSize: 18, color: "var(--secondary-color)", fontWeight: 600, margin: "0 0 8px" }}>No orders yet</p>
            <p style={{ color: "#94a3b8", fontSize: 14, margin: 0 }}>Incoming orders will appear here automatically.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {orders.map(order => (
              <div key={order.id} style={{ background: "#fff", borderRadius: 28, border: "1px solid #f1f5f9", padding: 32, display: "flex", gap: 40, flexWrap: "wrap", boxShadow: "0 10px 30px rgba(0,0,0,0.02)" }}>
                
                {/* Left: Customer Info */}
                <div style={{ flex: "1 1 300px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: "var(--primary-color)", textTransform: "uppercase", letterSpacing: 1, background: "rgba(177,69,74,0.1)", padding: "4px 12px", borderRadius: 20 }}>Order #{order.id}</span>
                    <span style={{ fontSize: 13, color: "#64748b", fontWeight: 600 }}>{new Date(order.created_at).toLocaleString()}</span>
                  </div>
                  
                  <h3 style={{ margin: "0 0 12px", fontSize: 22, color: "var(--secondary-color)", fontFamily: "var(--playfair-display)" }}>{order.full_name}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 0 8px", color: "#64748b", fontSize: 14 }}><Phone size={14} /> {order.phone}</div>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 8, margin: "0 0 24px", color: "#64748b", fontSize: 14 }}><MapPin size={14} style={{ marginTop: 2 }} /> {order.address}</div>
                  
                  {/* Payment Info */}
                  <div style={{ background: "#f8fafc", padding: 20, borderRadius: 16, border: "1px solid #e2e8f0" }}>
                    <p style={{ margin: "0 0 12px", fontSize: 12, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1 }}>Payment Method</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 15, fontWeight: 800, color: order.payment_method === "GCash" ? "#007dfe" : "#22c55e" }}>
                        {order.payment_method}
                      </span>
                    </div>
                    {order.payment_method === "GCash" && (
                      <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px dashed #cbd5e1" }}>
                        <p style={{ margin: "0 0 8px", fontSize: 13, color: "#64748b" }}>Ref: <strong style={{ color: "var(--secondary-color)" }}>{order.reference_no}</strong></p>
                        {order.payment_proof ? (
                          <button onClick={() => setPreviewImage(order.payment_proof)} style={{ background: "#fff", border: "1px solid #e2e8f0", padding: "8px 16px", borderRadius: 10, color: "var(--secondary-color)", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, width: "100%", justifyContent: "center", transition: "all 0.2s" }} onMouseEnter={e => {e.currentTarget.style.borderColor="#007dfe"; e.currentTarget.style.color="#007dfe"}} onMouseLeave={e => {e.currentTarget.style.borderColor="#e2e8f0"; e.currentTarget.style.color="var(--secondary-color)"}}>
                            <Eye size={16} /> View GCash Receipt
                          </button>
                        ) : (
                          <span style={{ fontSize: 13, color: "#ef4444", fontWeight: 600 }}>No Receipt Uploaded</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Middle: Order Items */}
                <div style={{ flex: "2 1 350px", borderLeft: "1px solid #f1f5f9", borderRight: "1px solid #f1f5f9", padding: "0 40px" }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 16 }}>Order Items</p>
                  <div style={{ maxHeight: 240, overflowY: "auto", paddingRight: 8 }}>
                    {(() => {
                      try {
                        const items = JSON.parse(order.items);
                        return items.map((item: any, idx: number) => (
                          <div key={idx} style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, paddingBottom: 16, borderBottom: idx < items.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                            <div style={{ display: "flex", gap: 12 }}>
                              <img src={item.image?.startsWith('http') || item.image?.startsWith('/') ? item.image : `/assets/uploads/${item.image}`} alt={item.name} style={{ width: 48, height: 48, borderRadius: 12, objectFit: "cover" }} onError={(e) => { (e.target as HTMLImageElement).src = "/assets/food-hub.jpg"; }} />
                              <div>
                                <span style={{ fontWeight: 800, color: "var(--primary-color)", marginRight: 8 }}>{item.quantity}x</span> 
                                <span style={{ fontWeight: 600, color: "var(--secondary-color)" }}>{item.name}</span>
                                {item.variant && <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>Variant: {item.variant}</div>}
                              </div>
                            </div>
                            <span style={{ fontWeight: 700, color: "var(--secondary-color)" }}>₱{item.price * item.quantity}.00</span>
                          </div>
                        ));
                      } catch {
                        return <p style={{ color: "#ef4444" }}>Failed to parse items</p>;
                      }
                    })()}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, paddingTop: 24, borderTop: "2px dashed #e2e8f0" }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 1 }}>Total Amount</span>
                    <span style={{ fontSize: 32, fontFamily: "var(--playfair-display)", fontWeight: 700, color: "var(--primary-color)" }}>₱{order.total_price}.00</span>
                  </div>
                </div>

                {/* Right: Actions */}
                <div style={{ flex: "1 1 250px", display: "flex", flexDirection: "column" }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 16 }}>Order Status</p>
                  
                  {/* Visual Timeline component replacing simple text */}
                  <Timeline currentStatus={order.status} />

                  <div style={{ marginTop: "auto" }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: "#64748b", margin: "0 0 8px", textTransform: "uppercase", letterSpacing: 1 }}>Update Status</p>
                    <div style={{ position: "relative" }}>
                      <select 
                        value={order.status} 
                        onChange={e => updateStatus(order.id, e.target.value)}
                        style={{ width: "100%", padding: "16px 20px", background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: 16, color: "var(--secondary-color)", fontWeight: 700, fontSize: 14, outline: "none", cursor: "pointer", appearance: "none", transition: "border 0.2s" }}
                        onFocus={e => e.target.style.borderColor = "var(--primary-color)"}
                        onBlur={e => e.target.style.borderColor = "#cbd5e1"}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Pending (Verifying Payment)">Pending (Verifying Payment)</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                      <div style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#94a3b8" }}>
                        <ArrowRight size={16} style={{ transform: "rotate(90deg)" }} />
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}} />
    </div>
  );
}
