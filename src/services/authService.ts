import api from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function loginUser(email: string, password: string) {
  const response = await api.post('/auth/login', { email, password });
  const data = response.data;
  if (data?.token) {
    await AsyncStorage.setItem('authToken', data.token);
  }
  return data;
}

export async function registerUser(name: string, email: string, password: string) {
  const response = await api.post('/auth/register', { name, email, password });
  const data = response.data;
  if (data?.token) {
    await AsyncStorage.setItem('authToken', data.token);
  }
  return data;
}

export async function logoutUser() {
  await AsyncStorage.removeItem('authToken');
}
