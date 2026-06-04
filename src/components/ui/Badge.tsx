import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';

type BadgeProps = {
  label: string;
  style?: ViewStyle;
};

export default function Badge({ label, style }: BadgeProps) {
  return (
    <View style={[styles.badge, style]}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#DBEAFE',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  label: {
    color: '#1D4ED8',
    fontWeight: '700',
    fontSize: 12,
  },
});
