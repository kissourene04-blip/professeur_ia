import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  icon: string;
  label: string;
};

export default function MatiereIcon({ icon, label }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F1F5F9',
    borderRadius: 16,
    width: 84,
  },
  icon: {
    fontSize: 28,
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    color: '#334155',
    textAlign: 'center',
  },
});
