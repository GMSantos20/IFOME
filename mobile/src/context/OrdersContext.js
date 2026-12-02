import React, { createContext, useCallback, useContext, useState } from 'react';
import {
  createOrder,
  deleteOrder,
  getOrders,
  updateOrderStatus,
} from '../services/api';

const OrdersContext = createContext(null);

export const ORDER_STATUS_FLOW = [
  'recebido',
  'preparando',
  'saiu_para_entrega',
  'entregue',
];

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [ordersError, setOrdersError] = useState('');

  const loadOrders = useCallback(async () => {
    setLoadingOrders(true);
    setOrdersError('');
    try {
      const data = await getOrders();
      setOrders(data);
      return data;
    } catch (err) {
      setOrdersError(err.message || 'Erro ao buscar pedidos na API.');
      return [];
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  const submitOrder = useCallback(async (payload) => {
    setSubmittingOrder(true);
    setOrdersError('');
    try {
      const created = await createOrder(payload);
      setOrders((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      setOrdersError(err.message || 'Erro ao enviar pedido.');
      throw err;
    } finally {
      setSubmittingOrder(false);
    }
  }, []);

  const advanceOrderStatus = useCallback(async (order) => {
    const currentIndex = ORDER_STATUS_FLOW.indexOf(order.status);
    const nextStatus = ORDER_STATUS_FLOW[currentIndex + 1];
    if (!nextStatus) return order;

    setOrdersError('');
    try {
      const updated = await updateOrderStatus(order.id, nextStatus);
      setOrders((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      return updated;
    } catch (err) {
      setOrdersError(err.message || 'Erro ao atualizar status do pedido.');
      throw err;
    }
  }, []);

  const removeOrder = useCallback(async (orderId) => {
    setOrdersError('');
    try {
      await deleteOrder(orderId);
      setOrders((prev) => prev.filter((item) => item.id !== orderId));
    } catch (err) {
      setOrdersError(err.message || 'Erro ao remover pedido.');
      throw err;
    }
  }, []);

  return (
    <OrdersContext.Provider
      value={{
        orders,
        loadingOrders,
        submittingOrder,
        ordersError,
        loadOrders,
        submitOrder,
        advanceOrderStatus,
        removeOrder,
      }}
    >
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) {
    throw new Error('useOrders precisa ser usado dentro de OrdersProvider');
  }
  return ctx;
}
