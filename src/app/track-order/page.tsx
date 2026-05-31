"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Utensils } from "lucide-react";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [result, setResult] = useState<null | { status: string; items: string; name: string }>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    // TODO: Wire up to Supabase to fetch real order
    setResult(null);
  };

  const STATUS_STEPS = ["Pending", "Preparing", "Out for Delivery", "Completed"];
  const currentStep = result ? STATUS_STEPS.indexOf(result.status) : -1;

  return (
    <div style={{ backgroundColor: "var(--color-creamson)", minHeight: "100vh" }}>
      <Navbar />

      <div style={{ maxWidth: 640, margin: "80px auto", padding: "0 32px" }}>
        <h1 style={{ fontFamily: "var(--playfair-display)", fontSize: 56, color: "var(--secondary-color)", textAlign: "center", marginBottom: 8 }}>
          Track Your Order
        </h1>
        <p style={{ fontFamily: "var(--plus-jakarta-sans)", textAlign: "center", color: "var(--secondary-color)", opacity: 0.7, marginBottom: 48 }}>
          Enter your Order ID to see your current delivery status.
        </p>

        <form onSubmit={handleSearch} style={{ display: "flex", gap: 12 }}>
          <input
            type="text"
            placeholder="Enter your Order ID (e.g. ORD-12345)"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            required
            style={{
              flex: 1, padding: "18px 24px", borderRadius: "40px",
              border: "1px solid rgba(0,0,0,0.1)",
              fontFamily: "var(--plus-jakarta-sans)", fontSize: 16, outline: "none",
              background: "#fff"
            }}
          />
          <button type="submit" style={{
            padding: "18px 32px", background: "var(--primary-color)",
            color: "#fff", border: "none", borderRadius: "40px",
            fontFamily: "var(--plus-jakarta-sans)", fontWeight: 700,
            fontSize: 16, cursor: "pointer"
          }}>Track</button>
        </form>

        {searched && !result && (
          <div style={{
            marginTop: 48, background: "#fff", borderRadius: 24,
            padding: 40, textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)"
          }}>
            <p style={{ fontFamily: "var(--playfair-display)", fontSize: 24, color: "var(--secondary-color)" }}>Order not found.</p>
            <p style={{ fontFamily: "var(--plus-jakarta-sans)", opacity: 0.6, marginTop: 8 }}>
              Please check your Order ID and try again. You'll need to be logged in or have your order ID from the confirmation email.
            </p>
            <Link href="/login" style={{
              display: "inline-block", marginTop: 24, padding: "14px 32px",
              background: "var(--primary-color)", color: "#fff",
              borderRadius: "30px", fontFamily: "var(--plus-jakarta-sans)",
              fontWeight: 700, textDecoration: "none"
            }}>Login to View Orders</Link>
          </div>
        )}
      </div>
    </div>
  );
}
