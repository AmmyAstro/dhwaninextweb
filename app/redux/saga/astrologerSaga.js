import { call, put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';

import { fetchAstrologers, fetchAstrologersSuccess, fetchAstrologersFailure }
  from '../reducer/astrologer/astrlogerSlice';
import { API_ENDPOINTS } from '../config/apiConfig';


const asteologerdata = (payload) => {
  return axios.get(API_ENDPOINTS.ASTROLOGER_LIST);

};

function* fetchAstrologersWorker() {

  try {
    const response = yield call(asteologerdata);

console.log("axAx",response);


    yield put(fetchAstrologersSuccess(response.data));
  } catch (error) {



    yield put(fetchAstrologersFailure(error.message));
  }
}




export default function* astrologerSaga() {
  yield takeLatest(fetchAstrologers.type, fetchAstrologersWorker);
}
