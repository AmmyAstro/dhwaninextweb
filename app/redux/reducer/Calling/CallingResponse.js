import { createSlice } from "@reduxjs/toolkit";




const CallingResponse = createSlice({
 name: 'callingresponse',
  initialState: {
    loadingcalling: false,
    callstatus: null,
    error: null,
  },
    reducers: {
        getCallingRequest: (state) => {
            state.loading = true;
        },
        getCallingResponse: (state, action) => {

            state.loadingcalling = false;
            state.callstatus = action.payload;
        },
        getCallingResFail: (state,action) => {
            state.loadingcalling = false;
            state.callstatus = action.payload;
        }


    }

})
export const { getCallingRequest, getCallingResponse, getCallingResFail } = CallingResponse.actions;
export default CallingResponse.reducer;
