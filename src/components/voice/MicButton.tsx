import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function MicButton() {
  return (
    <TouchableOpacity style={styles.button}>
      <Text style={styles.text}>🎙️ Démarrer</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#1D4ED8',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 24,
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
