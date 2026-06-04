import api from './api';

export async function askAssistant(prompt: string, language: string) {
  try {
    const response = await api.post('/ia/chat', { prompt, language });
    return response.data;
  } catch (err) {
    // Fallback or rethrow for caller to handle
    throw err;
  }
}
