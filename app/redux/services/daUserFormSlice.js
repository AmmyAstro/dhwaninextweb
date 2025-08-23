// redux/slices/formSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name: '',
  day: '',
  month: '',
  year: '',
  hour: '',
  min: '',
  lat: '',
  lon: '',
  tzone: '',
  birthplace: '',
};

const daUserFormSlice = createSlice({
  name: 'daUserForm',
  initialState,
  reducers: {
    setdaUserForm: (state, action) => {
      const { name, birthplace, day, month, year, hour, min, lat, lon, tzone } = action.payload;
      state.name = name;
      state.birthplace = birthplace;
      state.day = day;
      state.month = month;
      state.year = year;
      state.hour = hour;
      state.min = min;
      state.lat = lat;
      state.lon = lon;
      state.tzone = tzone;
    },
    resetdaUserForm: () => initialState,
  },
});

export const { setdaUserForm, resetdaUserForm } = daUserFormSlice.actions;

export default daUserFormSlice.reducer;
