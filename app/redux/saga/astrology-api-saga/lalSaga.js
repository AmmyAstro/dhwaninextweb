import { all, call, put, takeLatest } from 'redux-saga/effects';
import {
  submitFormRequest,
  submitFormSuccess,
  submitFormFailure
} from '../../reducer/astrology-api/lalkitabSlice';
import axios from 'axios';
import { API_ENDPOINTS } from '../../config/apiConfig';



const sendapi = (payload) => {


  return axios.post(API_ENDPOINTS.LAL_KITAB, payload);

}

function* handleFormSubmit(action) {
  try {
    const { formData, slug } = action.payload;


    console.log("Form Data:", formData);

    const res = yield call(axios.post, API_ENDPOINTS.LAL_KITAB, payload, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${btoa(process.env.NEXT_PUBLIC_ASTRO_USER_ID + ':' + process.env.NEXT_PUBLIC_ASTRO_API_KEY)}`
      }
    });

    if (res.data) {
      yield put(submitFormSuccess({ formData, responseData: res.data }));
    } else {
      throw new Error('No data received');
    }
  } catch (err) {
    yield put(submitFormFailure(err.message));
  }
}

export default function* lalSaga() {
  yield all([
    takeLatest(submitFormRequest.type, handleFormSubmit),
  ]);
}
