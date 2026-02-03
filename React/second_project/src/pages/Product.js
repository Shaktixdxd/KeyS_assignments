
import React, { useEffect, useState } from "react";
import { useParams, useHistory } from "react-router-dom";
import { fetchProductById } from "../api";
import Badge from "../components/Badge";
import { useCart } from "../state/CartContext";

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const history = useHistory();
  const { add } = useCart();

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    fetchProductById(id, controller.signal)
      .then((data) => {
        setProduct(data);
        setStatus("ready");
      })
      .catch((e) => {
        if (e.name !== "CanceledError") setStatus("error");
      });
    return () => controller.abort();
  }, [id]);

  function handleAddToCart() {
    if (product) {
      add(product);
      history.push("/cart");
    }
  }

  if (status === "loading") return <div className="page"><p className="muted">Loading…</p></div>;
  if (status === "error") return <div className="page"><p className="error">Could not load product.</p></div>;
  if (!product) return null;

  const { title, price, description, category, image, rating } = product;

  return (
    <div className="page product-page">
      <div className="product-wrap">
        <div className="product-image panel red-outline">
          <h3 className="muted">Product Image</h3>
          <img src={image} alt={title} />
        </div>

        <div className="product-info">
          <h2 className="red-outline product-title">{title}</h2>

          {/* Blue static badges */}
          <div className="badges-row">
            <Badge>Visit the Shoppy Store</Badge>
            <Badge>Amazon's Choice</Badge>
            <Badge>{(rating?.count || 0).toLocaleString()} ratings</Badge>
            <Badge>1k+ bought in last month</Badge>
          </div>

          <div className="product-meta">
            <div className="rating red-outline">
              <strong>rating</strong>: ⭐ {rating?.rate ?? "NA"} ({rating?.count ?? 0})
            </div>

            <div className="deal">
              <span className="deal-pill">Limited time deal</span>
              <div className="price red-outline">
                <span className="currency">₹</span>
                <span className="amount">{(price * 83.5).toLocaleString("en-IN")}</span>
              </div>
              <div className="tax-note">
                <span className="blue-chip">Inclusive of all taxes</span>
              </div>
            </div>

            <button className="btn btn-primary" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>

          <div className="kv red-outline"><strong>Category</strong>: {category}</div>

          <div className="desc red-outline">
            <strong>Description</strong>
            <p>{description}</p>
          </div>

          <div className="services panel">
            {/* Static blue service boxes */}
            <div className="service"><span>🛠️</span> Service option available</div>
            <div className="service"><span>🛡️</span> 1 Year Warranty</div>
            <div className="service"><span>🔁</span> 10 Days Replacement</div>
            <div className="service"><span>🚚</span> Free Delivery</div>
            <div className="service"><span>💳</span> UPI / Card / Netbanking</div>
          </div>
        </div>
      </div>
    </div>
  );
}
