import { call, put, takeEvery } from "redux-saga/effects";
import { API_ENDPOINTS } from "../../config/apiConfig";
import axios from "axios";
import {
  sendPaymentDetail,
  PaymentAddSuccess,
  PaymentDetailFail,
} from "../../reducer/payment/rechargeSlice";
import { localStorageHelper } from "../../../../src/helpers/localStorageHelper";

const sendPayment_Detail = async (payload) => {
  const token = localStorageHelper.getItem("access_token");
const headers = {
   Authorization: `${token}`
  };
return await axios.post(API_ENDPOINTS.PAYMENT_DETAIL, payload, { headers });
};
function* paymentDetails(action) {
  try {
    const response = yield call(sendPayment_Detail, action.payload);

    console.log("res",response);

    if (response?.data?.success) {
      yield put(
        PaymentAddSuccess({
          response: {
            data: response.data,
            status: response.status,
            headers: { ...response.headers },
            status: response?.data?.success,
          },
        })
      );
    } else {
      yield put(PaymentDetailFail({ response }));
    }
  } catch (error) {
    console.error("Payment Details Error:", error);
    yield put(PaymentDetailFail(error));
  }
}

export default function* paymentdetailSaga() {
  yield takeEvery(sendPaymentDetail.type, paymentDetails);
}
