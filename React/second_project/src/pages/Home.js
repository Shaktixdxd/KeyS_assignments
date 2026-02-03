
import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page home-grid">
      <h1 className="page-title center">Welcome to Shoppy Page</h1>

      <div className="home-content">
        <section className="home-desc panel">
          <h2>Description about Shoppy</h2>
          <p>
            Shoppy is your friendly destination for discovering electronics and clothing
            you’ll enjoy using every day. We keep the interface simple, the prices
            transparent, and the experience smooth. Browse categories, explore curated
            collections, and click into any product to learn more. Each product page shows
            essential details like ratings, descriptions, and price—clearly presented so
            you can make the right choice quickly. Our goal is to remove the friction
            between you and what you need, whether it’s a reliable pair of headphones or a
            wardrobe refresh.
          </p>
          <p>
            Under the hood, Shoppy fetches products from a public API and organizes them
            into easy‑to‑scan grids. You’ll see badges for highlights, red‑outlined areas
            where data is live from the API, and a one‑click Add to Cart button that takes
            you straight to your cart. The layout is intentionally minimalist, inspired by
            classic storefronts: a bold header, a left column with categories, and content
            panels that stay readable on mobile. We aim to be intuitive out of the box,
            delightful to navigate, and consistent across pages, so you always know where
            things are. Explore the categories below to get started. Happy shopping!
          </p>
        </section>

        <aside className="home-aside panel">
          <h3>Categories:</h3>
          <ul className="category-list">
            <li><Link to="/category/electronics">Electronics</Link></li>
            <li><Link to="/category/clothing">Clothing</Link></li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
