import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { IfomeProvider } from './src/context/IfomeContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <IfomeProvider>
        <AppNavigator />
        <StatusBar style="light" />
      </IfomeProvider>
    </SafeAreaProvider>
  );
}
