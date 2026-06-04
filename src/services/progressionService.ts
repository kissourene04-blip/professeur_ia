import api from './api';

export async function fetchProgression() {
  const response = await api.get('/progression');
  return response.data;
}
