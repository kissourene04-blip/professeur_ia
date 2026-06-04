import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  score: number;
  maxScore: number;
};

export default function ScoreCounter({ score, maxScore }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.value}>{score}/{maxScore}</Text>
      <Text style={styles.label}>Points obtenus</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
    marginBottom: 16,
  },
  value: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1D4ED8',
  },
  label: {
    color: '#475569',
    marginTop: 6,
  },
});
