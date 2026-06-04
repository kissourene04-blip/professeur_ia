import { createSlice } from '@reduxjs/toolkit';

type SessionState = {
  lastActivity: string | null;
};

const initialState: SessionState = {
  lastActivity: null,
};

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    updateLastActivity(state, action) {
      state.lastActivity = action.payload;
    },
  },
});

export const { updateLastActivity } = sessionSlice.actions;
export default sessionSlice.reducer;
