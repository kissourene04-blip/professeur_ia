import api from './api';

export async function sendSpeechToText(audioUri: string) {
  const formData = new FormData();
  formData.append('file', {
    uri: audioUri,
    name: 'speech.wav',
    type: 'audio/wav',
  } as any);

  try {
    const response = await api.post('/voice/stt', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (err) {
    throw err;
  }
}

export async function textToSpeech(text: string, language: string) {
  try {
    const response = await api.post('/voice/tts', { text, language });
    return response.data;
  } catch (err) {
    throw err;
  }
}
