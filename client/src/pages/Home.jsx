import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products as fallbackProducts } from "../data";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export default function Home() {
  const [catalog, setCatalog] = useState(fallbackProducts);
  useEffect(() => {
    fetch(`${API}/products?featured=true`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data) && data.length)
          setCatalog(data.map((p) => ({ ...p, id: p._id || p.id })));
      })
      .catch(() => {});
  }, []);
  return (
    <main>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow light">
            <Sparkles size={13} /> THE SIGNATURE COLLECTION
          </span>
          <h1>
            Some moments
            <br />
            stay <em>with you.</em>
          </h1>
          <p>
            Discover fragrances that turn fleeting moments
            <br className="desktop-only" /> into beautiful, lasting memories.
          </p>
          <Link to="/products" className="button button-light">
            Discover your scent <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="hero-bottom">
          <span>01 / 03 — THE ART OF FRAGRANCE</span>
          <span>
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </span>
        </div>
      </section>
      <section className="intro-section section-pad">
        <div className="intro-mark">R.</div>
        <div>
          <span className="eyebrow">A SCENT, A STORY, A SENSE OF YOU</span>
          <h2>
            Fragrance is the
            <br />
            <em>language of memory.</em>
          </h2>
          <p>
            At RASAYE, we bring together the soul of traditional perfumery and
            the spirit of modern expression. Each fragrance is an invitation to
            feel, remember and become.
          </p>
          <Link className="text-link" to="/about">
            Discover our story <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="collection-section section-pad">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CURATED WITH CHARACTER</span>
            <h2>
              Find your <em>signature.</em>
            </h2>
          </div>
          <Link className="text-link" to="/products">
            View all fragrances <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="product-grid home-grid">
          {catalog.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      <section className="quote-band">
        <span className="eyebrow light">THE RASAYE PHILOSOPHY</span>
        <h2>
          “Not just a fragrance,
          <br />
          <em>it's a feeling.</em>”
        </h2>
        <span className="quote-rule" />
        <p>
          Crafted to connect with emotions.
          <br />
          Created to stay in your story.
        </p>
      </section>
      <section className="craft-section section-pad">
        <div className="craft-photo">
          <img
            src="https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=1200&q=85"
            alt="Perfume and botanical ingredients"
          />
        </div>
        <div className="craft-copy">
          <span className="eyebrow">ROOTED IN HERITAGE. MADE FOR NOW.</span>
          <h2>
            The beauty of
            <br />
            <em>two worlds.</em>
          </h2>
          <p>
            Inspired by the timeless rituals of traditional perfumery and shaped
            by contemporary creativity, RASAYE celebrates the many ways a scent
            can express who you are.
          </p>
          <Link to="/about" className="button button-dark">
            The RASAYE story <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="newsletter section-pad">
        <span className="eyebrow">A NOTE FROM RASAYE</span>
        <h2>
          Make room for <em>beautiful things.</em>
        </h2>
        <p>
          Follow our journey and be the first to discover new stories in scent.
        </p>
        <a className="text-link" href="mailto:hello@rasaye.com">
          Say hello to RASAYE <ArrowUpRight size={16} />
        </a>
      </section>
    </main>
  );
}
