import { createSlice } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '../../constants/appConstants';
import http, { extractApiErrorMessage } from '../../middlewares/http';

const loadStoredUser = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_INFO);
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem(STORAGE_KEYS.USER_INFO);
    return null;
  }
};

const initialState = {
  user: loadStoredUser(),
  token: localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) || null,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'authReducer',
  initialState,
  reducers: {
    setAuthLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setAuthSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isLoading = false;
      state.error = null;
    },
    setAuthError: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    updateUserProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(state.user));
    },
    logoutSuccess: (state) => {
      state.user = null;
      state.token = null;
      state.isLoading = false;
      state.error = null;
    },
  },
});

export const {
  setAuthLoading,
  setAuthSuccess,
  setAuthError,
  clearAuthError,
  updateUserProfile,
  logoutSuccess,
} = authSlice.actions;

export default authSlice.reducer;

export const signinThunk = (credentials) => async (dispatch) => {
  dispatch(setAuthLoading(true));
  dispatch(clearAuthError());

  try {
    const response = await http.post('/api/auth/signin', credentials);
    const content = response.data?.content || {};
    const { user, token } = content;

    if (!token || !user) {
      const msg = 'Phản hồi đăng nhập không hợp lệ từ máy chủ.';
      dispatch(setAuthError(msg));
      return { ok: false, message: msg };
    }

    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(user));

    dispatch(setAuthSuccess({ user, token }));
    return { ok: true, user, token };
  } catch (err) {
    const msg = extractApiErrorMessage(err, 'Email hoặc mật khẩu không đúng.');
    dispatch(setAuthError(msg));
    return { ok: false, message: msg };
  }
};

export const signupThunk = (userData) => async (dispatch) => {
  dispatch(setAuthLoading(true));
  dispatch(clearAuthError());

  try {
    const response = await http.post('/api/auth/signup', userData);
    dispatch(setAuthLoading(false));
    return { ok: true, data: response.data?.content };
  } catch (err) {
    const msg = extractApiErrorMessage(err, 'Đăng ký tài khoản thất bại.');
    dispatch(setAuthError(msg));
    return { ok: false, message: msg };
  }
};

export const logoutThunk = () => (dispatch) => {
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER_INFO);
  dispatch(logoutSuccess());
};
