import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ExerciceScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exercices</Text>
      <Text style={styles.text}>Commence un exercice pour recevoir un feedback personnalisé.</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Démarrer un exercice</Text>
      </TouchableOpacity>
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
    color: '#1D4ED8',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#1D4ED8',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
