import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function OfflineBadge() {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>Hors ligne</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  text: {
    color: '#92400E',
    fontWeight: '700',
    fontSize: 12,
  },
});
