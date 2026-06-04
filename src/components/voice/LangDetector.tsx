import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  detectedLanguage: string;
};

export default function LangDetector({ detectedLanguage }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Langue détectée :</Text>
      <Text style={styles.value}>{detectedLanguage}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 14,
    marginTop: 12,
  },
  label: {
    color: '#1D4ED8',
    fontWeight: '700',
  },
  value: {
    color: '#0F172A',
    fontWeight: '600',
  },
});
