import React from 'react';
import { View, StyleSheet } from 'react-native';

type ProgressBarProps = {
  progress: number;
};

export default function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.fill, { width: `${Math.min(Math.max(progress, 0), 100)}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    height: 12,
    overflow: 'hidden',
  },
  fill: {
    backgroundColor: '#2563EB',
    height: '100%',
  },
});
