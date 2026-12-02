import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRestaurants } from '../context/RestaurantsContext';
import { useCart } from '../context/CartContext';

export default function RestaurantScreen({ route, navigation }) {
  const { restaurantId } = route.params;
  const {
    selectedRestaurant,
    loadingDetails,
    error,
    loadRestaurantDetails,
  } = useRestaurants();
  const { addItem, totalItems } = useCart();
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    loadRestaurantDetails(restaurantId);
  }, [restaurantId, loadRestaurantDetails]);

  function handleAdd(item) {
    if (!selectedRestaurant) return;
    addItem(selectedRestaurant, item);
    setFeedback(`${item.name} adicionado ao carrinho!`);
  }

  if (loadingDetails) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#EA1D2C" />
      </View>
    );
  }

  if (error || !selectedRestaurant || selectedRestaurant.id !== restaurantId) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error || 'Restaurante não encontrado.'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.summary}>
        <Text style={styles.title}>{selectedRestaurant.name}</Text>
        <Text style={styles.meta}>
          {selectedRestaurant.category} • {selectedRestaurant.deliveryTime} •{' '}
          {selectedRestaurant.deliveryFee === 0
            ? 'Entrega grátis'
            : `Entrega R$ ${selectedRestaurant.deliveryFee.toFixed(2).replace('.', ',')}`}
        </Text>
      </View>

      {feedback ? <Text style={styles.feedback}>{feedback}</Text> : null}

      <FlatList
        data={selectedRestaurant.menu || []}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDescription}>{item.description}</Text>
              <Text style={styles.itemPrice}>
                R$ {item.price.toFixed(2).replace('.', ',')}
              </Text>
            </View>
            <Pressable style={styles.addButton} onPress={() => handleAdd(item)}>
              <Text style={styles.addButtonText}>+ Adicionar</Text>
            </Pressable>
          </View>
        )}
      />

      {totalItems > 0 && (
        <Pressable
          style={styles.checkoutButton}
          onPress={() => navigation.navigate('PedidosTab')}
        >
          <Text style={styles.checkoutButtonText}>
            Ir para Pedidos ({totalItems} {totalItems === 1 ? 'item' : 'itens'})
          </Text>
        </Pressable>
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
  summary: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ECECEC',
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#222',
  },
  meta: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  feedback: {
    backgroundColor: '#E6F4EA',
    color: '#1E6B3A',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  list: {
    gap: 10,
    paddingBottom: 20,
  },
  itemCard: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ECECEC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222',
  },
  itemDescription: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222',
    marginTop: 6,
  },
  addButton: {
    backgroundColor: '#EA1D2C',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 13,
  },
  checkoutButton: {
    backgroundColor: '#222',
    padding: 14,
    borderRadius: 10,
    marginTop: 8,
  },
  checkoutButtonText: {
    color: '#FFF',
    fontWeight: '700',
    textAlign: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#B3261E',
    fontWeight: '600',
  },
});
