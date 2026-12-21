
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { formatPrice } from "../data";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { add } = useCart();

  // Support both multiple images and the existing single image property
  const images =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const [activeImage, setActiveImage] = useState(0);

  const previousImage = (e) => {
    e.preventDefault();
    e.stopPropagation();

    setActiveImage((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();

    setActiveImage((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        <img
          src={images[activeImage]}
          alt={`${product.name} - Image ${activeImage + 1}`}
          loading="lazy"
        />

        <span className="product-badge">{product.badge}</span>

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="carousel-arrow carousel-prev"
              onClick={previousImage}
              aria-label="Previous image"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              className="carousel-arrow carousel-next"
              onClick={nextImage}
              aria-label="Next image"
            >
              <ChevronRight size={18} />
            </button>

            <div className="carousel-dots">
              {images.map((image, index) => (
                <span
                  key={index}
                  className={`carousel-dot ${
                    activeImage === index ? "active" : ""
                  }`}
                />
              ))}
            </div>
          </>
        )}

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
