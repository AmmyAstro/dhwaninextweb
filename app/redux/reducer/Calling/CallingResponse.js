import { createSlice } from "@reduxjs/toolkit";



const initialState = {
    loading: false,
    response: []
}

const CallingResponse = createSlice({
    name: 'callingresponse',
    initialState,
    reducers: {
        getCallingRequest: (state) => {
            state.loading = true;
        },
        getCallingResponse: (state, action) => {

            state.loading = false;
            state.response = action.payload;
        },
        getCallingResFail: (state,action) => {
            state.loading = false;
            state.response = action.payload;
        }


    }

})
export const { getCallingRequest, getCallingResponse, getCallingResFail } = CallingResponse.actions;
export default CallingResponse.reducer;
