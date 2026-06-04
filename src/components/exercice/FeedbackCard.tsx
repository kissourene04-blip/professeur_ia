import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  message: string;
  correct?: boolean;
};

export default function FeedbackCard({ message, correct = false }: Props) {
  return (
    <View style={[styles.card, correct ? styles.correct : styles.error]}>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },
  correct: {
    backgroundColor: '#DCFCE7',
  },
  error: {
    backgroundColor: '#FEE2E2',
  },
  message: {
    color: '#0F172A',
    fontWeight: '600',
  },
});
