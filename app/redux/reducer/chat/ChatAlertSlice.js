import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  astrologerData: [],
  code: null,
};

const ChatAlertSlice = createSlice({
  name: "chatAlert",
  initialState,
  reducers: {
    setChatAlertLoading: (state, action) => {
      state.loading = true;
    },
    setChatAlertData: (state, action) => {
      state.loading = false;
      state.astrologerData = action.payload;
      state.code = 200;
    },
    resetChatAlertData: (state) => {
      state.loading = false;
      state.code = null;
    },
  },
});

export const { setChatAlertLoading, setChatAlertData, resetChatAlertData } =
  ChatAlertSlice.actions;
export default ChatAlertSlice.reducer;
