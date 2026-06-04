import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function AudioPlayer() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Lecture audio</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>▶️ Play</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
  },
  label: {
    color: '#0F172A',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#1D4ED8',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
