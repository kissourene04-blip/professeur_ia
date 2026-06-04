import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  level: string;
};

export default function NiveauBadge({ level }: Props) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{level}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  text: {
    color: '#0C4A6E',
    fontWeight: '700',
    fontSize: 12,
  },
});
