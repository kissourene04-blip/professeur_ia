import { createSlice } from '@reduxjs/toolkit';

type OfflineState = {
  isOffline: boolean;
};

const initialState: OfflineState = {
  isOffline: false,
};

const offlineSlice = createSlice({
  name: 'offline',
  initialState,
  reducers: {
    setOffline(state, action) {
      state.isOffline = action.payload;
    },
  },
});

export const { setOffline } = offlineSlice.actions;
export default offlineSlice.reducer;
