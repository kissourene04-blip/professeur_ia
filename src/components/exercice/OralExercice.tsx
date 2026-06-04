import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function OralExercice() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exercice oral</Text>
      <Text style={styles.text}>Écoute la phrase et répète-la à voix haute.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
  },
  text: {
    color: '#475569',
  },
});
