
import { put, takeLatest, delay } from 'redux-saga/effects';
import { sendOtpRequest,sendOtpSuccess,verifyOtpFailure } from '../reducer/auth/authSlice';
import { API_ENDPOINTS } from '../config/apiConfig';
const sendOtpApi = (payload) => {
    return axios.post(API_ENDPOINTS.CUSTOMER_LOGIN, payload);
  };



  function* handleSendOtp(action) {

    // console.log('Sending OTP', action.payload);
    try {
      const response = yield call(sendOtpApi, action.payload);




  if (response.status === 200) {
        yield put(sendOtpSuccess(response.data));
      } else {
        yield put(sendOtpFailure("OTP sending failed"));
      }
    } catch (error) {
      yield put(verifyOtpFailure(error.response?.data?.message || "Failed to send OTP"));
    }
  }






export default function* authSaga() {
  yield takeLatest(sendOtpRequest.type, handleSendOtp);
  
}
