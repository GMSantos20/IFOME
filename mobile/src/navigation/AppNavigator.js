import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CatalogoRestaurantesScreen from '../screens/CatalogoRestaurantesScreen';
import CadastrarRestauranteScreen from '../screens/CadastrarRestauranteScreen';
import EditarRestauranteScreen from '../screens/EditarRestauranteScreen';
import DetalhesRestauranteScreen from '../screens/DetalhesRestauranteScreen';
import CadastrarPratoScreen from '../screens/CadastrarPratoScreen';
import EditarPratoScreen from '../screens/EditarPratoScreen';
import DetalhesPratoScreen from '../screens/DetalhesPratoScreen';
import AvaliarScreen from '../screens/AvaliarScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="CatalogoRestaurantes"
        screenOptions={{
          headerStyle: { backgroundColor: '#c93818' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="CatalogoRestaurantes"
          component={CatalogoRestaurantesScreen}
          options={{ title: 'Catálogo de Restaurantes' }}
        />
        <Stack.Screen
          name="CadastrarRestaurante"
          component={CadastrarRestauranteScreen}
          options={{ title: 'Cadastrar Restaurante' }}
        />
        <Stack.Screen
          name="EditarRestaurante"
          component={EditarRestauranteScreen}
          options={{ title: 'Editar Restaurante' }}
        />
        <Stack.Screen
          name="DetalhesRestaurante"
          component={DetalhesRestauranteScreen}
          options={{ title: 'Detalhes e Cardápio' }}
        />
        <Stack.Screen
          name="CadastrarPrato"
          component={CadastrarPratoScreen}
          options={{ title: 'Cadastrar Prato' }}
        />
        <Stack.Screen
          name="EditarPrato"
          component={EditarPratoScreen}
          options={{ title: 'Editar Prato' }}
        />
        <Stack.Screen
          name="DetalhesPrato"
          component={DetalhesPratoScreen}
          options={{ title: 'Detalhes do Prato' }}
        />
        <Stack.Screen
          name="Avaliar"
          component={AvaliarScreen}
          options={{ title: 'Avaliações' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
