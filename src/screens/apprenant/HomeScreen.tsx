import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Dimensions } from 'react-native';
import LessonCard from '../../components/lecon/LessonCard';
import { useLecon } from '../../hooks/useLecon';

const { width } = Dimensions.get('window');

type Lecon = {
  id: string;
  title: string;
  description: string;
  niveau?: string;
  matiere?: string;
};

export default function HomeScreen() {
  const { lecons, loading, error } = useLecon();
  const [displayLecons, setDisplayLecons] = useState<Lecon[]>([]);

  useEffect(() => {
    if (lecons && Array.isArray(lecons)) {
      setDisplayLecons(lecons);
    } else {
      // Fallback static data if API not ready
      setDisplayLecons([
        { id: '1', title: 'Mathématiques', description: 'Exercices et leçons adaptatifs' },
        { id: '2', title: 'Français', description: 'Lecture, grammaire et vocabulaire' },
        { id: '3', title: 'Sciences', description: 'Découverte et expériences simples' },
      ]);
    }
  }, [lecons]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Bienvenue</Text>
      <Text style={styles.subheading}>Choisis une matière pour commencer</Text>
      
      {loading && <ActivityIndicator size="large" color="#1D4ED8" style={styles.loader} />}
      
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Erreur: {error}</Text>
        </View>
      )}
      
      <View style={styles.cardsGrid}>
        {displayLecons.map((lecon) => (
          <View key={lecon.id} style={styles.cardWrapper}>
            <LessonCard title={lecon.title} description={lecon.description} />
          </View>
        ))}
      </View>

      {!loading && displayLecons.length === 0 && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Aucune leçon disponible</Text>
        </View>
      )}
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
    paddingBottom: 40,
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
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardWrapper: {
    width: width > 600 ? '31%' : '48%',
  },
  loader: {
    marginVertical: 40,
  },
  errorContainer: {
    backgroundColor: '#FEE2E2',
    borderRadius: 8,
    padding: 12,
    marginVertical: 16,
  },
  errorText: {
    color: '#DC2626',
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },
  emptyText: {
    color: '#64748B',
    fontSize: 16,
  },
});
