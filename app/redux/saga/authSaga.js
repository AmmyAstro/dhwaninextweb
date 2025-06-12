import { put, takeLatest, delay } from "redux-saga/effects";
import {
  sendOtpRequest,
  sendOtpSuccess,
  verifyOtpFailure,
  verifyOtpSuccess,
  verifyOtpRequest,
} from "../reducer/auth/authSlice";
import { API_ENDPOINTS } from "../config/apiConfig";
const sendOtpApi = (payload) => {
  return axios.post(API_ENDPOINTS.CUSTOMER_LOGIN, payload);
};

function* handleSendOtp(action) {
  console.log("Sending OTP", action.payload.phone);

  const phonenumber = action.payload.phone;

  try {
    // const response = yield call(sendOtpApi, action.payload);
    if (phonenumber === "9675760189") {
      console.log("OTP sent successfully");
      yield put(sendOtpSuccess(phonenumber));
    } else {
      yield put(sendOtpFailure("OTP sending failed"));
    }
  } catch (error) {
    yield put(
      verifyOtpFailure(error.response?.data?.message || "Failed to send OTP")
    );
  }
}

function* handleVerifyOtp(action) {


  

  if (action.payload.otp === "1234") {
    console.log("Verifying OTP", action.payload.otp);
    
    yield put(verifyOtpSuccess());
  } else {
    console.log("Invalid 0000", action.payload.otp);
 
    yield put(verifyOtpFailure());
   
    
  }
}

export default function* authSaga() {
  yield takeLatest(sendOtpRequest.type, handleSendOtp);
  yield takeLatest(verifyOtpRequest.type, handleVerifyOtp);
}
