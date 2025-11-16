import React from "react";
import ProductCard from "./ProductCard";
import "./ProductList.css";

export default function ProductList({ products, addToCart, cartItems, removeFromCart }) {
  return (
    <div className="product-section">
      <div className="product-container">
        {products.map((product) => {
          const isInCart = cartItems.some((item) => item.id === product.id);

          return (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              isInCart={isInCart}
            />
          );
        })}
      </div>
    </div>
  );
}
