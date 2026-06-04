import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function OfflineScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hors ligne</Text>
      <Text style={styles.text}>Le contenu est disponible même sans connexion.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#475569',
  },
});
