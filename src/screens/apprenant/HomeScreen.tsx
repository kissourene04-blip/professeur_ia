import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import LessonCard from '../../components/lecon/LessonCard';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Bienvenue</Text>
      <Text style={styles.subheading}>Choisis une matière pour commencer</Text>
      <LessonCard title="Mathématiques" description="Exercices et leçons adaptatifs" />
      <LessonCard title="Français" description="Lecture, grammaire et vocabulaire" />
      <LessonCard title="Sciences" description="Découverte et expériences simples" />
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
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  subheading: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 20,
  },
});
