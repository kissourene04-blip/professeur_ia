import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MatiereScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Matière</Text>
      <Text style={styles.text}>Contenu de la matière, progression et activités.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#475569',
  },
});
