import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
  current: string;
  onChange: (lang: string) => void;
};

const languages = ['FR', 'MO', 'DI'];

export default function LangueToggle({ current, onChange }: Props) {
  return (
    <View style={styles.container}>
      {languages.map((lang) => (
        <TouchableOpacity
          key={lang}
          style={[styles.button, current === lang && styles.activeButton]}
          onPress={() => onChange(lang)}
        >
          <Text style={[styles.label, current === lang && styles.activeLabel]}>{lang}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 18,
    padding: 4,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 14,
  },
  activeButton: {
    backgroundColor: '#1D4ED8',
  },
  label: {
    color: '#1F2937',
    fontWeight: '700',
  },
  activeLabel: {
    color: '#FFFFFF',
  },
});
