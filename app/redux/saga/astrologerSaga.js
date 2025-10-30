import { call, put,takeLatest,select } from 'redux-saga/effects';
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
const { page, limit } = action.payload;

const state = yield select((s) => s.astrologerReducer.data);
if (
      page === 1 && state.sortedAstrologers.length > 0 
    ) {
      return;
    }
 const response = yield call(asteologerdata, { page, limit });



    yield put(
      fetchAstrologersSuccess({
        sortedAstrologers: response?.data.sortedAstrologers,
        total: response?.data.total,
        page: response?.data.page,
      })
    );
  } catch (error) {
    console.log("XaXAX",error?.message);
    yield put(fetchAstrologersFailure(error.message));
  }
}

export default function* astrologerSaga() {
  yield takeLatest(fetchAstrologers.type, fetchAstrologersWorker);
}
