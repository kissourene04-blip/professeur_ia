import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function WebHomeScreen() {
  const navigation = useNavigation<any>();

  const features = [
    {
      icon: '📚',
      title: 'Leçons adaptatrices',
      description: 'Contenu personnalisé pour chaque niveau d\'apprentissage',
    },
    {
      icon: '🎙️',
      title: 'Assistant vocal IA',
      description: 'Conversation naturelle en français, mooré et dioula',
    },
    {
      icon: '✏️',
      title: 'Exercices interactifs',
      description: 'QCM, exercices oraux et retours en temps réel',
    },
    {
      icon: '📊',
      title: 'Suivi de progression',
      description: 'Tableaux de bord détaillés pour parents et apprenants',
    },
    {
      icon: '🌐',
      title: 'Multilingue',
      description: 'Apprentissage en français, mooré et dioula',
    },
    {
      icon: '📱',
      title: 'Hors ligne',
      description: 'Accès au contenu sans connexion internet',
    },
  ];

  const handleGetStarted = () => {
    navigation.navigate('Auth');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Professeur IA</Text>
        <Text style={styles.heroSubtitle}>
          Apprentissage intelligent en français, mooré et dioula
        </Text>
        <TouchableOpacity style={styles.cta} onPress={handleGetStarted}>
          <Text style={styles.ctaText}>Commencer maintenant</Text>
        </TouchableOpacity>
      </View>

      {/* Features Grid */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Nos fonctionnalités</Text>
        <View style={styles.grid}>
          {features.map((feature, idx) => (
            <View key={idx} style={styles.featureCard}>
              <Text style={styles.featureIcon}>{feature.icon}</Text>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDesc}>{feature.description}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Subjects Section */}
      <View style={styles.subjectsSection}>
        <Text style={styles.sectionTitle}>Matières</Text>
        <View style={styles.subjectsList}>
          {['Mathématiques', 'Français', 'Sciences', 'Histoire', 'Géographie'].map((subject, idx) => (
            <View key={idx} style={styles.subjectBadge}>
              <Text style={styles.subjectText}>{subject}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Languages Section */}
      <View style={styles.langSection}>
        <Text style={styles.sectionTitle}>Langues supportées</Text>
        <View style={styles.langGrid}>
          <View style={styles.langCard}>
            <Text style={styles.langTitle}>Français</Text>
            <Text style={styles.langDesc}>Langue principale d'apprentissage</Text>
          </View>
          <View style={styles.langCard}>
            <Text style={styles.langTitle}>Mooré</Text>
            <Text style={styles.langDesc}>Langue locale du Burkina Faso</Text>
          </View>
          <View style={styles.langCard}>
            <Text style={styles.langTitle}>Dioula</Text>
            <Text style={styles.langDesc}>Langue commerciale ouest-africaine</Text>
          </View>
        </View>
      </View>

      {/* Stats Section */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>1000+</Text>
          <Text style={styles.statLabel}>Exercices</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>50+</Text>
          <Text style={styles.statLabel}>Leçons</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Langues</Text>
        </View>
      </View>

      {/* Footer CTA */}
      <View style={styles.footerCta}>
        <Text style={styles.footerTitle}>Prêt à apprendre?</Text>
        <TouchableOpacity style={styles.ctaButton} onPress={handleGetStarted}>
          <Text style={styles.ctaButtonText}>Se connecter maintenant</Text>
        </TouchableOpacity>
      </View>

      {/* Footer Info */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Professeur IA. Tous droits réservés.</Text>
        <Text style={styles.version}>v1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  content: {
    paddingBottom: 40,
  },
  hero: {
    paddingHorizontal: 24,
    paddingVertical: 60,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#DBEAFE',
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: '#1D4ED8',
    marginBottom: 12,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 20,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 28,
  },
  cta: {
    backgroundColor: '#1D4ED8',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  ctaText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  featuresSection: {
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  sectionTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 32,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  featureCard: {
    width: width > 600 ? '31%' : '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  featureIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
    textAlign: 'center',
  },
  featureDesc: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
  },
  subjectsSection: {
    paddingHorizontal: 24,
    paddingVertical: 40,
    backgroundColor: '#F8FAFC',
  },
  subjectsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  subjectBadge: {
    backgroundColor: '#DBEAFE',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  subjectText: {
    color: '#1D4ED8',
    fontWeight: '600',
    fontSize: 14,
  },
  langSection: {
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  langGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  langCard: {
    width: width > 600 ? '31%' : '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
  },
  langTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  langDesc: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
  },
  statsSection: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 40,
    backgroundColor: '#EFF6FF',
    justifyContent: 'space-around',
  },
  statCard: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 36,
    fontWeight: '900',
    color: '#1D4ED8',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '600',
  },
  footerCta: {
    paddingHorizontal: 24,
    paddingVertical: 48,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  footerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 20,
    textAlign: 'center',
  },
  ctaButton: {
    backgroundColor: '#1D4ED8',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  ctaButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  footer: {
    paddingVertical: 24,
    alignItems: 'center',
    backgroundColor: '#0F172A',
  },
  footerText: {
    color: '#E2E8F0',
    fontSize: 14,
    marginBottom: 8,
  },
  version: {
    color: '#64748B',
    fontSize: 12,
  },
});
