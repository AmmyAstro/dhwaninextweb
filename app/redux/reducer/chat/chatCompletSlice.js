import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  error: [],
  responseData: [],
  chatCode: null,
};
const chatCompletSlice = createSlice({
  name: "chat_completed",
  initialState,
  reducers: {
    sendRequestChat: (state) => {
      state.loading = true;
    },
    sendRequestChat: (state, action) => {
      state.loading = false;
      state.responseData = action.payload;
      state.chatCode = 200;
    },
    chatCompletedFail: (action, state) => {
      state.loading = false;
      state.responseData = action.payload;
    },
    chatCodeReset: (action, state) => {
      state.loading = false;
      state.chatCode = null;
    },
  },
});

export const {
  sendRequestChat,
  chatCompleted,
  chatCompletedFail,
  chatCodeReset,
} = chatCompletSlice.actions;
export default chatCompletSlice.reducer;
