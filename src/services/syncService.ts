import api from './api';

export async function syncOfflineQueue(queue: unknown[]) {
  const response = await api.post('/sync', { queue });
  return response.data;
}
