import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ChatScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Conversation</Text>
      <ScrollView style={styles.chatBox}>
        <Text style={styles.message}>Bonjour ! Pose ta question en voix ou en texte.</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 16,
  },
  chatBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
  },
  message: {
    fontSize: 16,
    color: '#334155',
  },
});
