'use client';

import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import authSlice from './reducer/auth/authSlice';
import rootSaga from './saga';
import astrologerSlice from './reducer/astrologer/astrlogerSlice';
import intakeSlice from './reducer/auth/intakeSlice';
import packSlice from './reducer/payment/packSlice';
import rechargeSlice from './reducer/payment/rechargeSlice.js'
import userSlice from './reducer/auth/userSlice.js'


const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    auth: authSlice,
    astrologerReducer:astrologerSlice,
    intake:intakeSlice,
    packrecharge:packSlice,
    recharge_payment:rechargeSlice,
    getuserDetail:userSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);


