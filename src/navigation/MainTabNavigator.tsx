import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { MainTabParamList } from './types';
import HomeScreen from '../screens/apprenant/HomeScreen';
import VoiceScreen from '../screens/voice/VoiceScreen';
import ExerciceScreen from '../screens/exercice/ExerciceScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';

const Tab = createMaterialTopTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#1D4ED8',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: {
          backgroundColor: '#F8FAFC',
          borderBottomWidth: 1,
          borderBottomColor: '#E2E8F0',
          elevation: 2,
        },
        tabBarIndicatorStyle: {
          backgroundColor: '#1D4ED8',
          height: 3,
        },
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: '600',
          textTransform: 'capitalize',
        },
        tabBarScrollEnabled: true,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: '🏠 Accueil' }} />
      <Tab.Screen name="IA" component={VoiceScreen} options={{ title: '🎙️ Assistant IA' }} />
      <Tab.Screen name="Exercices" component={ExerciceScreen} options={{ title: '✏️ Exercices' }} />
      <Tab.Screen name="Profil" component={SettingsScreen} options={{ title: '👤 Mon Profil' }} />
    </Tab.Navigator>
  );
}
