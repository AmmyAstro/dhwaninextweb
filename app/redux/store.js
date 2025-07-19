'use client';

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';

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
// Import the form slice for form state management
import formSlice from './services/formSlice';
import { astrologyApi } from './services/astrologyAPI';
import rootSaga from './saga';


// ✅ Create Saga Middleware
const sagaMiddleware = createSagaMiddleware();

// ✅ Persist config
const persistConfig = {
  key: 'root',
  storage,
 whitelist: ['form', astrologyApi.reducerPath], 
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

// ✅ Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// ✅ Final store setup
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
