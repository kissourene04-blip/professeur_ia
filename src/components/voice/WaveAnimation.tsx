import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function WaveAnimation() {
  return (
    <View style={styles.container}>
      <View style={styles.bar} />
      <View style={[styles.bar, styles.barMedium]} />
      <View style={[styles.bar, styles.barLarge]} />
      <View style={[styles.bar, styles.barMedium]} />
      <View style={styles.bar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginVertical: 16,
  },
  bar: {
    width: 8,
    height: 20,
    marginHorizontal: 4,
    borderRadius: 4,
    backgroundColor: '#2563EB',
  },
  barMedium: {
    height: 30,
  },
  barLarge: {
    height: 42,
  },
});
