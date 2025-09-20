"use client";
import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // localStorage
import createSagaMiddleware from "redux-saga";
import { combineReducers } from "redux";

import authSlice from "./reducer/auth/authSlice";
import astrologerSlice from "./reducer/astrologer/astrlogerSlice";
import intakeSlice from "./reducer/auth/intakeSlice";
import packSlice from "./reducer/payment/packSlice";
import rechargeSlice from "./reducer/payment/rechargeSlice.js";
import userSlice from "./reducer/auth/userSlice.js";
import TempChat from "./reducer/chat/TempSlice.js";
import sendRequestSlice from "./reducer/chat/sendRequestSlice.js";
import chatCompletSlice from "./reducer/chat/chatCompletSlice.js";
import ChatAlertSlice from "./reducer/chat/ChatAlertSlice.js";
import lalkitabSlice from './reducer/astrology-api/lalkitabSlice.js';
import formInputReducer from './reducer/formInput/formInputSlice.js';
import CallingSlice from './reducer/Calling/CallingSlice.js';
import CallingResponse from "./reducer/Calling/CallingResponse.js";
import BookingReducer from "./reducer/Booking/BookingReducer.js";
import PaymentSlice from "./reducer/Booking/PaymentSlice.js";
import intakeStoreSlice from "./reducer/auth/intakeStoreSlice.js";
import UserFollowSlice from "./reducer/astrologer/UserFollowSlice.js";
import getFollowHistory from "./reducer/astrologer/getFollowHistory.js";
import callCompletSlice from "./reducer/Calling/callCompletSlice.js";
import phonecallSlice from "./reducer/Calling/phonecallSlice.js";

import rootSaga from "./saga";


const rootReducer = combineReducers({
  auth: authSlice,
  astrologerReducer: astrologerSlice,
  intake: intakeSlice,
  packrecharge: packSlice,
  recharge_payment: rechargeSlice,
  getuserDetail: userSlice,
  temp_chat: TempChat,
  send_request_chat: sendRequestSlice,
  chat_completed: chatCompletSlice,
  chatAlert: ChatAlertSlice,
  formInput: formInputReducer,
  lalkitab: lalkitabSlice,
  callingreducer: CallingSlice,
  callingresponse: CallingResponse,
  bookingserver: BookingReducer,
  payment: PaymentSlice,
  intakefrom: intakeStoreSlice,
  followastrologer: UserFollowSlice,
  getfollowhistory: getFollowHistory,
  call_completed: callCompletSlice,
  phonecall: phonecallSlice
});


const persistConfig = {
  key: "root",
  storage,
  whitelist: ["astrologerReducer", "auth", "getuserDetail"],


};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: false,
    }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export const persistor = persistStore(store);
