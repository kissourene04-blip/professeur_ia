import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import Button from '../../components/ui/Button';
import TextInput from '../../components/ui/TextInput';
import { useDispatch } from 'react-redux';
import { login } from '../../store/slices/authSlice';
import { loginUser } from '../../services/authService';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }: any) {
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
      <Text style={styles.title}>🎓 Professeur IA</Text>
      <Text style={styles.subtitle}>Connexion</Text>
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
        <Text style={styles.secondaryText}>Mot de passe oublié?</Text>
      </TouchableOpacity>
      <View style={styles.divider} />
      <Text style={styles.registerPrompt}>Pas encore inscrit?</Text>
      <TouchableOpacity 
        style={styles.registerLink} 
        onPress={() => navigation?.navigate('Register')} 
        disabled={loading}
      >
        <Text style={styles.registerText}>Créer un compte</Text>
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
  secondaryButton: {
    marginTop: 12,
    alignItems: 'center',
  },
  secondaryText: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 24,
  },
  registerPrompt: {
    textAlign: 'center',
    color: '#475569',
    marginBottom: 12,
    fontWeight: '500',
  },
  registerLink: {
    backgroundColor: '#F0F9FF',
    borderWidth: 2,
    borderColor: '#1D4ED8',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  registerText: {
    color: '#1D4ED8',
    fontWeight: '700',
    fontSize: 16,
  },
});
  },
});
