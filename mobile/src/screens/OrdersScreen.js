import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrdersContext';

export default function OrdersScreen() {
  const { restaurant, items, subtotal, decrementItem, clearCart } = useCart();
  const {
    orders,
    loadingOrders,
    submittingOrder,
    ordersError,
    loadOrders,
    submitOrder,
    advanceOrderStatus,
    removeOrder,
  } = useOrders();

  const [customerName, setCustomerName] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [loadOrders])
  );

  async function handleSubmitOrder() {
    if (!restaurant || items.length === 0) return;

    if (!customerName.trim()) {
      setStatusMessage('Digite seu nome antes de finalizar o pedido.');
      return;
    }

    setStatusMessage('');
    try {
      await submitOrder({
        customerName: customerName.trim(),
        restaurantId: restaurant.id,
        items: items.map((item) => ({
          menuItemId: item.id,
          quantity: item.quantity,
        })),
      });

      clearCart();
      setCustomerName('');
      setStatusMessage('Pedido salvo no array em memória do Node.js!');
    } catch (err) {
      setStatusMessage(err.message || 'Erro ao enviar pedido.');
    }
  }

  async function handleAdvanceStatus(order) {
    try {
      await advanceOrderStatus(order);
    } catch (err) {
      setStatusMessage(err.message || 'Erro ao atualizar status.');
    }
  }

  async function handleRemoveOrder(orderId) {
    try {
      await removeOrder(orderId);
      setStatusMessage(`Pedido #${orderId} removido da memória.`);
    } catch (err) {
      setStatusMessage(err.message || 'Erro ao remover pedido.');
    }
  }

  return (
    <View style={styles.container}>
      {items.length > 0 && restaurant ? (
        <View style={styles.cartBox}>
          <Text style={styles.sectionTitle}>Carrinho • {restaurant.name}</Text>

          {items.map((item) => (
            <View key={item.id} style={styles.cartRow}>
              <Text style={styles.cartItemText}>
                {item.quantity}x {item.name}
              </Text>
              <View style={styles.cartRight}>
                <Text style={styles.cartPrice}>
                  R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                </Text>
                <Pressable
                  style={styles.removeBtn}
                  onPress={() => decrementItem(item.id)}
                >
                  <Text style={styles.removeBtnText}>-</Text>
                </Pressable>
              </View>
            </View>
          ))}

          <Text style={styles.totalText}>
            Subtotal: R$ {subtotal.toFixed(2).replace('.', ',')} (+ taxa R${' '}
            {restaurant.deliveryFee.toFixed(2).replace('.', ',')})
          </Text>

          <TextInput
            value={customerName}
            onChangeText={setCustomerName}
            placeholder="Seu nome para entrega"
            style={styles.input}
          />

          <Pressable
            style={[styles.orderButton, submittingOrder && styles.disabled]}
            disabled={submittingOrder}
            onPress={handleSubmitOrder}
          >
            <Text style={styles.orderButtonText}>
              {submittingOrder ? 'Enviando...' : 'Finalizar Pedido'}
            </Text>
          </Pressable>
        </View>
      ) : null}

      {statusMessage || ordersError ? (
        <Text style={styles.message}>{statusMessage || ordersError}</Text>
      ) : null}

      <View style={styles.ordersHeaderRow}>
        <Text style={styles.sectionTitle}>Pedidos realizados (em memória)</Text>
        <Pressable onPress={loadOrders}>
          <Text style={styles.refreshLink}>Atualizar</Text>
        </Pressable>
      </View>

      {loadingOrders ? (
        <ActivityIndicator size="large" color="#EA1D2C" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderTitle}>
                  Pedido #{item.id} • {item.restaurantName}
                </Text>
                <Text style={styles.orderStatus}>{item.status}</Text>
              </View>
              <Text style={styles.orderCustomer}>Cliente: {item.customerName}</Text>
              <Text style={styles.orderItems}>
                {item.items.map((entry) => `${entry.quantity}x ${entry.name}`).join(', ')}
              </Text>
              <Text style={styles.orderTotal}>
                Total: R$ {item.total.toFixed(2).replace('.', ',')}
              </Text>

              <View style={styles.actionsRow}>
                {item.status !== 'entregue' && (
                  <Pressable
                    style={styles.actionBtn}
                    onPress={() => handleAdvanceStatus(item)}
                  >
                    <Text style={styles.actionBtnText}>Avançar status</Text>
                  </Pressable>
                )}
                <Pressable
                  style={[styles.actionBtn, styles.deleteBtn]}
                  onPress={() => handleRemoveOrder(item.id)}
                >
                  <Text style={styles.deleteBtnText}>Cancelar</Text>
                </Pressable>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Nenhum pedido enviado ainda. Escolha um restaurante na aba Restaurantes.
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
    padding: 16,
  },
  cartBox: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ECECEC',
    marginBottom: 14,
    gap: 8,
  },
  ordersHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  refreshLink: {
    color: '#EA1D2C',
    fontWeight: '700',
    fontSize: 13,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#222',
  },
  cartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartItemText: {
    fontSize: 14,
    color: '#222',
  },
  cartRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cartPrice: {
    fontSize: 14,
    fontWeight: '600',
  },
  removeBtn: {
    backgroundColor: '#EEE',
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeBtnText: {
    fontWeight: '800',
    color: '#333',
  },
  totalText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222',
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: '#FAFAFA',
  },
  orderButton: {
    backgroundColor: '#EA1D2C',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
  orderButtonText: {
    color: '#FFF',
    fontWeight: '700',
  },
  message: {
    backgroundColor: '#EEF4FF',
    color: '#1D4ED8',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    fontWeight: '600',
  },
  list: {
    gap: 10,
    paddingBottom: 24,
  },
  orderCard: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ECECEC',
    gap: 4,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderTitle: {
    fontWeight: '700',
    color: '#222',
  },
  orderStatus: {
    fontSize: 12,
    fontWeight: '700',
    color: '#EA1D2C',
    textTransform: 'uppercase',
  },
  orderCustomer: {
    fontSize: 13,
    color: '#444',
  },
  orderItems: {
    fontSize: 13,
    color: '#666',
  },
  orderTotal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222',
    marginTop: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  actionBtn: {
    backgroundColor: '#EEF4FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  actionBtnText: {
    color: '#1D4ED8',
    fontWeight: '700',
    fontSize: 12,
  },
  deleteBtn: {
    backgroundColor: '#FCE8E6',
  },
  deleteBtnText: {
    color: '#B3261E',
    fontWeight: '700',
    fontSize: 12,
  },
  empty: {
    color: '#666',
    marginTop: 12,
  },
});
