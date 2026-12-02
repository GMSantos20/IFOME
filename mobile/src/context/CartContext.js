import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [restaurant, setRestaurant] = useState(null);
  const [items, setItems] = useState([]);

  function addItem(targetRestaurant, menuItem) {
    // Mantém o carrinho vinculado a um restaurante por vez, como no iFood.
    const isDifferentRestaurant = restaurant && restaurant.id !== targetRestaurant.id;

    if (isDifferentRestaurant) {
      setRestaurant(targetRestaurant);
      setItems([{ ...menuItem, quantity: 1 }]);
      return;
    }

    if (!restaurant) {
      setRestaurant(targetRestaurant);
    }

    setItems((prev) => {
      const existing = prev.find((entry) => entry.id === menuItem.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === menuItem.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { ...menuItem, quantity: 1 }];
    });
  }

  function decrementItem(menuItemId) {
    setItems((prev) => {
      const updated = prev
        .map((entry) =>
          entry.id === menuItemId
            ? { ...entry, quantity: entry.quantity - 1 }
            : entry
        )
        .filter((entry) => entry.quantity > 0);

      if (updated.length === 0) {
        setRestaurant(null);
      }
      return updated;
    });
  }

  function clearCart() {
    setRestaurant(null);
    setItems([]);
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        restaurant,
        items,
        totalItems,
        subtotal,
        addItem,
        decrementItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart precisa ser usado dentro de CartProvider');
  }
  return ctx;
}
