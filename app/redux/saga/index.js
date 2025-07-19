
import { all } from 'redux-saga/effects';
import authSaga from './authSaga';
import astrologerSaga from './astrologerSaga';
import intakeSaga from './user/intakeData';
import packSaga from './paymentSaga/packSaga';
import paymentdetailSaga from './paymentSaga/paymentdetailSaga';
import getUserSaga from './user/getUserSaga';
import tempSaga from './chatSaga/tempSaga';
import chatrequestSaga from './chatSaga/chatrequestSaga';
import completedchatSaga from './chatSaga/completedchatSaga';
import lalSaga from './astrology-api-saga/lalSaga';
import janamKundliSaga from './astrology-api-saga/janamKundliSaga';
import formSaga from './formSaga';




export default function* rootSaga() {
  yield all([
    authSaga(),
    astrologerSaga(),
    intakeSaga(),
    packSaga(),
    paymentdetailSaga(),
    getUserSaga(),
    tempSaga(),
    chatrequestSaga(),
    completedchatSaga(),
    lalSaga(),
    janamKundliSaga(),
    formSaga(),
  ]);
}
// ...existing code...
