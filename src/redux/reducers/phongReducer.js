import { createSlice } from '@reduxjs/toolkit';
import {
  buildPageParams,
  callApi,
  emptyPage,
  normalizePage,
  saveEntity,
} from '../thunkHelpers';

const initialState = {
  rooms: [],
  allRooms: [],
  roomDetail: null,
  page: emptyPage,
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
    setAllRooms: (state, action) => {
      state.allRooms = Array.isArray(action.payload) ? action.payload : [];
    },
    setRoomDetail: (state, action) => {
      state.roomDetail = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setRoomPage: (state, action) => {
      state.page = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setPhongError: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const {
  setPhongLoading,
  setRooms,
  setAllRooms,
  setRoomDetail,
  setRoomPage,
  setPhongError,
} = phongSlice.actions;

export default phongSlice.reducer;

const fetchInto = async (dispatch, config, message, onSuccess) => {
  dispatch(setPhongLoading(true));
  const result = await callApi(config, message);

  if (result.ok) {
    dispatch(onSuccess(result.content));
  } else if (!result.cancelled) {
    dispatch(setPhongError(result.message));
  }
  return result;
};

export const getRoomsByLocationThunk = (maViTri, signal) => (dispatch) =>
  fetchInto(
    dispatch,
    { url: '/api/phong-thue/lay-phong-theo-vi-tri', params: { maViTri }, signal },
    'Không thể tải danh sách phòng.',
    setRooms,
  );

export const getRoomDetailThunk = (id, signal) => async (dispatch) => {
  dispatch(setRoomDetail(null));
  return fetchInto(
    dispatch,
    { url: `/api/phong-thue/${id}`, signal },
    'Không tìm thấy thông tin phòng.',
    setRoomDetail,
  );
};

export const getRoomPageThunk = (query, signal) => (dispatch) =>
  fetchInto(
    dispatch,
    { url: '/api/phong-thue/phan-trang-tim-kiem', params: buildPageParams(query), signal },
    'Không thể tải danh sách phòng.',
    (content) => setRoomPage(normalizePage(content, query)),
  );

export const getAllRoomsThunk = (signal) => async (dispatch) => {
  const result = await callApi(
    { url: '/api/phong-thue', signal, skipLoading: true },
    'Không thể tải danh sách phòng.',
  );
  if (result.ok) dispatch(setAllRooms(result.content));
  return result;
};

export const saveRoomThunk =
  ({ id, values, imageFile }) =>
  () =>
    saveEntity({
      id,
      baseUrl: '/api/phong-thue',
      values,
      imageUpload: { file: imageFile, url: '/api/phong-thue/upload-hinh-phong', param: 'maPhong' },
      messages: { save: 'Không thể lưu phòng.', upload: 'tải ảnh phòng thất bại.' },
    });

export const deleteRoomThunk = (id) => () =>
  callApi({ method: 'delete', url: `/api/phong-thue/${id}` }, 'Không thể xóa phòng.');
