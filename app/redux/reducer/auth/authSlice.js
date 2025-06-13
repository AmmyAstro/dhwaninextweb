import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: false,
  user: null,
  token: null,
  otpSent: false,
  loading: false,
  error: null,
  statusCode: null,
  otpnumber: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    sendOtpRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    sendOtpSuccess: (state,action) => {
      state.loading = false;
      state.otpSent = true;
      state.otpnumber=action.payload.otp;
    },
    verifyOtpRequest: (state) => {
      state.loading = true;
      state.error = null;

    },
    verifyOtpSuccess: (state, action) => {
      state.loading = false;
      state.isLoggedIn = true;
      // state.user = action.payload.user;
      // state.token = action.payload.token;
      state.otpSent = false;
     
      state.statusCode = 200;
      state.otpSent = true;
    },
    verifyOtpFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isLoggedIn = true;
      state.statusCode = 201;
    },
    resetStatusCode: (state) => {
      state.statusCode = null;
    },

    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      state.token = null;
      state.otpSent = false;
    },
  },
});

export const {
  sendOtpRequest,
  sendOtpSuccess,
  sendOtpFailure,
  verifyOtpStart,
  verifyOtpSuccess,
  verifyOtpFailure,
  verifyOtpRequest,
  logout,
  resetStatusCode,
} = authSlice.actions;

export default authSlice.reducer;
