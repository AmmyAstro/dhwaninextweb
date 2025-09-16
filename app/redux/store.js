"use client";
import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import rootSaga from "./saga";

import { astrologyApi } from "./services/astrologyAPI";

// slices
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

// ammy import for redux state 
import daUserFormReducer from './services/daUserFormSlice';
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; 

const persistConfig = {
  key: "daUserForm",
  storage,
  whitelist: ["name", "day", "month", "year", "hour", "min", "lat", "lon", "tzone", "birthplace"], 
};

const persistedReducer = persistReducer(persistConfig, daUserFormReducer);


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

    daUserForm: persistedReducer, 

    [astrologyApi.reducerPath]: astrologyApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: true,
      serializableCheck: false,
    }).concat(sagaMiddleware, astrologyApi.middleware),
});

sagaMiddleware.run(rootSaga);

export const persistor = persistStore(store);
