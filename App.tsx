import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Providers } from './src/app/Providers';
import { RootNavigator } from './src/app/navigation/RootNavigator';

export default function App() {
  return (
    <Providers>
      <StatusBar style="light" />
      <RootNavigator />
    </Providers>
  );
}
