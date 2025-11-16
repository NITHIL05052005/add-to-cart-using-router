import React from "react";
import "./CartModal.css";

export default function CartModal({
  cartItems,
  removeFromCart,
  increaseQty,
  decreaseQty,
  onClose,
}) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = total * 0.1;
  const finalAmount = total - discount;

  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        <h2>Your Cart 🛒</h2>
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>

        {cartItems.length === 0 ? (
          <p className="empty-msg">No items in the cart.</p>
        ) : (
          cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} className="cart-img" />

              <div className="cart-info">
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>

                <div className="qty-box">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>

                <p>Item Total: ₹{item.price * item.quantity}</p>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))
        )}

        {cartItems.length > 0 && (
          <div className="price-summary">
            <h3>Total Price: ₹{total}</h3>
            <h3>Discount (10%): -₹{discount}</h3>
            <h2>Final Amount: ₹{finalAmount}</h2>
          </div>
        )}
      </div>
    </div>
  );
}
