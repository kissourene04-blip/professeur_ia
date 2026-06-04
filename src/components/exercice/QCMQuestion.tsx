import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = {
  question: string;
  choices: string[];
  onSelect: (choice: string) => void;
};

export default function QCMQuestion({ question, choices, onSelect }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.question}>{question}</Text>
      {choices.map((choice) => (
        <TouchableOpacity key={choice} style={styles.choice} onPress={() => onSelect(choice)}>
          <Text style={styles.choiceText}>{choice}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },
  question: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  choice: {
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  choiceText: {
    color: '#334155',
  },
});
