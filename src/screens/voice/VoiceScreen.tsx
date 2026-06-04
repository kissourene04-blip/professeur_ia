import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import MicButton from '../../components/voice/MicButton';
import { useVoice } from '../../hooks/useVoice';
import TranscriptBubble from '../../components/voice/TranscriptBubble';
import { sendSpeechToText, textToSpeech } from '../../services/voiceService';
import { askAssistant } from '../../services/iaService';

export default function VoiceScreen() {
  const { recordedUri, startRecording, stopRecording } = useVoice();
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRecord = async () => {
    try {
      setLoading(true);
      await startRecording();
      setTimeout(async () => {
        const uri = await stopRecording();
        if (uri) {
          // Send to STT service
          const sttResult = await sendSpeechToText(uri);
          setTranscript(sttResult?.text || 'Pas de texte détecté');
          
          // Send to LLM service
          const iaResult = await askAssistant(sttResult?.text, 'fr');
          setResponse(iaResult?.response || 'Pas de réponse');
          
          // Optional: TTS for response
          // await textToSpeech(iaResult?.response, 'fr');
        }
      }, 5000); // 5 second recording
    } catch (err) {
      console.error('Recording error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Assistant vocal</Text>
      <Text style={styles.text}>Parle au professeur IA et reçois un retour instantané.</Text>
      <MicButton onPress={handleRecord} />
      {transcript ? <TranscriptBubble text={transcript} isUser={true} /> : null}
      {response ? <TranscriptBubble text={response} isUser={false} /> : null}
      {loading ? <Text style={styles.loading}>Traitement en cours...</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 24,
  },
  loading: {
    textAlign: 'center',
    color: '#2563EB',
    marginTop: 16,
    fontWeight: '600',
  },
});
