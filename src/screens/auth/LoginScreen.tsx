import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import Button from '../../components/ui/Button';
import TextInput from '../../components/ui/TextInput';
import { useDispatch } from 'react-redux';
import { login } from '../../store/slices/authSlice';
import { loginUser } from '../../services/authService';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const validateEmail = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

  const handleLogin = async () => {
    setError('');
    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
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

    setLoading(true);
    try {
      const response = await loginUser(email, password);
      if (response?.token) {
        await AsyncStorage.setItem('authToken', response.token);
        dispatch(login({ token: response.token, user: { email } }));
      } else {
        setError('Erreur serveur : pas de token reçu');
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connexion</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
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
        placeholder="********"
        secureTextEntry
        editable={!loading}
      />
      <Button title={loading ? '...' : 'Se connecter'} onPress={handleLogin} />
      <TouchableOpacity style={styles.secondaryButton} onPress={() => {}} disabled={loading}>
        <Text style={styles.secondaryText}>Créer un compte</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    color: '#0F172A',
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
  secondaryButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  secondaryText: {
    color: '#2563EB',
    fontWeight: '600',
  },
});
