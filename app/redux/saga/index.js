
import { all } from 'redux-saga/effects';
import authSaga from './authSaga';
import astrologerSaga from './astrologerSaga';


export default function* rootSaga() {
  yield all([authSaga(),astrologerSaga()]);
}
