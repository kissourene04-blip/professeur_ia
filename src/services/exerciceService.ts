import api from './api';

export async function fetchExercices() {
  const response = await api.get('/exercices');
  return response.data;
}

export async function submitExercice(result: unknown) {
  const response = await api.post('/exercices', result);
  return response.data;
}
