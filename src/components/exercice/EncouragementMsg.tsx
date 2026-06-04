import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  message: string;
};

export default function EncouragementMsg({ message }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E0F2FE',
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },
  message: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 15,
  },
});
