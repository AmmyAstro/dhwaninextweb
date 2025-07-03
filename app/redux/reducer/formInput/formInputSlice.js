import { createSlice } from "@reduxjs/toolkit";

const formInputSlice = createSlice({
  name: 'form',
  initialState: {
    data: {},
    status: null,
    error: null,
  },
  reducers: {
    submitFormSaga: (state, action) => {
      state.status = 'loading';
    },
    submitFormSuccess: (state, action) => {
      state.status = 'succeeded';
      state.data = action.payload;
    },
    submitFormFailure: (state, action) => {
      state.status = 'failed';
      state.error = action.payload;
    },
  },
});

export const { submitFormSaga, submitFormSuccess, submitFormFailure } = formInputSlice.actions;
export default formInputSlice.reducer;
