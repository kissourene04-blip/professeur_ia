import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  text: string;
  isUser?: boolean;
};

export default function TranscriptBubble({ text, isUser = false }: Props) {
  return (
    <View style={[styles.container, isUser ? styles.user : styles.assistant]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    padding: 14,
    marginVertical: 6,
    maxWidth: '80%',
  },
  user: {
    backgroundColor: '#1D4ED8',
    alignSelf: 'flex-end',
  },
  assistant: {
    backgroundColor: '#E2E8F0',
    alignSelf: 'flex-start',
  },
  text: {
    color: '#0F172A',
    fontSize: 14,
  },
});
