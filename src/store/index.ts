import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import apprenantReducer from './slices/apprenantSlice';
import sessionReducer from './slices/sessionSlice';
import voiceReducer from './slices/voiceSlice';
import offlineReducer from './slices/offlineSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    apprenant: apprenantReducer,
    session: sessionReducer,
    voice: voiceReducer,
    offline: offlineReducer,
  },
});

export type AppState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
