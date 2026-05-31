"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Banknote, Smartphone, UploadCloud, CheckCircle2, ShoppingBag } from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  
  // ─── State ───────────────────────────────────────────
  const [cart, setCart] = useState<any[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);
  
  const [formData, setFormData] = useState({
    fullName: "", email: "", phone: "", address: "", municipality: "Iloilo City", notes: ""
  });
  const [paymentMethod, setPaymentMethod] = useState("COD");
  
  // GCash specific
  const [gcashQr, setGcashQr] = useState("");
  const [referenceNo, setReferenceNo] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofPreview, setProofPreview] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  // ─── Effects ─────────────────────────────────────────
  useEffect(() => {
    const saved = localStorage.getItem("sfh_cart");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length === 0) {
        router.push("/menu");
      } else {
        setCart(parsed);
        setTotalPrice(parsed.reduce((s: number, c: any) => s + c.price * c.quantity, 0));
      }
    } else {
      router.push("/menu");
    }

    fetch("/api/settings")
      .then(r => r.json())
      .then(d => setGcashQr(d.gcash_qr_url || ""))
      .catch(() => {});

    const checkAuth = async () => {
      const { createClient } = await import('@supabase/supabase-js');
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        sessionStorage.setItem("redirect_after_login", "/checkout");
        router.push("/login");
      }
    };
    checkAuth();
  }, [router]);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProofFile(file);
      setProofPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === "GCash") {
      if (!referenceNo.trim()) return showToast("Please enter the GCash Reference Number.", "error");
      if (!proofFile) return showToast("Please upload the GCash payment receipt.", "error");
    }
    setSubmitting(true);
    
    const fd = new FormData();
    fd.append("full_name", formData.fullName);
    fd.append("email", formData.email);
    fd.append("phone", formData.phone);
    fd.append("address", `${formData.address}, ${formData.municipality}`);
    fd.append("notes", formData.notes);
    fd.append("payment_method", paymentMethod);
    fd.append("cart", JSON.stringify(cart));
    fd.append("total_price", String(totalPrice));
    
    if (paymentMethod === "GCash") {
      fd.append("reference_no", referenceNo);
      if (proofFile) fd.append("payment_proof", proofFile);
    }

    try {
      const res = await fetch("/api/orders", { method: "POST", body: fd });
      const data = await res.json();
      
      if (res.ok) {
        localStorage.removeItem("sfh_cart");
        router.push(`/track-order?id=${data.orderId}`);
      } else {
        showToast(data.error || "Order failed to place.", "error");
        setSubmitting(false);
      }
    } catch (err) {
      showToast("Network error. Please try again.", "error");
      setSubmitting(false);
    }
  };

  const getImageSrc = (img: string) => img?.startsWith("http") || img?.startsWith("/") ? img : `/assets/uploads/${img}`;

  return (
    <div style={{ background: "var(--color-creamson)", minHeight: "100vh", fontFamily: "var(--plus-jakarta-sans)", paddingBottom: 100 }}>
      {toast && (
        <div style={{
          position: "fixed", top: 24, right: 24, zIndex: 9999,
          background: toast.type === "success" ? "#22c55e" : "#ef4444",
          color: "#fff", padding: "14px 24px", borderRadius: 12,
          fontWeight: 700, boxShadow: "0 8px 30px rgba(0,0,0,0.15)", display: "flex", alignItems: "center", gap: 8
        }}>
          {toast.type === "success" ? <CheckCircle2 size={18} /> : <X size={18} />} {toast.msg}
        </div>
      )}

      {/* Header */}
      <header style={{ background: "rgba(255,255,255,0.8)", backdropFilter: "blur(12px)", padding: "20px 40px", borderBottom: "1px solid rgba(0,0,0,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
        <Link href="/menu" style={{ textDecoration: "none" }}>
          <h1 style={{ fontFamily: "var(--playfair-display)", fontSize: 24, margin: 0, color: "var(--secondary-color)" }}>Suarez Food Hub</h1>
        </Link>
        <Link href="/menu" style={{ color: "var(--primary-color)", fontWeight: 700, textDecoration: "none", display: "flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 20, transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background = "rgba(177,69,74,0.08)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
          <ArrowLeft size={16} /> Back to Menu
        </Link>
      </header>

      <div style={{ maxWidth: 1200, margin: "40px auto 0", padding: "0 24px", display: "flex", gap: 40, alignItems: "flex-start", flexWrap: "wrap" }}>
        
        {/* Left Column: Form */}
        <div style={{ flex: "1 1 600px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
            <div style={{ width: 48, height: 48, background: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", color: "var(--primary-color)" }}>
              <ShoppingBag size={20} />
            </div>
            <h2 style={{ fontFamily: "var(--playfair-display)", fontSize: 36, color: "var(--secondary-color)", margin: 0 }}>Secure Checkout</h2>
          </div>
          
          <form onSubmit={handleSubmit} style={{ background: "#fff", padding: "40px", borderRadius: 32, boxShadow: "0 20px 40px rgba(0,0,0,0.04)", border: "1px solid #f1f5f9" }}>
            
            <h3 style={{ fontSize: 18, color: "var(--secondary-color)", margin: "0 0 24px", fontWeight: 800 }}>Delivery Details</h3>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#94a3b8", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Full Name</label>
                <input type="text" required value={formData.fullName} onChange={e => setFormData(f => ({...f, fullName: e.target.value}))}
                  style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #e2e8f0", background: "#f8fafc", fontSize: 15, outline: "none", boxSizing: "border-box", transition: "border 0.2s" }} onFocus={e => e.target.style.borderColor = "var(--primary-color)"} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#94a3b8", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Phone Number</label>
                <input type="text" required value={formData.phone} onChange={e => setFormData(f => ({...f, phone: e.target.value}))}
                  style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #e2e8f0", background: "#f8fafc", fontSize: 15, outline: "none", boxSizing: "border-box", transition: "border 0.2s" }} onFocus={e => e.target.style.borderColor = "var(--primary-color)"} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#94a3b8", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Email Address</label>
              <input type="email" required value={formData.email} onChange={e => setFormData(f => ({...f, email: e.target.value}))}
                style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #e2e8f0", background: "#f8fafc", fontSize: 15, outline: "none", boxSizing: "border-box", transition: "border 0.2s" }} onFocus={e => e.target.style.borderColor = "var(--primary-color)"} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 20 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#94a3b8", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Specific Address</label>
                <input type="text" placeholder="Street, Brgy, House No." required value={formData.address} onChange={e => setFormData(f => ({...f, address: e.target.value}))}
                  style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #e2e8f0", background: "#f8fafc", fontSize: 15, outline: "none", boxSizing: "border-box", transition: "border 0.2s" }} onFocus={e => e.target.style.borderColor = "var(--primary-color)"} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#94a3b8", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Municipality</label>
                <select value={formData.municipality} onChange={e => setFormData(f => ({...f, municipality: e.target.value}))}
                  style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #e2e8f0", background: "#f8fafc", fontSize: 15, outline: "none", boxSizing: "border-box", transition: "border 0.2s" }} onFocus={e => e.target.style.borderColor = "var(--primary-color)"} onBlur={e => e.target.style.borderColor = "#e2e8f0"}>
                  <option>Iloilo City</option><option>Oton</option><option>Pavia</option><option>Leganes</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: 40 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#94a3b8", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Order Notes (Optional)</label>
              <input type="text" placeholder="e.g. extra chili, landmark near covered court" value={formData.notes} onChange={e => setFormData(f => ({...f, notes: e.target.value}))}
                style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #e2e8f0", background: "#f8fafc", fontSize: 15, outline: "none", boxSizing: "border-box", transition: "border 0.2s" }} onFocus={e => e.target.style.borderColor = "var(--primary-color)"} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
            </div>

            <div style={{ height: 1, background: "#f1f5f9", margin: "0 -40px 32px" }}></div>

            {/* Payment Method */}
            <h3 style={{ fontSize: 18, color: "var(--secondary-color)", margin: "0 0 24px", fontWeight: 800 }}>Payment Method</h3>
            
            <div style={{ display: "flex", gap: 20, marginBottom: 32 }}>
              {["COD", "GCash"].map(method => (
                <div key={method} onClick={() => setPaymentMethod(method)}
                  style={{
                    flex: 1, padding: 24, borderRadius: 20, cursor: "pointer", textAlign: "center",
                    border: "2px solid", borderColor: paymentMethod === method ? "var(--primary-color)" : "#e2e8f0",
                    background: paymentMethod === method ? "rgba(177,69,74,0.03)" : "#fff",
                    transition: "all 0.2s cubic-bezier(0.165, 0.84, 0.44, 1)",
                    transform: paymentMethod === method ? "translateY(-4px)" : "translateY(0)",
                    boxShadow: paymentMethod === method ? "0 12px 24px rgba(177,69,74,0.1)" : "none"
                  }}>
                  <div style={{ color: paymentMethod === method ? "var(--primary-color)" : "#94a3b8", marginBottom: 12, display: "flex", justifyContent: "center" }}>
                    {method === "COD" ? <Banknote size={32} /> : <Smartphone size={32} />}
                  </div>
                  <div style={{ fontWeight: 800, color: paymentMethod === method ? "var(--primary-color)" : "var(--secondary-color)", fontSize: 16 }}>
                    {method === "COD" ? "Cash on Delivery" : "GCash Transfer"}
                  </div>
                </div>
              ))}
            </div>

            {/* GCash Flow */}
            {paymentMethod === "GCash" && (
              <div style={{ background: "#f8fafc", padding: 32, borderRadius: 24, border: "1px dashed #cbd5e1", marginBottom: 32, animation: "fadeIn 0.3s" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                  <div style={{ background: "#007dfe", color: "#fff", padding: "4px 12px", borderRadius: 20, fontWeight: 800, fontSize: 12 }}>GCash</div>
                  <span style={{ color: "var(--secondary-color)", fontWeight: 600 }}>Scan and upload receipt</span>
                </div>
                
                <div style={{ display: "flex", gap: 32, alignItems: "flex-start", flexWrap: "wrap" }}>
                  <div style={{ flex: 1, minWidth: 200, textAlign: "center", background: "#fff", padding: 20, borderRadius: 16, border: "1px solid #e2e8f0" }}>
                    <p style={{ fontSize: 13, color: "#64748b", margin: "0 0 16px", fontWeight: 600 }}>1. Scan QR to pay <strong>₱{totalPrice}.00</strong></p>
                    {gcashQr ? (
                      <img src={gcashQr} alt="GCash QR" style={{ width: "100%", maxWidth: 200, borderRadius: 12 }} />
                    ) : (
                      <div style={{ width: "100%", maxWidth: 200, height: 200, background: "#f1f5f9", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", color: "#94a3b8", fontSize: 13 }}>No QR Available</div>
                    )}
                  </div>
                  
                  <div style={{ flex: "2 1 300px" }}>
                    <p style={{ fontSize: 13, color: "#64748b", margin: "0 0 8px", fontWeight: 600 }}>2. Enter Reference Number</p>
                    <input type="text" placeholder="e.g. 1234567890123" required value={referenceNo} onChange={e => setReferenceNo(e.target.value)}
                      style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #cbd5e1", background: "#fff", fontSize: 15, outline: "none", boxSizing: "border-box", marginBottom: 24, transition: "border 0.2s" }} onFocus={e => e.target.style.borderColor = "#007dfe"} onBlur={e => e.target.style.borderColor = "#cbd5e1"} />
                    
                    <p style={{ fontSize: 13, color: "#64748b", margin: "0 0 8px", fontWeight: 600 }}>3. Upload Screenshot</p>
                    <input ref={fileRef} type="file" accept="image/*" onChange={handleImageChange} style={{ display: "none" }} />
                    <button type="button" onClick={() => fileRef.current?.click()} style={{
                      padding: "16px 24px", background: "#fff", border: proofPreview ? "1px solid #22c55e" : "1px solid #cbd5e1", borderRadius: 12,
                      color: proofPreview ? "#22c55e" : "var(--secondary-color)", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 12, width: "100%", justifyContent: "center", transition: "all 0.2s"
                    }}>
                      {proofPreview ? <CheckCircle2 size={18} /> : <UploadCloud size={18} />}
                      {proofPreview ? "Screenshot Uploaded" : "Upload Receipt Image"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            <button type="submit" disabled={submitting} style={{
              width: "100%", padding: 24, background: "var(--primary-color)", color: "#fff",
              border: "none", borderRadius: 20, fontFamily: "var(--plus-jakarta-sans)",
              fontWeight: 800, fontSize: 18, cursor: submitting ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
              opacity: submitting ? 0.8 : 1, transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: "0 12px 30px rgba(177,69,74,0.25)"
            }}
            onMouseDown={e => { if(!submitting) e.currentTarget.style.transform = "scale(0.98)" }}
            onMouseUp={e => { if(!submitting) e.currentTarget.style.transform = "scale(1)" }}
            onMouseLeave={e => { if(!submitting) e.currentTarget.style.transform = "scale(1)" }}
            >
              {submitting ? "Processing Order..." : `Complete Order • ₱${totalPrice}.00`}
            </button>

          </form>
        </div>

        {/* Right Column: Order Summary */}
        <div style={{ flex: "1 1 380px", position: "sticky", top: 100 }}>
          <div style={{ background: "#fff", padding: 32, borderRadius: 32, boxShadow: "0 20px 40px rgba(0,0,0,0.04)", border: "1px solid #f1f5f9" }}>
            <h3 style={{ fontFamily: "var(--playfair-display)", fontSize: 26, color: "var(--secondary-color)", margin: "0 0 24px" }}>Order Summary</h3>
            
            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 24, maxHeight: 400, overflowY: "auto", paddingRight: 8 }}>
              {cart.map(item => (
                <div key={`${item.id}-${item.variant}`} style={{ display: "flex", gap: 16 }}>
                  <img src={getImageSrc(item.image)} alt={item.name} style={{ width: 64, height: 64, borderRadius: 16, objectFit: "cover", border: "1px solid #f1f5f9" }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 700, margin: "0 0 4px", fontSize: 15, color: "var(--secondary-color)" }}>{item.name}</p>
                    {item.variant && <p style={{ fontSize: 12, color: "#94a3b8", margin: "0 0 4px" }}>{item.variant}</p>}
                    <p style={{ fontSize: 13, color: "#94a3b8", margin: 0, fontWeight: 600 }}>Qty: {item.quantity}</p>
                  </div>
                  <div style={{ fontWeight: 800, color: "var(--primary-color)" }}>₱{item.price * item.quantity}.00</div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "2px dashed #e2e8f0", paddingTop: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, color: "#64748b", fontSize: 15 }}>
                <span>Subtotal</span>
                <span style={{ fontWeight: 600, color: "var(--secondary-color)" }}>₱{totalPrice}.00</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24, color: "#64748b", fontSize: 15 }}>
                <span>Delivery Fee</span>
                <span style={{ fontWeight: 600, color: "var(--secondary-color)" }}>Calculated via SMS</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f8fafc", padding: 20, borderRadius: 20 }}>
                <span style={{ fontWeight: 800, fontSize: 16, color: "var(--secondary-color)", textTransform: "uppercase", letterSpacing: 1 }}>Total</span>
                <span style={{ fontFamily: "var(--playfair-display)", fontWeight: 700, fontSize: 32, color: "var(--primary-color)" }}>₱{totalPrice}.00</span>
              </div>
            </div>
          </div>
        </div>

      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
      `}} />
    </div>
  );
}
