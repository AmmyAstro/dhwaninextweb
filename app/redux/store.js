"use client";
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { createWhitelistFilter } from "redux-persist-transform-filter";

import authSlice from "./reducer/auth/authSlice";
import rootSaga from "./saga";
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
import daUserFormReducer from '@/app/redux/services/daUserFormSlice.js';
import CallingSlice from './reducer/Calling/CallingSlice.js'
import CallingResponse from "./reducer/Calling/CallingResponse.js";
import BookingReducer from "./reducer/Booking/BookingReducer.js";
import PaymentSlice from "./reducer/Booking/PaymentSlice.js";

// agar tum API slice use kar rahe ho
import { astrologyApi } from "./services/astrologyAPI";

// ✅ Create Saga Middleware
const sagaMiddleware = createSagaMiddleware();

// ✅ Filter: persist only getBirthDetails
const astrologyFilter = createWhitelistFilter(
  astrologyApi.reducerPath,
  ['mutations.getBirthDetails']
);

// ✅ Persist config
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["daUserForm", astrologyApi.reducerPath], 
  transforms: [astrologyFilter],
};

// ✅ Combine reducers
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

  // rtk vala amrender 
  daUserForm: daUserFormReducer,

  lalkitab: lalkitabSlice,
  callingreducer: CallingSlice,
  callingresponse: CallingResponse,
  bookingserver: BookingReducer,
  payment: PaymentSlice,
  [astrologyApi.reducerPath]: astrologyApi.reducer,
});

// ✅ Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// ✅ Store setup
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(sagaMiddleware, astrologyApi.middleware),
});

// ✅ Persistor export
export const persistor = persistStore(store);

// ✅ Run saga
sagaMiddleware.run(rootSaga);
