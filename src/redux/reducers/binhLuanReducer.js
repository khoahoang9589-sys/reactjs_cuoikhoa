import { createSlice } from '@reduxjs/toolkit';
import { callApi } from '../thunkHelpers';

const initialState = {
  comments: [],
  isLoading: false,
  error: null,
};

const binhLuanSlice = createSlice({
  name: 'binhLuanReducer',
  initialState,
  reducers: {
    setBinhLuanLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setComments: (state, action) => {
      state.comments = Array.isArray(action.payload) ? action.payload : [];
      state.isLoading = false;
      state.error = null;
    },
    setBinhLuanError: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const { setBinhLuanLoading, setComments, setBinhLuanError } = binhLuanSlice.actions;

export default binhLuanSlice.reducer;

export const getCommentsByRoomThunk =
  (maPhong, signal, { skipLoading = false } = {}) =>
  async (dispatch) => {
    dispatch(setBinhLuanLoading(true));
    const result = await callApi(
      { url: `/api/binh-luan/lay-binh-luan-theo-phong/${maPhong}`, signal, skipLoading },
      'Không thể tải bình luận.',
    );

    if (result.ok) {
      dispatch(setComments(result.content));
    } else if (!result.cancelled) {
      dispatch(setBinhLuanError(result.message));
    }
    return result;
  };

export const createCommentThunk = (values) => () =>
  callApi({ method: 'post', url: '/api/binh-luan', data: values }, 'Không thể gửi bình luận.');

export const deleteCommentThunk = (id) => () =>
  callApi({ method: 'delete', url: `/api/binh-luan/${id}` }, 'Không thể xóa bình luận.');
