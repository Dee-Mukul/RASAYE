import React from "react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
export default function Header() {
  const [visible, setVisible] = useState(true),
    [mobile, setMobile] = useState(false);
  const { count } = useCart();
  const location = useLocation();
  useEffect(() => {
    setMobile(false);
  }, [location]);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 90) setVisible(true);
      else if (y > last + 5) setVisible(false);
      else if (y < last - 5) setVisible(true);
      last = y;
    };
    const onMove = (e) => {
      if (e.clientY < 90) setVisible(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);
  return (
    <>
      {/* <div className="promo">
        <div className="ticker">
          <span>
            ✦ A LITTLE LUXURY, A LASTING MEMORY &nbsp; · &nbsp; ENJOY 15% OFF
            YOUR FIRST ORDER WITH WELCOME15 &nbsp; · &nbsp; COMPLIMENTARY
            SHIPPING ON ORDERS ABOVE ₹999 &nbsp; · &nbsp;
          </span>
          <span>
            ✦ A LITTLE LUXURY, A LASTING MEMORY &nbsp; · &nbsp; ENJOY 15% OFF
            YOUR FIRST ORDER WITH WELCOME15 &nbsp; · &nbsp; COMPLIMENTARY
            SHIPPING ON ORDERS ABOVE ₹999 &nbsp; · &nbsp;
          </span>
        </div>
      </div> */}
      <header className={`site-header ${visible ? "is-visible" : "is-hidden"}`}>
        <div className="header-inner">
          <button
            className="icon-btn mobile-toggle"
            onClick={() => setMobile(!mobile)}
            aria-label="Toggle menu"
          >
            {mobile ? <X /> : <Menu />}
          </button>
          <nav className={`nav-links ${mobile ? "open" : ""}`}>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
          <Link to="/" className="brand-lockup">
            <img src="/images/rasaye-logo.png" alt="RASAYE logo" />
            <span>RASAYE</span>
          </Link>
          <Link
            to="/cart"
            className="cart-link"
            aria-label={`Shopping bag, ${count} items`}
          >
            <ShoppingBag size={19} />
            <span>Bag</span>
            <b>{count}</b>
          </Link>
        </div>
      </header>
    </>
  );
}
