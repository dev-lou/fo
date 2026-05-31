"use client";

import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Settings, Activity, Users, DollarSign, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { label: "Today's Revenue", value: "₱12,450", trend: "+14%", icon: DollarSign, color: "#10b981" },
    { label: "Active Orders", value: "24", trend: "+5%", icon: ShoppingBag, color: "#3b82f6" },
    { label: "Total Customers", value: "1,204", trend: "+2%", icon: Users, color: "#8b5cf6" },
    { label: "Completion Rate", value: "98%", trend: "+1%", icon: Activity, color: "#f59e0b" }
  ];

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", fontFamily: "var(--plus-jakarta-sans)" }}>
      
      {/* Header */}
      <div style={{ background: "#fff", padding: "24px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f1f5f9", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 48, height: 48, background: "rgba(177,69,74,0.08)", color: "var(--primary-color)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <LayoutDashboard size={24} />
          </div>
          <div>
            <h1 style={{ fontFamily: "var(--playfair-display)", fontSize: 24, margin: 0, color: "var(--secondary-color)" }}>Admin Dashboard</h1>
            <p style={{ margin: 0, fontSize: 13, color: "#64748b", marginTop: 4 }}>Overview of your restaurant performance</p>
          </div>
        </div>
        <Link href="/" style={{ padding: "12px 24px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, color: "var(--secondary-color)", textDecoration: "none", fontSize: 14, fontWeight: 700 }}>Exit Admin Panel</Link>
      </div>

      <div style={{ padding: 40, maxWidth: 1400, margin: "0 auto" }}>
        
        {/* Stats Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, marginBottom: 40 }}>
          {stats.map(stat => (
            <div key={stat.label} style={{ background: "#fff", padding: 32, borderRadius: 24, border: "1px solid #f1f5f9", boxShadow: "0 10px 30px rgba(0,0,0,0.02)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div style={{ width: 48, height: 48, borderRadius: 16, background: `${stat.color}15`, color: stat.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <stat.icon size={24} />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#10b981", fontSize: 13, fontWeight: 700, background: "#ecfdf5", padding: "4px 10px", borderRadius: 20 }}>
                  <TrendingUp size={14} /> {stat.trend}
                </div>
              </div>
              <p style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600, color: "#64748b" }}>{stat.label}</p>
              <h2 style={{ margin: 0, fontSize: 32, fontFamily: "var(--playfair-display)", color: "var(--secondary-color)" }}>{stat.value}</h2>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <h2 style={{ fontFamily: "var(--playfair-display)", fontSize: 24, margin: "0 0 24px", color: "var(--secondary-color)" }}>Management Modules</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          
          <Link href="/admin/menu" style={{ textDecoration: "none", display: "block" }}>
            <div style={{ background: "#fff", padding: 40, borderRadius: 32, border: "1px solid #f1f5f9", boxShadow: "0 10px 30px rgba(0,0,0,0.02)", transition: "transform 0.2s, box-shadow 0.2s" }} onMouseEnter={e => {e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.06)"}} onMouseLeave={e => {e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{ width: 64, height: 64, background: "var(--primary-color)", color: "#fff", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                <LayoutDashboard size={32} />
              </div>
              <h3 style={{ fontFamily: "var(--playfair-display)", fontSize: 24, margin: "0 0 12px", color: "var(--secondary-color)" }}>Menu Management</h3>
              <p style={{ color: "#64748b", margin: 0, fontSize: 15, lineHeight: 1.6 }}>Add, edit, remove products, update stocks, and modify variant prices.</p>
            </div>
          </Link>
          
          <Link href="/admin/orders" style={{ textDecoration: "none", display: "block" }}>
            <div style={{ background: "#fff", padding: 40, borderRadius: 32, border: "1px solid #f1f5f9", boxShadow: "0 10px 30px rgba(0,0,0,0.02)", transition: "transform 0.2s, box-shadow 0.2s" }} onMouseEnter={e => {e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.06)"}} onMouseLeave={e => {e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{ width: 64, height: 64, background: "#3b82f6", color: "#fff", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                <ShoppingBag size={32} />
              </div>
              <h3 style={{ fontFamily: "var(--playfair-display)", fontSize: 24, margin: "0 0 12px", color: "var(--secondary-color)" }}>Order Tracking</h3>
              <p style={{ color: "#64748b", margin: 0, fontSize: 15, lineHeight: 1.6 }}>View incoming orders, verify GCash receipts, and update delivery statuses.</p>
            </div>
          </Link>
          
          <Link href="/admin/settings" style={{ textDecoration: "none", display: "block" }}>
            <div style={{ background: "#fff", padding: 40, borderRadius: 32, border: "1px solid #f1f5f9", boxShadow: "0 10px 30px rgba(0,0,0,0.02)", transition: "transform 0.2s, box-shadow 0.2s" }} onMouseEnter={e => {e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.06)"}} onMouseLeave={e => {e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{ width: 64, height: 64, background: "#10b981", color: "#fff", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                <Settings size={32} />
              </div>
              <h3 style={{ fontFamily: "var(--playfair-display)", fontSize: 24, margin: "0 0 12px", color: "var(--secondary-color)" }}>Store Settings</h3>
              <p style={{ color: "#64748b", margin: 0, fontSize: 15, lineHeight: 1.6 }}>Configure payment methods, upload new GCash QR codes, and system config.</p>
            </div>
          </Link>
          
        </div>
      </div>
    </div>
  );
}
