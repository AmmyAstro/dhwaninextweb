import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: false,
  user: null,
  token: null,
  otpSent: false,
  loading: false,
  error: null,
  statusCode: null,
  otpnumber: null,
  updatenameCode:null,
  nameloading:false
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    sendOtpRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.otpSent = false;
      state.otpnumber = null; 
    },
    sendOtpSuccess: (state, action) => {
      state.loading = false;
      state.otpSent = true;
      state.otpnumber = action.payload?.otp || null; 
      state.error = null;
    },
    sendOtpFailure: (state, action) => {
      state.loading = false;
      state.otpSent = false;
      state.error = action.payload || "Failed to send OTP";
      state.otpnumber = null;
    },

    verifyOtpRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    verifyOtpSuccess: (state, action) => {
      state.loading = false;
      state.isLoggedIn = true;
      state.user = action.payload?.user || null;
      state.token = action.payload?.token || null;
      state.statusCode = 200;
      state.otpSent = false;
      state.otpnumber = null; 
      state.error = null;
    },
    verifyOtpFailure: (state, action) => {
      state.loading = false;
      state.isLoggedIn = false;
      state.statusCode = 201;
      state.error = action.payload || "Invalid OTP";
    },

    sendRequestName:(state)=>{
     state.nameloading = true;

    },
    updateNameDone: (state,action) =>{ 
      state.nameloading=false;
      state.updatenameCode=202;
 },


    resetStatusCode: (state) => {
      state.statusCode = null;
      state.updatenameCode = null;
    },




    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      state.token = null;
      state.otpSent = false;
      state.otpnumber = null;
      state.error = null;
      state.statusCode = null;
      state.nameloading= false;
      state.updatenameCode= null;
    },
  },
});

export const {
  sendOtpRequest,
  sendOtpSuccess,
  sendOtpFailure,
  verifyOtpRequest,
  verifyOtpSuccess,
  verifyOtpFailure,
  sendRequestName,
  updateNameDone,
  logout,
  resetStatusCode,
} = authSlice.actions;

export default authSlice.reducer;
