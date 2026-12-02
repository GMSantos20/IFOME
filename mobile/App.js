import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProviders } from './src/context/AppProviders';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProviders>
        <AppNavigator />
        <StatusBar style="light" />
      </AppProviders>
    </SafeAreaProvider>
  );
}
