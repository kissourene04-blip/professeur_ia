import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MicButton from '../../components/voice/MicButton';

export default function VoiceScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assistant vocal</Text>
      <Text style={styles.text}>Parle au professeur IA et reçois un retour instantané.</Text>
      <MicButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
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
    textAlign: 'center',
    marginBottom: 24,
  },
});
