import axios from "axios";
import { call,put,takeLatest } from "redux-saga/effects";
import  { API_ENDPOINTS, getAuthHeaders } from "../../config/apiConfig";
import { getHistoryRequest,getFetchHistory,getFetchHistoryFail } from "../../reducer/astrologer/getFollowHistory";





const apiData = (payload) => {
 
    const token = getAuthHeaders();
    const headers = {
        Authorization: `${token}`
    };


return axios.get(API_ENDPOINTS.AstrologerFollowHistory, payload, { headers })




}


function* getHistory(action){

    console.log("dd",action.payload);
 try {
    const res= yield call(apiData,action.payload);

    console.log('sadas',res);
      yield put (getFetchHistory(res?.data));
     } catch (error) {

        console.log("asdas",error.message);
    yield put(getFetchHistoryFail(error.message));
    
 }


}


export default function* GetHistory (){
    yield takeLatest(getHistoryRequest.type,getHistory);

}




