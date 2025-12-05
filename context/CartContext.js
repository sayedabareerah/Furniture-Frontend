// context/CartContext.jsx
"use client";
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product, { size = null }) => {
    const exists = cartItems.find(
      (it) => it.product._id === product._id && it.size === size
    );
    if (exists) return; // one qty only
    setCartItems((p) => [...p, { product, size, quantity: 1 }]);
  };

  const removeFromCart = (productId, size = null) => {
    setCartItems((p) => p.filter((it) => !(it.product._id === productId && it.size === size)));
  };

  const clearCart = () => setCartItems([]);

  const totalForStore = (store = "DAD") =>
    cartItems.reduce((s, it) => s + (Number(it.product.price) || 0) * it.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, totalForStore }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
