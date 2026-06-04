import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import ContentViewer from '../../components/lecon/ContentViewer';

export default function LessonScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Leçon du jour</Text>
      <ContentViewer title="Les nombres" description="Comprendre les nombres en français et en mooré." />
      <ContentViewer title="Lecture" description="Lecture guidée avec vocabulaire clé." />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 16,
  },
});
