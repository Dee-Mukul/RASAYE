import React from "react";
import { useMemo, useState, useEffect } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products as fallbackProducts } from "../data";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export default function Products() {
  const [category, setCategory] = useState("All"),
    [sort, setSort] = useState("featured"),
    [search, setSearch] = useState(""),
    [catalog, setCatalog] = useState(fallbackProducts);
  useEffect(() => {
    fetch(`${API}/products`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data) && data.length)
          setCatalog(data.map((p) => ({ ...p, id: p._id || p.id })));
      })
      .catch(() => {});
  }, []);
  const shown = useMemo(() => {
    let list = catalog.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.name.toLowerCase().includes(search.toLowerCase()),
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [catalog, category, sort, search]);
  return (
    <main className="page-shell">
      <section className="page-hero">
        <span className="eyebrow">THE RASAYE COLLECTION</span>
        <h1>
          Find the scent
          <br />
          <em>that feels like you.</em>
        </h1>
        <p>Every bottle holds a story. Find the one that's yours.</p>
      </section>
      <section className="products-section section-pad">
        <div className="catalog-toolbar">
          <div className="filter-tabs">
            {["All", "For Him", "For Her", "Unisex", "Attar"].map((c) => (
              <button
                key={c}
                className={category === c ? "active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="catalog-controls">
            <label className="search-box">
              <Search size={16} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Find a fragrance"
              />
            </label>
            <label className="sort-box">
              <SlidersHorizontal size={15} />
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
          </div>
        </div>
        <p className="result-count">{shown.length} fragrances to discover</p>
        {shown.length ? (
          <div className="product-grid">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            No fragrances found. Try another search.
          </div>
        )}
      </section>
    </main>
  );
}
