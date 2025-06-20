import axios from "axios";
import { API_ENDPOINTS } from "../../config/apiConfig.js";
import { call, put, takeLatest } from "redux-saga/effects";
import { fetchIntakeRequest,fetchIntakeSuccess,fetchIntakeFailure } from "../../reducer/auth/intakeSlice";

  const intakeData = (payload) => { 

        return axios.get(API_ENDPOINTS.CUSTOMER_INTAKE_DATA, payload);
    };


    function* fetchCustomerIntakeDataWorker(action) {
        try {
            const response = yield call(intakeData, action.payload);
            console.log("Response from intake data API:", response);
           
                yield put(fetchIntakeSuccess(response.data));
            
        } catch (error) {
            console.error("Error fetching intake data:", error);
            yield put(fetchIntakeFailure(error.message || "Failed to fetch intake data"));
        }
    }

    export default function* intakeSaga() {
        yield takeLatest(fetchIntakeRequest.type, fetchCustomerIntakeDataWorker);
    }
    

