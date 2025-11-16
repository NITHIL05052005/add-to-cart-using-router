import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartModal from "./components/CartModal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [products, setProducts] = useState([]);

  // ✅ Fetch FakeStore API
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // 🔥 Add To Cart (with quantity)
  const addToCart = (product) => {
    const exists = cartItems.find((item) => item.id === product.id);

    if (exists) {
      toast.error("Item already added to the cart!");
      return;
    }

    setCartItems([...cartItems, { ...product, quantity: 1 }]);
    toast.success("Added to cart!");
  };

  // ❌ Remove item
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
    toast.info("Removed from cart");
  };

  // ➕ Increase Quantity
  const increaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // ➖ Decrease Quantity
  const decreaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  return (
    <div>
      {/* Navbar */}
      <Navbar 
        cartCount={cartItems.length}
        onCartClick={() => setShowCart(true)}
      />

      {/* Cart Modal */}
      {showCart && (
        <CartModal 
          cartItems={cartItems}
          removeFromCart={removeFromCart}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          onClose={() => setShowCart(false)}
        />
      )}

      {/* Product List */}
      <ProductList 
        products={products} 
        addToCart={addToCart}
        cartItems={cartItems}
      />

      {/* Toast Notifications */}
      <ToastContainer position="top-center" />
    </div>
  );
}
