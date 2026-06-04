import React from 'react';
import { SafeAreaView, StyleSheet, Platform } from 'react-native';
import { Provider } from 'react-redux';
import AppNavigator from './src/navigation/AppNavigator';
import WebHomeScreen from './src/screens/web/WebHomeScreen';
import { store } from './src/store';
import './src/i18n/i18n';

export default function App() {
  return (
    <Provider store={store}>
      <AppContentWrapper />
    </Provider>
  );
}

function AppContentWrapper() {
  const useSelector = require('react-redux').useSelector;
  const token = useSelector((state: any) => state.auth?.token);
  const isWeb = Platform.OS === 'web';

  // On web, show WebHomeScreen first for unauthenticated users
  if (isWeb && !token) {
    return <WebHomeScreen />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppNavigator />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
});
