import { createSlice } from '@reduxjs/toolkit';

type ApprenantState = {
  selectedMatiere: string | null;
};

const initialState: ApprenantState = {
  selectedMatiere: null,
};

const apprenantSlice = createSlice({
  name: 'apprenant',
  initialState,
  reducers: {
    selectMatiere(state, action) {
      state.selectedMatiere = action.payload;
    },
  },
});

export const { selectMatiere } = apprenantSlice.actions;
export default apprenantSlice.reducer;
