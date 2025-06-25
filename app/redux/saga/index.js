
import { all } from 'redux-saga/effects';
import authSaga from './authSaga';
import astrologerSaga from './astrologerSaga';
import intakeSaga from './user/intakeData';
import packSaga from './paymentSaga/packSaga';
import paymentdetailSaga from './paymentSaga/paymentdetailSaga';
import getUserSaga from './user/getUserSaga';





export default function* rootSaga() {
  yield all([authSaga(), 
    astrologerSaga(), 
    intakeSaga(), 
    packSaga(),
    paymentdetailSaga(),
    getUserSaga()


  ]);
}
