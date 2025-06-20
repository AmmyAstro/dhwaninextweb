
import { all } from 'redux-saga/effects';
import authSaga from './authSaga';
import astrologerSaga from './astrologerSaga';
import intakeSaga from './user/intakeData'; 


export default function* rootSaga() {
  yield all([authSaga(),astrologerSaga(),intakeSaga()]);
}
