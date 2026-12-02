import React, { useEffect } from 'react';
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

const CATEGORIES = ['Todos', 'Lanches', 'Pizzas', 'Sobremesas'];

export default function HomeScreen({ navigation }) {
  const {
    selectedCategory,
    setSelectedCategory,
    restaurants,
    apiOnline,
    loadingList,
    error,
    loadRestaurants,
  } = useRestaurants();
  const { totalItems } = useCart();

  useEffect(() => {
    loadRestaurants(selectedCategory);
  }, [selectedCategory, loadRestaurants]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>IFOME</Text>
          <Text style={styles.subtitle}>
            Context API + Async/Await • Dados em memória
          </Text>
        </View>
        <View
          style={[
            styles.badge,
            apiOnline ? styles.badgeOnline : styles.badgeOffline,
          ]}
        >
          <Text style={styles.badgeText}>
            {apiOnline === null ? 'Verificando...' : apiOnline ? 'API Online' : 'API Offline'}
          </Text>
        </View>
      </View>

      <View style={styles.categoriesRow}>
        {CATEGORIES.map((category) => {
          const active = category === selectedCategory;
          return (
            <Pressable
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {totalItems > 0 && (
        <Pressable
          style={styles.cartBanner}
          onPress={() => navigation.navigate('PedidosTab')}
        >
          <Text style={styles.cartBannerText}>
            Você tem {totalItems} {totalItems === 1 ? 'item' : 'itens'} no carrinho • Ver pedidos
          </Text>
        </Pressable>
      )}

      {loadingList ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#EA1D2C" />
          <Text style={styles.muted}>Carregando restaurantes...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable
            style={styles.retryButton}
            onPress={() => loadRestaurants(selectedCategory)}
          >
            <Text style={styles.retryButtonText}>Tentar novamente</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={restaurants}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() =>
                navigation.navigate('RestaurantDetails', {
                  restaurantId: item.id,
                  restaurantName: item.name,
                })
              }
            >
              <View style={styles.cardTop}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.rating}>★ {item.rating.toFixed(1)}</Text>
              </View>
              <Text style={styles.cardCategory}>{item.category}</Text>
              <Text style={styles.cardMeta}>
                {item.deliveryTime} •{' '}
                {item.deliveryFee === 0
                  ? 'Entrega grátis'
                  : `Entrega R$ ${item.deliveryFee.toFixed(2).replace('.', ',')}`}
              </Text>
            </Pressable>
          )}
          ListEmptyComponent={
            <Text style={styles.muted}>Nenhum restaurante encontrado nesta categoria.</Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  brand: {
    fontSize: 24,
    fontWeight: '800',
    color: '#EA1D2C',
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeOnline: {
    backgroundColor: '#E6F4EA',
  },
  badgeOffline: {
    backgroundColor: '#FCE8E6',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#222',
  },
  categoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  chipActive: {
    backgroundColor: '#EA1D2C',
    borderColor: '#EA1D2C',
  },
  chipText: {
    fontSize: 13,
    color: '#333',
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#FFF',
  },
  cartBanner: {
    backgroundColor: '#EA1D2C',
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
  },
  cartBannerText: {
    color: '#FFF',
    fontWeight: '700',
    textAlign: 'center',
  },
  list: {
    gap: 12,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  rating: {
    fontSize: 13,
    fontWeight: '700',
    color: '#E69F00',
  },
  cardCategory: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  cardMeta: {
    fontSize: 13,
    color: '#444',
    marginTop: 6,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
  },
  muted: {
    color: '#666',
    textAlign: 'center',
  },
  errorText: {
    color: '#B3261E',
    textAlign: 'center',
    fontWeight: '600',
  },
  retryButton: {
    backgroundColor: '#EA1D2C',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFF',
    fontWeight: '700',
  },
});
