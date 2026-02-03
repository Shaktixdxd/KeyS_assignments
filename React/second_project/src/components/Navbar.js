
import React from "react";
import { NavLink, Link } from "react-router-dom";
import { useCart } from "../state/CartContext";

export default function Navbar() {
  const { total } = useCart();

  return (
    <header className="navbar">
      <div className="navbar__brand">
        <Link to="/" className="brand-link">Shoppy</Link>
      </div>

      <nav className="navbar__links">
        <NavLink exact to="/">Home</NavLink>
        <NavLink exact to="/about">About Us</NavLink>
        <NavLink exact to="/category/electronics">Electronics</NavLink>
        <NavLink exact to="/category/clothing">Clothing</NavLink>
        <NavLink exact to="/contact">Contact</NavLink>
      </nav>

      <div className="navbar__cart">
        <Link to="/cart" className="cart-pill">
          🛒 Cart <span className="cart-badge">{total.qty}</span>
        </Link>
      </div>
    </header>
  );
}
