import { put, takeLatest, call } from "redux-saga/effects";
import axios from "axios";
import {
  sendOtpRequest,
  sendOtpSuccess,
  sendOtpFailure,
  verifyOtpFailure,
  verifyOtpSuccess,
  verifyOtpRequest,
} from "../reducer/auth/authSlice";
import { API_ENDPOINTS } from "../config/apiConfig";

const sendOtpApi = (payload) => axios.post(API_ENDPOINTS.CUSTOMER_LOGIN, payload);
const verifyOtpApi = (payload) => axios.post(API_ENDPOINTS.OTP_VERIFY, payload);

function* handleSendOtp(action) {
  try {
    const response = yield call(sendOtpApi, action.payload);
  if (response.status === 200 || response.status === 201) {
    yield put(sendOtpSuccess({ otp:response?.data?.otp}));
    } else {
      yield put(sendOtpFailure("Failed to send OTP"));
    }
  } catch (error) {
    yield put(sendOtpFailure(error?.response?.data?.message || "Failed to send OTP"));
  }
}

function* handleVerifyOtp(action) {
  try {
    const response = yield call(verifyOtpApi, action.payload);


    console.log("xasxashxas",response);
    if (response?.data?.success) {
      yield put(
        verifyOtpSuccess({
          user: response?.data?.user,
          token: response?.data?.access_token,
        })
      );
    } else {
      yield put(verifyOtpFailure("Invalid OTP"));
    }
  } catch (error) {

    console.log("SXasxasx",error.message);
    yield put(verifyOtpFailure("Invalid OTP"));
  }
}

export default function* authSaga() {
  yield takeLatest(sendOtpRequest.type, handleSendOtp);
  yield takeLatest(verifyOtpRequest.type, handleVerifyOtp);
}
