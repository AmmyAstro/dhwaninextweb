import { createSlice } from '@reduxjs/toolkit';

const astrologerSlice = createSlice({
  name: 'astrologerReducer',
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {
    fetchAstrologers: (state) => {
      state.loading = true;
    },
    fetchAstrologersSuccess: (state, action) => {
      state.loading = false;
      state.data = action.payload;
    },
    fetchAstrologersFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchAstrologers,
  fetchAstrologersSuccess,
  fetchAstrologersFailure,
} = astrologerSlice.actions;

export default astrologerSlice.reducer;
