"use client";

import Link from "next/link";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement Supabase Auth
    console.log("Logging in...", email, password);
    alert("Supabase Authentication will be wired up here!");
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--color-creamson)',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#fff',
        padding: '64px',
        borderRadius: '36px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
        width: '100%',
        maxWidth: '500px',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontFamily: 'var(--playfair-display)',
          fontSize: '48px',
          color: 'var(--secondary-color)',
          marginBottom: '16px'
        }}>Welcome Back</h2>
        
        <p style={{
          fontFamily: 'var(--plus-jakarta-sans)',
          color: 'var(--secondary-color)',
          opacity: 0.8,
          marginBottom: '32px'
        }}>Login to Suarez Food Hub</p>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: '16px 24px',
              borderRadius: '30px',
              border: '1px solid rgba(0,0,0,0.1)',
              fontFamily: 'var(--plus-jakarta-sans)',
              fontSize: '16px',
              outline: 'none'
            }}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              padding: '16px 24px',
              borderRadius: '30px',
              border: '1px solid rgba(0,0,0,0.1)',
              fontFamily: 'var(--plus-jakarta-sans)',
              fontSize: '16px',
              outline: 'none'
            }}
          />
          
          <button type="submit" style={{
            padding: '20px',
            borderRadius: '36px',
            backgroundColor: 'var(--primary-color)',
            color: '#fff',
            border: 'none',
            fontFamily: 'var(--plus-jakarta-sans)',
            fontSize: '18px',
            fontWeight: 600,
            cursor: 'pointer',
            marginTop: '10px'
          }}>
            Login
          </button>
        </form>

        <p style={{
          marginTop: '32px',
          fontFamily: 'var(--plus-jakarta-sans)',
          color: 'var(--secondary-color)',
          opacity: 0.8
        }}>
          Don't have an account? <Link href="/register" style={{ color: 'var(--primary-color)', fontWeight: 600, textDecoration: 'none' }}>Register here</Link>
        </p>
        
        <Link href="/" style={{
          display: 'block',
          marginTop: '16px',
          fontFamily: 'var(--plus-jakarta-sans)',
          color: 'var(--secondary-color)',
          opacity: 0.6,
          textDecoration: 'underline'
        }}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
