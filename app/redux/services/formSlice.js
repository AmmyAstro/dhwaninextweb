// redux/slices/formSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  namee:'',
  day: '',
  month: '',
  year: '',
  hour: '',
  min: '',
  lat: '',
  lon: '',
  tzone: '',
  birthplace:'',
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setFormInput: (state, action) => {
      const {namee, birthplace, day, month, year, hour, min, lat, lon, tzone } = action.payload;
      state.day = day;
      state.month = month;
      state.year = year;
      state.hour = hour;
      state.min = min;
      state.lat = lat;
      state.lon = lon;
      state.tzone = tzone;
       state.namee = namee;
        state.birthplace = birthplace;
    },
    resetFormInput: (state) => {
      state.day = '';
      state.month = '';
      state.year = '';
      state.hour = '';
      state.min = '';
      state.lat = '';
      state.lon = '';
      state.tzone = '';
       state.namee = namee;
        state.birthplace = birthplace;
    },
  },
});

export const { setFormInput, resetFormInput } = formSlice.actions;

export default formSlice.reducer;