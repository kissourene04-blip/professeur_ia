import { Audio } from 'expo-av';

export async function playSound(uri: string) {
  const { sound } = await Audio.Sound.createAsync({ uri });
  await sound.playAsync();
}
