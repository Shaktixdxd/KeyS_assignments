
import React from "react";
import { Link } from "react-router-dom";

/** product: { id, title, image } */
export default function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="card card--link"
      aria-label={`View details for ${product.title}`}
    >
      {/* 1) IMAGE BOX */}
      <div className="card__imgwrap">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="card__img"
        />
      </div>

      {/* 2) TITLE BOX */}
      <div className="card__title" title={product.title}>
        {product.title}
      </div>
    </Link>
  );
}
