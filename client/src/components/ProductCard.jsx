import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { formatPrice } from "../data";
import { useCart } from "../context/CartContext";
export default function ProductCard({ product }) {
  const { add } = useCart();
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-badge">{product.badge}</span>
        <span className="quick-view">
          <ArrowUpRight size={17} />
        </span>
      </Link>
      <div className="product-info">
        <div>
          <span className="eyebrow">
            {product.category} · {product.size}
          </span>
          <Link to={`/products/${product.id}`}>
            <h3>{product.name}</h3>
          </Link>
        </div>
        <div className="product-price">
          <strong>{formatPrice(product.price)}</strong>
          <del>{formatPrice(product.compareAt)}</del>
        </div>
      </div>
      <button className="add-button" onClick={() => add(product)}>
        <ShoppingBag size={15} /> Add to bag
      </button>
    </article>
  );
}
