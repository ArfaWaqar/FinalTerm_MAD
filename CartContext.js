import React, { createContext, useState } from 'react';

export const CartContext = createContext();

const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  // ==============================
  // ADD TO CART
  // ==============================
  const addToCart = (product) => {

    const itemExists = cart.find(item => item.id === product.id);

    if (itemExists) {

      const updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );

      setCart(updatedCart);

    } else {

      const newItem = {
        id: product.id,
        name: product.name,
        price: Number(product.price), // FIX: ensure number
        image: product.image,
        qty: 1
      };

      setCart([...cart, newItem]);
    }
  };

  // ==============================
  // INCREASE QUANTITY
  // ==============================
  const increaseQty = (id) => {

    const updatedCart = cart.map(item =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    );

    setCart(updatedCart);
  };

  // ==============================
  // DECREASE QUANTITY
  // ==============================
  const decreaseQty = (id) => {

    const updatedCart = cart.map(item =>
      item.id === id
        ? {
            ...item,
            qty: item.qty > 1 ? item.qty - 1 : 1
          }
        : item
    );

    setCart(updatedCart);
  };

  // ==============================
  // REMOVE ITEM
  // ==============================
  const removeItem = (id) => {

    const filtered = cart.filter(item => item.id !== id);
    setCart(filtered);
  };

  // ==============================
  // CLEAR CART
  // ==============================
  const clearCart = () => {
    setCart([]);
  };

  // ==============================
  // TOTAL PRICE
  // ==============================
  const getTotal = () => {

    return cart.reduce((total, item) => {
      return total + item.price * item.qty;
    }, 0);
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      increaseQty,
      decreaseQty,
      removeItem,
      clearCart,
      getTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;