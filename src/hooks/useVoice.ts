import { useState } from 'react';
import * as FileSystem from 'expo-file-system';
import { Audio } from 'expo-av';

export function useVoice() {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [recordedUri, setRecordedUri] = useState<string | null>(null);

  async function startRecording() {
    await Audio.requestPermissionsAsync();
    await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });

    const recordingInstance = new Audio.Recording();
    await recordingInstance.prepareToRecordAsync(Audio.RECORDING_OPTIONS_PRESET_HIGH_QUALITY);
    await recordingInstance.startAsync();
    setRecording(recordingInstance);
  }

  async function stopRecording() {
    if (!recording) return;
    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setRecordedUri(uri);
    setRecording(null);
    return uri;
  }

  return { recording, recordedUri, startRecording, stopRecording };
}
