import api from './api';

export async function fetchLecons() {
  const response = await api.get('/lecons');
  return response.data;
}
