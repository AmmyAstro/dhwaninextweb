import { call, put, takeEvery } from "redux-saga/effects";
import { API_ENDPOINTS, getAuthHeaders } from "../../config/apiConfig";
import axios from "axios";
import {  
    sendRequestChat,
    chatCompleted,
    chatCompletedFail,
    chatCodeReset
 } from "../../reducer/chat/chatCompletSlice";




const apichat = (payload) =>{
    const token = getAuthHeaders();
    const headers = {
      Authorization: `${token}`,
    };
 
    return axios.post(API_ENDPOINTS.COMPLETED_CHAT,payload,{headers})

}

function* CompletedChat(action){
   try {
    const response=yield call(apichat,action.payload);
    console.log("dddssss",response?.data);
    if(response?.data.status){
        yield put(chatCompleted(response?.data));
    }else{
        yield put(chatCompletedFail(response?.data))
    }
    
   } catch (error) {
    console.log("ddd",error.message);
    yield put(chatCompletedFail(error?.message))
   }


}



export default function* completedchatSaga(){

    yield takeEvery(sendRequestChat.type,CompletedChat);

}