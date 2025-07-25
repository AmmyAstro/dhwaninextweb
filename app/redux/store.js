'use client';

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';
import { createWhitelistFilter } from 'redux-persist-transform-filter'; // 👈 add this

// ✅ Slices
import authSlice from './reducer/auth/authSlice';
import astrologerSlice from './reducer/astrologer/astrlogerSlice';
import intakeSlice from './reducer/auth/intakeSlice';
import packSlice from './reducer/payment/packSlice';
import rechargeSlice from './reducer/payment/rechargeSlice.js';
import userSlice from './reducer/auth/userSlice.js';
import TempChat from './reducer/chat/TempSlice.js';
import sendRequestSlice from './reducer/chat/sendRequestSlice.js';
import chatCompletSlice from "./reducer/chat/chatCompletSlice.js";
import lalkitabSlice from './reducer/astrology-api/lalkitabSlice.js';
import kundliSlice from './reducer/astrology-api/kundliSlice';
import formSlice from './services/formSlice';
import { astrologyApi } from './services/astrologyAPI';
import rootSaga from './saga';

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
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(
      sagaMiddleware,
      astrologyApi.middleware
    ),
});

sagaMiddleware.run(rootSaga);
export const persistor = persistStore(store);
