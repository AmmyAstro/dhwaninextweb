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
import TempChat from './reducer/chat/TempSlice.js';
import sendRequestSlice from './reducer/chat/sendRequestSlice.js';
import chatCompletSlice from "./reducer/chat/chatCompletSlice.js";
import lalkitabSlice from './reducer/astrology-api/lalkitabSlice.js';
import formInputReducer from './reducer/formInput/formInputSlice.js';
import kundliSlice from './reducer/astrology-api/kundliSlice';

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    auth: authSlice,
    astrologerReducer: astrologerSlice,
    intake: intakeSlice,
    packrecharge: packSlice,
    recharge_payment: rechargeSlice,
    getuserDetail: userSlice,
    temp_chat: TempChat,
    send_request_chat: sendRequestSlice,
    chat_completed: chatCompletSlice,

    // api reducers by amrender 
    formInput: formInputReducer,
    lalkitab: lalkitabSlice,
    kundliSlice: kundliSlice,

  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);


