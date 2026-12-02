import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import RestaurantScreen from '../screens/RestaurantScreen';
import OrdersScreen from '../screens/OrdersScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function RestaurantsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#EA1D2C' },
        headerTintColor: '#FFF',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Restaurantes' }}
      />
      <Stack.Screen
        name="RestaurantDetails"
        component={RestaurantScreen}
        options={({ route }) => ({
          title: route.params?.restaurantName || 'Cardápio',
        })}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#EA1D2C',
          tabBarInactiveTintColor: '#777',
          tabBarIcon: ({ color, size }) => {
            const iconName =
              route.name === 'RestaurantesTab' ? 'restaurant-outline' : 'receipt-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="RestaurantesTab"
          component={RestaurantsStack}
          options={{ title: 'Restaurantes' }}
        />
        <Tab.Screen
          name="PedidosTab"
          component={OrdersScreen}
          options={{
            title: 'Pedidos',
            headerShown: true,
            headerStyle: { backgroundColor: '#EA1D2C' },
            headerTintColor: '#FFF',
            headerTitleStyle: { fontWeight: '700' },
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
