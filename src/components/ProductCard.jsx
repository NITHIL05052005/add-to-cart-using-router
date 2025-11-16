import React from "react";
import "./ProductCard.css";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} className="product-img" alt={product.title} />
      
      <h3>{product.title}</h3>
      <p>₹ {product.price}</p>

      <button className="add-btn" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}
