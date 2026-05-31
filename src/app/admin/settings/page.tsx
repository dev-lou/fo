"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Settings, UploadCloud, Save, Smartphone, X, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [gcashQr, setGcashQr] = useState<string>("");
  const [qrFile, setQrFile] = useState<File | null>(null);
  const [previewQr, setPreviewQr] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/settings")
      .then(r => r.json())
      .then(d => {
        if (d.gcash_qr_url) {
          setGcashQr(d.gcash_qr_url);
          setPreviewQr(d.gcash_qr_url);
        }
      })
      .catch(console.error);
  }, []);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setQrFile(file);
      setPreviewQr(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    if (!qrFile) return showToast("Please select a new QR code image first", "error");
    
    setSaving(true);
    const fd = new FormData();
    fd.append("gcash_qr", qrFile);

    try {
      const res = await fetch("/api/settings", { method: "POST", body: fd });
      if (res.ok) {
        const data = await res.json();
        setGcashQr(data.gcash_qr_url);
        setQrFile(null);
        showToast("GCash QR Code updated successfully!");
      } else {
        showToast("Failed to update Settings", "error");
      }
    } catch {
      showToast("Network Error", "error");
    } finally {
      setSaving(false);
    }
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

      {/* Header */}
      <div style={{ background: "#fff", padding: "24px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f1f5f9", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 48, height: 48, background: "rgba(177,69,74,0.08)", color: "var(--primary-color)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Settings size={24} />
          </div>
          <div>
            <h1 style={{ fontFamily: "var(--playfair-display)", fontSize: 24, margin: 0, color: "var(--secondary-color)" }}>System Settings</h1>
            <p style={{ margin: 0, fontSize: 13, color: "#64748b", marginTop: 4 }}>Manage payment methods and store configuration</p>
          </div>
        </div>
        <Link href="/admin" style={{ padding: "12px 24px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, color: "var(--secondary-color)", textDecoration: "none", fontSize: 14, fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
      </div>

      <div style={{ padding: 40, maxWidth: 800, margin: "0 auto" }}>
        <div style={{ background: "#fff", borderRadius: 32, padding: 40, boxShadow: "0 20px 40px rgba(0,0,0,0.04)", border: "1px solid #f1f5f9" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <div style={{ width: 40, height: 40, background: "#f0f9ff", color: "#007dfe", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Smartphone size={20} />
            </div>
            <h2 style={{ fontFamily: "var(--playfair-display)", fontSize: 24, margin: 0, color: "var(--secondary-color)" }}>GCash Configuration</h2>
          </div>
          
          <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.6, marginBottom: 32 }}>Upload the active GCash QR code that customers will scan during checkout. Update this whenever your account limit is reached.</p>

          <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 250 }}>
              <div style={{ width: "100%", maxWidth: 300, aspectRatio: "1/1", background: "#f8fafc", borderRadius: 24, border: "2px dashed #cbd5e1", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", margin: "0 auto 24px" }}>
                {previewQr ? (
                  <img src={previewQr} alt="QR Preview" style={{ width: "100%", height: "100%", objectFit: "contain", padding: 20 }} />
                ) : (
                  <div style={{ textAlign: "center", color: "#94a3b8" }}>
                    <UploadCloud size={48} style={{ margin: "0 auto 12px" }} />
                    <p style={{ fontSize: 13, fontWeight: 600 }}>No QR uploaded</p>
                  </div>
                )}
              </div>
            </div>

            <div style={{ flex: 1, minWidth: 250, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Update Image</p>
              
              <input ref={fileRef} type="file" accept="image/*" onChange={handleImageChange} style={{ display: "none" }} />
              <button onClick={() => fileRef.current?.click()} style={{ width: "100%", padding: "16px 20px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 16, color: "var(--secondary-color)", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 24, transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background="#f1f5f9"} onMouseLeave={e => e.currentTarget.style.background="#f8fafc"}>
                <UploadCloud size={18} /> Choose New Image
              </button>

              <button onClick={handleSave} disabled={!qrFile || saving} style={{ width: "100%", padding: "16px 20px", background: "var(--primary-color)", border: "none", borderRadius: 16, color: "#fff", fontWeight: 800, cursor: (!qrFile || saving) ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 12, opacity: (!qrFile || saving) ? 0.6 : 1, transition: "transform 0.2s, box-shadow 0.2s", boxShadow: (!qrFile || saving) ? "none" : "0 10px 24px rgba(177,69,74,0.25)" }}>
                <Save size={18} /> {saving ? "Saving..." : "Save Settings"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
