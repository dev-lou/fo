"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "@/components/Navbar";
import { Search, Utensils, ShoppingCart, Truck, Star, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: number;
  price_medium: number;
  price_large: number;
  description: string;
  image: string;
  category: string;
  rating: number;
}

export default function Home() {
  const [popularFoods, setPopularFoods] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 600, offset: 50, once: true, disable: 'mobile' });
    
    // Fetch top 3 products for the popular section
    fetch("/api/products")
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) {
          // Sort by rating (or just take first 3)
          const sorted = data.sort((a, b) => (b.rating || 5) - (a.rating || 5)).slice(0, 3);
          setPopularFoods(sorted);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getImageSrc = (img: string) => img?.startsWith("http") || img?.startsWith("/") ? img : `/assets/uploads/${img}`;

  return (
    <>
      {/* HEADER */}
      <Navbar />

      {/* 1. HERO */}
      <section className="hero" style={{ position: "relative", overflow: "hidden" }}>
        <div className="hero-image" style={{ position: "relative", overflow: "hidden", backgroundColor: "#fff" }}>
          <img src="/assets/food-hub.jpg" alt="Suarez Food Hub" data-aos="fade-up" style={{ width: "100%", height: "100%", objectFit: "contain", transform: `translateY(${scrollY * 0.15}px) scale(0.85)`, transformOrigin: "center" }} />
          <div className="hero-image__overlay" style={{ backgroundColor: "#fff" }}></div>
        </div>

        <div className="hero-content">
          <div className="hero-content-info" data-aos="fade-left">
            <h1>Taste the Best Filipino Food in Town</h1>
            <p>From siomai to lumpia, main dishes to refreshing drinks — Suarez Food Hub brings authentic Filipino flavors straight to your door. Order online anytime!</p>
            <div className="hero-content__buttons">
              <Link href="/menu" className="hero-content__order-button" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                Order Now <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="hero-content__testimonial" data-aos="fade-up">
            <div className="hero-content__customer flex-center">
              <h4>24<span>k+</span></h4>
              <p>Happy Customers</p>
            </div>
            <div className="hero-content__review">
              <img src="/assets/user.png" alt="user" />
              <p>"Best food delivery I've ever tried! Fresh and affordable!"</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POPULAR FOODS */}
      <section className="popular-foods" id="menu">
        <h2 className="popular-foods__title" data-aos="flip-up">Popular Food</h2>

        <div className="popular-foods__catalogue" data-aos="fade-up">
          {loading ? (
             Array(3).fill(0).map((_, i) => (
              <article key={i} className="popular-foods__card">
                <div style={{ width: "100%", height: 200, background: "#e2e8f0", borderRadius: 12, animation: "pulse 1.5s infinite" }} />
                <div style={{ width: "70%", height: 24, background: "#e2e8f0", marginTop: 16, borderRadius: 6, animation: "pulse 1.5s infinite" }} />
              </article>
            ))
          ) : popularFoods.length === 0 ? (
            <div style={{ textAlign: "center", width: "100%", padding: "40px 0" }}>
              <Utensils size={48} color="rgba(255,255,255,0.4)" style={{ margin: "0 auto 16px" }} />
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 18, fontWeight: 500 }}>Our chefs are preparing the popular menu.<br/>Check back soon!</p>
            </div>
          ) : (
            popularFoods.map((item, idx) => (
              <article key={item.id} className={`popular-foods__card ${idx === 1 ? 'active-card' : ''}`}>
                <img className="popular-foods__card-image" src={getImageSrc(item.image)} alt={item.name} style={{ borderRadius: "12px", objectFit: "cover" }} onError={(e) => { (e.target as HTMLImageElement).src = "/assets/food-hub.jpg"; }} />
                <h4 className="popular-foods__card-title">{item.name}</h4>
                <div className="popular-foods__card-details flex-between">
                  <div className="popular-foods__card-rating" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Star size={16} fill="#f59e0b" color="#f59e0b" />
                    <p>{item.rating || "5.0"}</p>
                  </div>
                  <p className="popular-foods__card-price">
                    {item.category === "Main Dish" ? `₱${item.price_medium}` : `₱${item.price}`}
                  </p>
                </div>
              </article>
            ))
          )}
        </div>

        <Link href="/menu" className="popular-foods__button" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          Explore All Food <ArrowRight size={20} />
        </Link>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="subscription flex-center mobile-padding" id="services" style={{ flexDirection: 'column', gap: '0', padding: '80px 64px' }}>
        <h2 data-aos="flip-down" className="mobile-font-huge" style={{ fontSize: '56px', lineHeight: '1.2' }}>Order in 3 Easy Steps</h2>
        <p data-aos="fade-up" className="mobile-text-center" style={{ marginTop: '16px', marginBottom: '60px', opacity: 0.85, fontSize: '18px' }}>Fresh Filipino food delivered straight to your door</p>

        <div data-aos="fade-up" style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', justifyContent: 'center', width: '100%', maxWidth: '900px' }}>
          {[
            { step: '01', icon: <Utensils size={48} />, title: 'Browse & Select', desc: 'Pick your favorite dishes from our menu — siomai, lumpia, main dishes, drinks and more.' },
            { step: '02', icon: <ShoppingCart size={48} />, title: 'Add to Cart', desc: 'Choose your variant, set the quantity, and add items to your basket.' },
            { step: '03', icon: <Truck size={48} />, title: 'Checkout & Track', desc: 'Fill in your delivery details, pay via COD or GCash, then track your order live.' },
          ].map(({ step, icon, title, desc }) => (
            <div key={step} style={{ flex: '1', minWidth: '220px', background: 'rgba(255,255,255,0.1)', borderRadius: '24px', padding: '40px 32px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.15)', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(10px)' }}>
              <div style={{ position: 'absolute', top: -10, right: -10, fontFamily: 'var(--playfair-display)', fontSize: '140px', fontWeight: 900, color: '#fff', opacity: 0.05, lineHeight: 1, pointerEvents: 'none' }}>{step}</div>
              <div style={{ marginBottom: '24px', color: '#fff', position: 'relative', zIndex: 1 }}>{icon}</div>
              <h3 style={{ fontFamily: 'var(--playfair-display)', fontSize: '24px', color: '#fff', marginBottom: '12px', position: 'relative', zIndex: 1 }}>{title}</h3>
              <p style={{ fontFamily: 'var(--plus-jakarta-sans)', fontSize: '15px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.7', margin: 0, position: 'relative', zIndex: 1 }}>{desc}</p>
            </div>
          ))}
        </div>

        <Link href="/menu" data-aos="fade-up" style={{ marginTop: '56px', display: 'inline-block', padding: '20px 56px', background: '#fff', color: 'var(--primary-color)', borderRadius: '40px', fontFamily: 'var(--plus-jakarta-sans)', fontWeight: 800, fontSize: '18px', textDecoration: 'none' }}>
          Order Now <ArrowRight size={18} style={{ display: "inline", verticalAlign: "middle", marginLeft: 8 }} />
        </Link>
      </section>

      {/* 4. TRENDING */}
      <section className="trending" id="food">
        {/* Trending: Spring Rolls */}
        <section className="trending-sushi">
          <div className="trending__content" data-aos="fade-right">
            <p className="sushi__subtitle">What's Trending</p>
            <h3 className="sushi__title">Filipino Street Food</h3>
            <p className="sushi__description">Enjoy our wide selection of street food favorites — crispy, flavorful, and freshly made every day.</p>
            <ul className="trending__list flex-between">
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Pork Siomai</p></li>
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Beef Siomai</p></li>
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Chicken Siomai</p></li>
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Pork Lumpia</p></li>
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Dynamite Lumpia</p></li>
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Sharksfin</p></li>
            </ul>
          </div>
          <div className="trending__image flex-center">
            <img src="/assets/dynamite-lumpia.jpg" alt="Dynamite Lumpia" data-aos="fade-left" style={{ borderRadius: "20px", objectFit: "cover" }} />
          </div>
        </section>

        <div className="trending__discover" data-aos="zoom-in"><p>Discover</p></div>

        {/* Trending: Drinks */}
        <section className="trending-drink">
          <div className="trending__image flex-center">
            <img src="/assets/666.jpg" alt="Refreshing Drinks" data-aos="fade-right" style={{ borderRadius: "20px", objectFit: "cover" }} />
          </div>
          <div className="trending__content" data-aos="fade-left">
            <p className="sushi__subtitle">What's Trending</p>
            <h3 className="sushi__title">Refreshing Drinks</h3>
            <p className="sushi__description">Cool down with our refreshing lineup of beverages — perfect with any meal from our hub.</p>
            <ul className="trending__list flex-between">
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Sago't Gulaman</p></li>
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Buko Pandan</p></li>
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Melon Juice</p></li>
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Calamansi Juice</p></li>
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Iced Tea</p></li>
              <li><div className="trending__icon flex-center"><CheckCircle2 size={16} color="var(--primary-color)" /></div><p>Softdrinks</p></li>
            </ul>
          </div>
        </section>
      </section>

      {/* 5. ABOUT US */}
      <section className="about-us" id="about-us">
        <div className="about-us__image">
          <div className="about-us__image-sushi3">
            <img src="/assets/store1.jpg" alt="store" data-aos="fade-right" style={{ borderRadius: "12px", objectFit: "cover" }} />
          </div>
          <Link href="/menu" className="about-us__button" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            Order Now <ArrowUpRight size={20} />
          </Link>
          <div className="about-us__image-sushi2">
            <img src="/assets/steamed-siomai.jpg" alt="steamed siomai" data-aos="fade-right" style={{ borderRadius: "12px", objectFit: "cover" }} />
          </div>
        </div>

        <div className="about-us__content" data-aos="fade-left">
          <p className="sushi__subtitle">About Us</p>
          <h3 className="sushi__title">Authentic Filipino food, delivered with love.</h3>
          <p className="sushi__description">
            At Suarez Food Hub, we serve a wide variety of freshly prepared Filipino dishes — from steamed and fried siomai, crispy lumpia, hearty main dishes, to sweet desserts and refreshing drinks. Every order is made with quality ingredients and passion.
          </p>
        </div>
      </section>

      {/* 6. FIND US */}
      <section data-aos="fade-up" className="mobile-padding" style={{ padding: "80px 64px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p className="mobile-text-center" style={{ fontFamily: "var(--plus-jakarta-sans)", color: "var(--primary-color)", fontWeight: 700, fontSize: 14, textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Find Us</p>
          <div className="mobile-col mobile-text-center" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
            <h2 className="mobile-font-huge" style={{ fontFamily: "var(--playfair-display)", fontSize: 48, color: "var(--secondary-color)", margin: 0, lineHeight: 1.2 }}>Visit Us in Person</h2>
            <div className="mobile-text-center" style={{ display: "flex", flexDirection: "column", gap: 6, textAlign: "right" }}>
              <p style={{ margin: 0, fontWeight: 700, color: "var(--secondary-color)", fontFamily: "var(--plus-jakarta-sans)" }}>Suarez Siomai Food Hub</p>
              <p style={{ margin: 0, color: "#64748b", fontSize: 14, fontFamily: "var(--plus-jakarta-sans)" }}>Janiuay, Western Visayas, Philippines</p>
            </div>
          </div>
          <div style={{ borderRadius: 24, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.12)", border: "1px solid rgba(0,0,0,0.06)" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!4v1780205155562!6m8!1m7!1sLdyddZPCgOh3axiDrqs4JQ!2m2!1d10.95008737384947!2d122.5065507710989!3f4.489574006221211!4f0.3963730569948183!5f0.4000000000000002"
              width="100%"
              height="520"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="footer flex-between">
        <h3 className="footer__logo" style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Utensils size={24} /> <span>Suarez</span> Food Hub</h3>
        <ul className="footer__nav">
          <li><Link href="/menu">Menu</Link></li>
          <li><Link href="#food">Food</Link></li>
          <li><Link href="#services">Services</Link></li>
          <li><Link href="#about-us">About us</Link></li>
        </ul>
        <div style={{ color: "#fff", opacity: 0.5, fontSize: 13 }}>
          © 2026 Suarez Food Hub
        </div>
      </footer>
      <style dangerouslySetInnerHTML={{__html: `@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }`}} />

    </>
  );
}
