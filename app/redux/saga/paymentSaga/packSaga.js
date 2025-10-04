import axios from "axios";
import { call, put, takeEvery, takeLatest } from "redux-saga/effects";
import { API_ENDPOINTS } from "../../config/apiConfig";
import { fetchPack, fetchPackFail, fetchPackSucess } from "../../reducer/payment/packSlice";


const packData = (payload) => {

    return axios.get(API_ENDPOINTS.RECHARGE_PACKAGE);

}



function* RechargePack() {
    try {
        const response = yield call(packData);

        console.log("Axax",response);

        yield put(fetchPackSucess(response.data))

    } catch (error) {

        yield put(fetchPackFail(error))

    }
}



export default function* packSaga() {
    yield takeLatest(fetchPack.type, RechargePack);
}






