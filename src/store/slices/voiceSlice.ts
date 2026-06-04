import { createSlice } from '@reduxjs/toolkit';

type VoiceState = {
  transcript: string;
  language: string;
};

const initialState: VoiceState = {
  transcript: '',
  language: 'FR',
};

const voiceSlice = createSlice({
  name: 'voice',
  initialState,
  reducers: {
    setTranscript(state, action) {
      state.transcript = action.payload;
    },
    setLanguage(state, action) {
      state.language = action.payload;
    },
  },
});

export const { setTranscript, setLanguage } = voiceSlice.actions;
export default voiceSlice.reducer;
