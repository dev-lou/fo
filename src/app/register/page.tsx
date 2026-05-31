"use client";

import Link from "next/link";
import { useState } from "react";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement Supabase Auth Sign Up
    console.log("Registering...", fullName, email, password);
    alert("Supabase Registration will be wired up here!");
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
        }}>Create Account</h2>
        
        <p style={{
          fontFamily: 'var(--plus-jakarta-sans)',
          color: 'var(--secondary-color)',
          opacity: 0.8,
          marginBottom: '32px'
        }}>Join Suarez Food Hub today!</p>

        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <input 
            type="text" 
            placeholder="Full Name" 
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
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
            Register
          </button>
        </form>

        <p style={{
          marginTop: '32px',
          fontFamily: 'var(--plus-jakarta-sans)',
          color: 'var(--secondary-color)',
          opacity: 0.8
        }}>
          Already have an account? <Link href="/login" style={{ color: 'var(--primary-color)', fontWeight: 600, textDecoration: 'none' }}>Login here</Link>
        </p>
      </div>
    </div>
  );
}
