// import { all, call, put, takeLatest } from 'redux-saga/effects';
// import {
//   submitFormRequest,
//   submitFormSuccess,
//   submitFormFailure
// } from '../../reducer/astrology-api/lalkitabSlice';
// import axios from 'axios';
// import { API_ENDPOINTS } from '../../config/apiConfig';
// import { localStorageHelper } from '../../../../src/helpers/localStorageHelper';

// const USERNAME = process.env.NEXT_PUBLIC_ASTROLOGY_API_USERNAME;
// const PASSWORD = process.env.NEXT_PUBLIC_ASTROLOGY_API_PASSWORD;

// const sendapi = (payload) => {


//   return axios.post(API_ENDPOINTS.JANAM_KUNDLI, payload);

// }

// function* handleFormSubmit(action) {
//   try {
//     const { formData, slug } = action.payload;

//     console.log("Form Data:", formData); 

//     const res = yield call(axios.post, API_ENDPOINTS.JANAM_KUNDLI, payload, {
//       headers: {
//         Authorization: `Basic ${btoa(USERNAME + ':' + PASSWORD)}`,
//         'Content-Type': 'application/json',
//       }
//     });

//     if (res.data) {
//       yield put(submitFormSuccess({ formData, responseData: res.data }));
//     } else {
//       throw new Error('No data received');
//     }
//   } catch (err) {
//     yield put(submitFormFailure(err.message));
//   }
// }

// export default function* lalSaga() {
//   yield all([
//     takeLatest(submitFormRequest.type, handleFormSubmit),
//   ]);
// }
import { call, put, takeLatest } from "redux-saga/effects";
import axios from "axios";
import { submitFormRequest, submitFormSuccess, submitFormFailure } from '../../reducer/astrology-api/kundliSlice';
import { API_ENDPOINTS } from '../../config/apiConfig';

// Astrology API credentials
const USER_ID = "618742";
const API_KEY = "7c20599eb23be276e8c8ace8bef880c2";
// NEXT_PUBLIC_ASTROLOGY_API_USERNAME=618742
// NEXT_PUBLIC_ASTROLOGY_API_PASSWORD=7c20599eb23be276e8c8ace8bef880c2

// Encode for Basic Auth header
const basicAuth = "Basic " + btoa(`${USER_ID}:${API_KEY}`);

function* handleKundliFormSubmit(action) {
  try {
    const payload = action.payload;

    // Format the kundli data as per API requirements
    const formattedData = {
      day: payload.day,
      month: payload.month,
      year: payload.year,
      hour: payload.hour,
      min: payload.min,
      lat: payload.lat,
      lon: payload.lon,
      tzone: payload.tzone,
    };

 
console.log("Headers:", {
  Authorization: basicAuth,
  "Content-Type": "application/json",
});
console.log("Data:", formattedData);

  console.log("Calling:", API_ENDPOINTS.JANAM_KUNDLI);
     console.log("Headers:", headers);
    console.log("Data:", formData);
    // Dispatch success with both request and response data
    yield put(submitFormSuccess({ formData: payload, responseData: response.data }));
  } catch (error) {
    yield put(submitFormFailure(error?.response?.data?.message || error.message));
    const { formData } = action.payload;

    const res = yield call(axios.post, API_ENDPOINTS.JANAM_KUNDLI, formData);

    if (res.data) {
      yield put(submitFormSuccess({ formData, responseData: res.data }));
    } else {
      throw new Error('No data received');
    }
  } catch (err) {
    yield put(submitFormFailure(err.message));
  }
}


// Watcher saga
export default function* kundliSaga() {
  yield takeLatest(submitFormRequest.type, handleKundliFormSubmit);
}
