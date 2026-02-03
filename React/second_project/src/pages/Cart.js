
import React from "react";
import { useCart } from "../state/CartContext";
import { useHistory } from "react-router-dom"; // ⬅️ add this

export default function Cart() {
  const { items, total, remove, inc, dec, clear } = useCart();
  const history = useHistory(); // ⬅️ for navigation

  // Navigate when user picks a category from the select
  const handleSelectCategory = (e) => {
    const value = e.target.value; // "electronics" | "clothing" | ""
    if (!value) return;
    history.push(`/category/${value}`);
  };

  return (
    <div className="page">
      <h1 className="page-title">Your Cart</h1>

      {/* ⬇️ Minimal select button (dropdown) */}
      <div style={{ marginBottom: "0.75rem" }}>
        <label htmlFor="catSelect" className="sr-only">Choose category</label>
        <select
          id="catSelect"
          defaultValue=""
          onChange={handleSelectCategory}
          style={{
            padding: "0.5rem 0.6rem",
            border: "1px solid #cfd5de",
            borderRadius: 8,
            background: "#fff",
            fontWeight: 600,
          }}
        >
          <option value="" disabled>
            ← Select a category
          </option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
        </select>
      </div>

      {items.length === 0 ? (
        <p className="muted">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((it) => (
              <li key={it.id} className="cart-item panel">
                <img src={it.image} alt={it.title} />
                <div className="cart-info">
                  <h3>{it.title}</h3>
                  <div className="cart-controls">
                    <button onClick={() => dec(it.id)}>-</button>
                    <span className="qty">{it.qty}</span>
                    <button onClick={() => inc(it.id)}>+</button>
                  </div>
                  <div className="cart-price">
                    ₹ {(it.price * 83.5 * it.qty).toLocaleString("en-IN")}
                  </div>
                </div>
                <button className="link danger" onClick={() => remove(it.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-summary panel">
            <div>Total items: <strong>{total.qty}</strong></div>
            <div>Subtotal: <strong>₹ {(total.amount * 83.5).toLocaleString("en-IN")}</strong></div>
            <div className="summary-actions">
              <button className="btn" onClick={clear}>Clear Cart</button>
              <button className="btn btn-primary">Proceed to Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
