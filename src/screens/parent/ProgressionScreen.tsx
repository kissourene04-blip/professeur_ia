import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProgressionScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Progression</Text>
      <Text style={styles.text}>Visualise les compétences acquises et les objectifs futurs.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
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
