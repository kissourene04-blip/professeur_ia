import api from './api';

export async function sendSpeechToText(audioUri: string, language: string = 'fr') {
  try {
    const formData = new FormData();
    formData.append('file', {
      uri: audioUri,
      name: 'speech.wav',
      type: 'audio/wav',
    } as any);
    formData.append('language', language);

    const response = await api.post('/voice/stt', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return {
      text: response.data?.text || '',
      confidence: response.data?.confidence || 0,
      language: response.data?.language || language,
    };
  } catch (err: any) {
    console.error('STT Service Error:', err?.response?.data || err?.message);
    return { text: '', confidence: 0, error: true };
  }
}

export async function textToSpeech(text: string, language: string = 'fr') {
  try {
    const response = await api.post('/voice/tts', { text, language }, {
      responseType: 'blob',
    });
    return {
      audioData: response.data,
      language,
      success: true,
    };
  } catch (err: any) {
    console.error('TTS Service Error:', err?.response?.data || err?.message);
    return { audioData: null, error: true };
  }
}

export async function detectLanguage(text: string) {
  try {
    const response = await api.post('/voice/detect', { text });
    return response.data?.language || 'fr';
  } catch (err) {
    console.error('Language Detection Error:', err);
    return 'fr';
  }
}
