import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';

type Exercise = {
  id: string;
  title: string;
  description: string;
  type: 'QCM' | 'Oral' | 'Texte';
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  completed: boolean;
  progress: number;
};

export default function ExerciceScreen() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading exercises
    setTimeout(() => {
      setExercises([
        {
          id: '1',
          title: 'Addition et soustraction',
          description: 'Exercice de mathématiques basique',
          type: 'QCM',
          difficulty: 'Facile',
          completed: true,
          progress: 100,
        },
        {
          id: '2',
          title: 'Lecture compréhension',
          description: 'Compréhension de texte en français',
          type: 'Texte',
          difficulty: 'Moyen',
          completed: true,
          progress: 75,
        },
        {
          id: '3',
          title: 'Conversation orale',
          description: 'Dialogue et prononciation',
          type: 'Oral',
          difficulty: 'Moyen',
          completed: false,
          progress: 40,
        },
        {
          id: '4',
          title: 'Calcul mental',
          description: 'Multiplications et divisions',
          type: 'QCM',
          difficulty: 'Difficile',
          completed: false,
          progress: 0,
        },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Facile':
        return '#10B981';
      case 'Moyen':
        return '#F59E0B';
      case 'Difficile':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const getTypeEmoji = (type: string) => {
    switch (type) {
      case 'QCM':
        return '✅';
      case 'Oral':
        return '🎙️';
      case 'Texte':
        return '📝';
      default:
        return '📚';
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>📋 Exercices</Text>
      <Text style={styles.subheading}>Améliore tes compétences avec des exercices ciblés</Text>

      {loading && <ActivityIndicator size="large" color="#1D4ED8" style={styles.loader} />}

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{exercises.filter(e => e.completed).length}</Text>
          <Text style={styles.statLabel}>Complétés</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{exercises.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {exercises.length > 0 ? Math.round((exercises.filter(e => e.completed).length / exercises.length) * 100) : 0}%
          </Text>
          <Text style={styles.statLabel}>Progression</Text>
        </View>
      </View>

      <View style={styles.exercisesList}>
        {exercises.map((exercise) => (
          <TouchableOpacity key={exercise.id} style={styles.exerciseCard}>
            <View style={styles.exerciseHeader}>
              <View style={styles.exerciseTitleGroup}>
                <Text style={styles.exerciseEmoji}>{getTypeEmoji(exercise.type)}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.exerciseTitle}>{exercise.title}</Text>
                  <Text style={styles.exerciseDescription}>{exercise.description}</Text>
                </View>
              </View>
              <View
                style={[
                  styles.difficultyBadge,
                  { backgroundColor: getDifficultyColor(exercise.difficulty) },
                ]}
              >
                <Text style={styles.difficultyText}>{exercise.difficulty}</Text>
              </View>
            </View>

            <View style={styles.exerciseFooter}>
              <View
                style={[
                  styles.progressBar,
                  { width: `${exercise.progress}%` },
                ]}
              />
            </View>
            <Text style={styles.progressText}>{exercise.progress}% complété</Text>

            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>
                {exercise.completed ? '📊 Voir les résultats' : '▶️ Continuer'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  subheading: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 24,
  },
  loader: {
    marginVertical: 40,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1D4ED8',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  exercisesList: {
    gap: 12,
  },
  exerciseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  exerciseTitleGroup: {
    flexDirection: 'row',
    flex: 1,
    gap: 12,
    marginRight: 12,
  },
  exerciseEmoji: {
    fontSize: 24,
  },
  exerciseTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  exerciseDescription: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  difficultyBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  difficultyText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  exerciseFooter: {
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#1D4ED8',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 12,
  },
  startButton: {
    backgroundColor: '#1D4ED8',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});
