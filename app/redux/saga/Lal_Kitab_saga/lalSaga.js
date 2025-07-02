import { all, call, put,takeLatest } from 'redux-saga/effects';
import { submitFormSaga, submitFormSuccess, submitFormFailure } from '../reducer/formInput/formInputSlice';
import axios from 'axios';

function* handleFormSubmit(action) {
  try {
    const res = yield call(axios.post, '/api/submitForm', action.payload, {
      headers: { 'Content-Type': 'application/json' },
    });

    const data = res.data;

    if (data.success) {
      yield put(submitFormSuccess(action.payload));
      if (typeof window !== 'undefined') {
        window.location.href = `/formpage/formresult/${action.payload.slug}`;   
      }
    } else {
      throw new Error('Submission failed');
    }
  } catch (err) {
    yield put(submitFormFailure(err.message));
  }
}

function* watchFormSubmit() {   
  yield takeLatest(submitFormSaga.type, handleFormSubmit);
}  

export default function* rootSaga() {
  yield all([
    watchFormSubmit(),
  ]);
}