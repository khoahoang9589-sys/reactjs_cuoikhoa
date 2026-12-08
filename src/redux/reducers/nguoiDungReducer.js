import { createSlice } from '@reduxjs/toolkit';
import {
  buildPageParams,
  callApi,
  emptyPage,
  normalizePage,
  uploadFile,
} from '../thunkHelpers';

const initialState = {
  users: [],
  allUsers: [],
  selectedUser: null,
  page: emptyPage,
  isLoading: false,
  error: null,
};

const nguoiDungSlice = createSlice({
  name: 'nguoiDungReducer',
  initialState,
  reducers: {
    setNguoiDungLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setUsers: (state, action) => {
      state.users = Array.isArray(action.payload) ? action.payload : [];
      state.isLoading = false;
      state.error = null;
    },
    setAllUsers: (state, action) => {
      state.allUsers = Array.isArray(action.payload) ? action.payload : [];
    },
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setUserPage: (state, action) => {
      state.page = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setNguoiDungError: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const {
  setNguoiDungLoading,
  setUsers,
  setAllUsers,
  setSelectedUser,
  setUserPage,
  setNguoiDungError,
} = nguoiDungSlice.actions;

export default nguoiDungSlice.reducer;

export const getUserPageThunk = (query, signal) => async (dispatch) => {
  dispatch(setNguoiDungLoading(true));
  const result = await callApi(
    { url: '/api/users/phan-trang-tim-kiem', params: buildPageParams(query), signal },
    'Không thể tải danh sách người dùng.',
  );

  if (result.ok) {
    dispatch(setUserPage(normalizePage(result.content, query)));
  } else if (!result.cancelled) {
    dispatch(setNguoiDungError(result.message));
  }
  return result;
};

export const getAllUsersThunk = (signal) => async (dispatch) => {
  const result = await callApi(
    { url: '/api/users', signal, skipLoading: true },
    'Không thể tải danh sách người dùng.',
  );
  if (result.ok) dispatch(setAllUsers(result.content));
  return result;
};

export const getUserByIdThunk = (id, signal) => async (dispatch) => {
  const result = await callApi(
    { url: `/api/users/${id}`, signal },
    'Không thể tải thông tin người dùng.',
  );
  if (result.ok) dispatch(setSelectedUser(result.content));
  return result;
};

export const saveUserThunk =
  ({ id, values }) =>
  () =>
    callApi(
      {
        method: id ? 'put' : 'post',
        url: id ? `/api/users/${id}` : '/api/users',
        data: values,
      },
      'Không thể lưu thông tin người dùng.',
    );

export const deleteUserThunk = (id) => () =>
  callApi({ method: 'delete', url: '/api/users', params: { id } }, 'Không thể xóa người dùng.');

export const uploadAvatarThunk = (file) => () =>
  uploadFile('/api/users/upload-avatar', undefined, file, 'Không thể tải ảnh đại diện lên.');
