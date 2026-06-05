import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView, Alert } from 'react-native';
import Button from '../../components/ui/Button';
import TextInput from '../../components/ui/TextInput';
import { useDispatch } from 'react-redux';
import { login } from '../../store/slices/authSlice';
import { registerUser } from '../../services/authService';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const validateEmail = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

  const handleRegister = async () => {
    setError('');
    if (!name || !email || !password || !confirmPassword) {
      setError('Veuillez remplir tous les champs');
      return;
    }
    if (name.trim().length < 3) {
      setError('Le nom doit avoir au moins 3 caractères');
      return;
    }
    if (!validateEmail(email)) {
      setError('Email invalide');
      return;
    }
    if (password.length < 6) {
      setError('Le mot de passe doit avoir au moins 6 caractères');
      return;
    }
    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    setLoading(true);
    try {
      const response = await registerUser(name, email, password);
      if (response?.token) {
        await AsyncStorage.setItem('authToken', response.token);
        dispatch(login({ token: response.token, user: { email, name } }));
        Alert.alert('Succès', 'Bienvenue ' + name + '!');
      } else {
        setError('Erreur serveur : pas de token reçu');
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Erreur d\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🎓 Professeur IA</Text>
      <Text style={styles.subtitle}>Créer un compte</Text>
      
      {error ? <Text style={styles.error}>{error}</Text> : null}
      
      <TextInput
        label="Nom complet"
        value={name}
        onChangeText={setName}
        placeholder="Votre nom complet"
        editable={!loading}
      />
      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="exemple@ecole.com"
        editable={!loading}
      />
      <TextInput
        label="Mot de passe"
        value={password}
        onChangeText={setPassword}
        placeholder="Au moins 6 caractères"
        secureTextEntry
        editable={!loading}
      />
      <TextInput
        label="Confirmer le mot de passe"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Confirmer le mot de passe"
        secureTextEntry
        editable={!loading}
      />
      
      <Button title={loading ? '...' : "S'inscrire"} onPress={handleRegister} />
      
      <View style={styles.divider} />
      <Text style={styles.loginPrompt}>Déjà inscrit?</Text>
      <TouchableOpacity 
        style={styles.loginLink} 
        onPress={() => navigation?.goBack()} 
        disabled={loading}
      >
        <Text style={styles.loginText}>Retour à la connexion</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 24,
    paddingVertical: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    marginBottom: 8,
    color: '#1D4ED8',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 24,
    color: '#0F172A',
    textAlign: 'center',
  },
  error: {
    color: '#DC2626',
    marginBottom: 16,
    fontWeight: '600',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FEE2E2',
    borderRadius: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 24,
  },
  loginPrompt: {
    textAlign: 'center',
    color: '#475569',
    marginBottom: 12,
    fontWeight: '500',
  },
  loginLink: {
    backgroundColor: '#F0F9FF',
    borderWidth: 2,
    borderColor: '#1D4ED8',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  loginText: {
    color: '#1D4ED8',
    fontWeight: '700',
    fontSize: 16,
  },
});
