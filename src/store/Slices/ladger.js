import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BACKEND_URL } from "../constants";

const ladgerSlice = createSlice({
  name: "ladger",
  initialState: {
    loading: false,
    ladger: [],
    error: null,
    message: null,
  },
  reducers: {
    getLadgerRequest(state) {
      state.loading = true;
      state.ladger = [];
      state.error = null;
    },
    getLadgerSuccess(state, action) {
      state.loading = false;
      state.ladger = action.payload;
      state.error = null;
    },
    getLadgerFailed(state, action) {
      state.loading = false;
      state.ladger = state.ladger;
      state.error = action.payload;
    },
    clearAllErrors(state) {
      state.error = null;
    },
  },
});

export const getAvatar = () => {
  return async (dispatch) => {
    dispatch(ladgerSlice.actions.getAvatarRequest());

    try {
      const { data } = await axios.get(
        `${BACKEND_URL}?controller=avatar&action=getAvatar`,
        {
          withCredentials: true,
        }
      );
      console.log("Avatar", data);
      dispatch(
        ladgerSlice.actions.getAvatarSuccess(data.avatarInfo.avatar_url)
      );
      dispatch(ladgerSlice.actions.clearAllErrors());
    } catch (error) {
      dispatch(
        ladgerSlice.actions.getAvatarFailed(error.response?.data?.message)
      );
    }
  };
};

export const avatarAction = ladgerSlice.actions;
export default ladgerSlice.reducer;
