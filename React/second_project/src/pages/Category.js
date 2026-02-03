
import React from "react";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchAllProducts } from "../api";
import ProductCard from "../components/ProductCard";

export default function Category() {
  const { slug } = useParams(); // "electronics" | "clothing"
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    fetchAllProducts(controller.signal)
      .then((data) => {
        setProducts(data);
        setStatus("ready");
      })
      .catch((e) => {
        if (e.name !== "CanceledError") setStatus("error");
      });
    return () => controller.abort();
  }, [slug]);

  const filtered = useMemo(() => {
    if (slug === "electronics") {
      return products.filter((p) => p.category === "electronics");
    }
    if (slug === "clothing") {
      return products.filter((p) =>
        ["men's clothing", "women's clothing"].includes(p.category)
      );
    }
    return [];
  }, [products, slug]);

  const title = slug === "electronics" ? "Electronics" : slug === "clothing" ? "Clothing" : slug;

  return (
    <div className="page">
      <h1 className="page-title red-outline">Welcome to {title} Page</h1>

      {status === "loading" && <p className="muted">Loading products…</p>}
      {status === "error" && <p className="error">Failed to load products. Please try again.</p>}
      {status === "ready" && (
        <div className="grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
          {filtered.length === 0 && <p className="muted">No products found in this category.</p>}
        </div>
      )}
    </div>
  );
}
