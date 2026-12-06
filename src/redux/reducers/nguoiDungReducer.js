import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [],
  selectedUser: null,
  totalRow: 0,
  pageIndex: 1,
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
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setNguoiDungError: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const { setNguoiDungLoading, setUsers, setSelectedUser, setNguoiDungError } =
  nguoiDungSlice.actions;

export default nguoiDungSlice.reducer;
