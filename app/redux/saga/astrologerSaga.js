import { call, put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';

import {
  fetchAstrologers,
  fetchAstrologersSuccess,
  fetchAstrologersFailure,
} from '../reducer/astrologer/astrlogerSlice';

import { API_ENDPOINTS } from '../config/apiConfig';

const asteologerdata = ({ page = 1, limit = 12 }) => {
    console.log("2");
  return axios.get(`${API_ENDPOINTS.ASTROLOGER_LIST}?page=${page}&limit=${limit}`);
};

function* fetchAstrologersWorker(action) {
  try {
// const existingData = yield select((state) => state.astrologerReducer.data);
//  if (existingData && existingData.length > 0) {
//   return;
// }
    const { page = 1, limit = 12 } = action.payload || {};

    

    const response = yield call(asteologerdata, { page, limit });


    yield put(
      fetchAstrologersSuccess({
        sortedAstrologers: response.data.sortedAstrologers,
        total: response.data.total,
        page: response.data.page,
      })
    );
  } catch (error) {
    yield put(fetchAstrologersFailure(error.message));
  }
}

export default function* astrologerSaga() {
  yield takeLatest(fetchAstrologers.type, fetchAstrologersWorker);
}
