import React from 'react';
import { RestaurantsProvider } from './RestaurantsContext';
import { CartProvider } from './CartContext';
import { OrdersProvider } from './OrdersContext';

export function AppProviders({ children }) {
  return (
    <RestaurantsProvider>
      <CartProvider>
        <OrdersProvider>{children}</OrdersProvider>
      </CartProvider>
    </RestaurantsProvider>
  );
}
