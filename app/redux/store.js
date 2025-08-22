"use client";
import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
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
import formInputReducer from './reducer/formInput/formInputSlice.js';
import CallingSlice from './reducer/Calling/CallingSlice.js'
import CallingResponse from "./reducer/Calling/CallingResponse.js";

// ✅ Create Saga Middleware
const sagaMiddleware = createSagaMiddleware();

// ✅ Filter: persist only getBirthDetails
const astrologyFilter = createWhitelistFilter(
  astrologyApi.reducerPath,
  ['mutations.getBirthDetails']
);

// ✅ Persist config
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['form', astrologyApi.reducerPath],
  transforms: [astrologyFilter], // 👈 Add the filter here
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
  lalkitab: lalkitabSlice,
  kundliSlice: kundliSlice,
  form: formSlice,
  [astrologyApi.reducerPath]: astrologyApi.reducer,
});

// ✅ Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// ✅ Store setup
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
    callingresponse:CallingResponse

  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(
      sagaMiddleware,
      astrologyApi.middleware
    ),
});

sagaMiddleware.run(rootSaga);
