import { Platform } from 'react-native';

// No navegador usamos localhost. Se testar no celular com Expo Go depois,
// troque "localhost" pelo IP local do seu PC (ex: http://192.168.0.10:3000).
const DEFAULT_HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
export const API_BASE_URL = `http://${DEFAULT_HOST}:3000`;

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `Erro HTTP ${response.status}`);
  }

  return data;
}

export async function getHealth() {
  return request('/health');
}

export async function getRestaurants(category) {
  const query =
    category && category !== 'Todos'
      ? `?category=${encodeURIComponent(category)}`
      : '';
  return request(`/restaurants${query}`);
}

export async function getRestaurantById(id) {
  return request(`/restaurants/${id}`);
}

export async function getOrders() {
  return request('/orders');
}

export async function createOrder(payload) {
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateOrderStatus(id, status) {
  return request(`/orders/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export async function deleteOrder(id) {
  return request(`/orders/${id}`, {
    method: 'DELETE',
  });
}
