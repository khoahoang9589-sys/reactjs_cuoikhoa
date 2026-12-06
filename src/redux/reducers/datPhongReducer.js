import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  bookings: [],
  userBookings: [],
  isLoading: false,
  error: null,
};

const datPhongSlice = createSlice({
  name: 'datPhongReducer',
  initialState,
  reducers: {
    setDatPhongLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setBookings: (state, action) => {
      state.bookings = Array.isArray(action.payload) ? action.payload : [];
      state.isLoading = false;
      state.error = null;
    },
    setUserBookings: (state, action) => {
      state.userBookings = Array.isArray(action.payload) ? action.payload : [];
      state.isLoading = false;
      state.error = null;
    },
    setDatPhongError: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const { setDatPhongLoading, setBookings, setUserBookings, setDatPhongError } =
  datPhongSlice.actions;

export default datPhongSlice.reducer;
