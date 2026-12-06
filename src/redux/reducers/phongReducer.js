import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  rooms: [],
  roomDetail: null,
  isLoading: false,
  error: null,
};

const phongSlice = createSlice({
  name: 'phongReducer',
  initialState,
  reducers: {
    setPhongLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setRooms: (state, action) => {
      state.rooms = Array.isArray(action.payload) ? action.payload : [];
      state.isLoading = false;
      state.error = null;
    },
    setRoomDetail: (state, action) => {
      state.roomDetail = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setPhongError: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const { setPhongLoading, setRooms, setRoomDetail, setPhongError } = phongSlice.actions;

export default phongSlice.reducer;
