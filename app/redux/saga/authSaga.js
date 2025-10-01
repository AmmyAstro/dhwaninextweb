import { put, takeLatest, delay,call } from "redux-saga/effects";
import axios from "axios";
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


const verifyOtp = (payload)=>{
  return axios.post(API_ENDPOINTS.OTP_VERIFY,payload)

}
function* handleSendOtp(action) {

 try {
    const response = yield call(sendOtpApi, action.payload);
    if (response.status === 200 || response.status === 201) {
    yield put(sendOtpSuccess({otp:response.data.otp}));
  } else {
      yield put(sendOtpFailure("OTP sending failed"));
    }
  } catch (error) {
    // console.error("OTP sending error:", error);
    yield put(
      sendOtpFailure(error?.response?.data?.message || "Failed to send OTP")
    );
  }
}





function* handleVerifyOtp(action) {
const response= yield call(verifyOtp,action.payload)
 if (response?.data?.success) {
     yield put(verifyOtpSuccess({
      user:response?.data?.user,
      token:response?.data?.access_token
     }));
  } else { 
    yield put(verifyOtpFailure());
   
    
  }
}
export default function* authSaga() {
  yield takeLatest(sendOtpRequest.type, handleSendOtp);
  yield takeLatest(verifyOtpRequest.type, handleVerifyOtp);
}