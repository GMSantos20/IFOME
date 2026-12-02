import React, { createContext, useCallback, useContext, useState } from 'react';
import { getHealth, getRestaurantById, getRestaurants } from '../services/api';

const RestaurantsContext = createContext(null);

export function RestaurantsProvider({ children }) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [apiOnline, setApiOnline] = useState(null);
  const [loadingList, setLoadingList] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [error, setError] = useState('');

  const loadRestaurants = useCallback(async (category = selectedCategory) => {
    setLoadingList(true);
    setError('');
    try {
      const [health, list] = await Promise.all([
        getHealth(),
        getRestaurants(category),
      ]);
      setApiOnline(health.status === 'ok');
      setRestaurants(list);
      return list;
    } catch (err) {
      setApiOnline(false);
      setError(
        'Não foi possível conectar na API Node.js (porta 3000). Verifique se o backend está rodando.'
      );
      return [];
    } finally {
      setLoadingList(false);
    }
  }, [selectedCategory]);

  const loadRestaurantDetails = useCallback(async (restaurantId) => {
    setLoadingDetails(true);
    setError('');
    try {
      const data = await getRestaurantById(restaurantId);
      setSelectedRestaurant(data);
      return data;
    } catch (err) {
      setSelectedRestaurant(null);
      setError(err.message || 'Erro ao carregar cardápio.');
      return null;
    } finally {
      setLoadingDetails(false);
    }
  }, []);

  return (
    <RestaurantsContext.Provider
      value={{
        selectedCategory,
        setSelectedCategory,
        restaurants,
        selectedRestaurant,
        apiOnline,
        loadingList,
        loadingDetails,
        error,
        loadRestaurants,
        loadRestaurantDetails,
      }}
    >
      {children}
    </RestaurantsContext.Provider>
  );
}

export function useRestaurants() {
  const ctx = useContext(RestaurantsContext);
  if (!ctx) {
    throw new Error('useRestaurants precisa ser usado dentro de RestaurantsProvider');
  }
  return ctx;
}
