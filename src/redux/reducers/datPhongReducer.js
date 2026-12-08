import { createSlice } from '@reduxjs/toolkit';
import { callApi } from '../thunkHelpers';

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

const fetchInto = async (dispatch, config, message, onSuccess) => {
  dispatch(setDatPhongLoading(true));
  const result = await callApi(config, message);

  if (result.ok) {
    dispatch(onSuccess(result.content));
  } else if (!result.cancelled) {
    dispatch(setDatPhongError(result.message));
  }
  return result;
};

export const getAllBookingsThunk =
  (signal, { skipLoading = false } = {}) =>
  (dispatch) =>
    fetchInto(
      dispatch,
      { url: '/api/dat-phong', signal, skipLoading },
      'Không thể tải danh sách đặt phòng.',
      setBookings,
    );

export const getBookingsByUserThunk = (maNguoiDung, signal) => (dispatch) =>
  fetchInto(
    dispatch,
    { url: `/api/dat-phong/lay-theo-nguoi-dung/${maNguoiDung}`, signal },
    'Không thể tải lịch sử đặt phòng.',
    setUserBookings,
  );

export const saveBookingThunk =
  ({ id, values }) =>
  () =>
    callApi(
      {
        method: id ? 'put' : 'post',
        url: id ? `/api/dat-phong/${id}` : '/api/dat-phong',
        data: values,
      },
      'Không thể lưu thông tin đặt phòng.',
    );

export const deleteBookingThunk = (id) => () =>
  callApi({ method: 'delete', url: `/api/dat-phong/${id}` }, 'Không thể hủy đặt phòng.');
