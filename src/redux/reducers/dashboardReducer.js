import { createSlice } from '@reduxjs/toolkit';
import { callApi } from '../thunkHelpers';

const initialState = {
  users: [],
  locations: [],
  rooms: [],
  bookings: [],
  isLoading: true,
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboardReducer',
  initialState,
  reducers: {
    setDashboardLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setDashboardData: (state, action) => {
      Object.assign(state, action.payload, { isLoading: false, error: null });
    },
    setDashboardError: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const { setDashboardLoading, setDashboardData, setDashboardError } = dashboardSlice.actions;

export default dashboardSlice.reducer;

const DASHBOARD_SOURCES = {
  users: '/api/users',
  locations: '/api/vi-tri',
  rooms: '/api/phong-thue',
  bookings: '/api/dat-phong',
};

export const getDashboardDataThunk = (signal) => async (dispatch) => {
  dispatch(setDashboardLoading(true));

  const entries = Object.entries(DASHBOARD_SOURCES);
  const results = await Promise.all(
    entries.map(([, url]) =>
      callApi({ url, signal, skipLoading: true }, 'Không thể tải dữ liệu tổng quan.'),
    ),
  );

  if (results.some((result) => result.cancelled)) return { ok: false, cancelled: true };

  const failed = results.find((result) => !result.ok);
  if (failed) {
    dispatch(setDashboardError(failed.message));
    return failed;
  }

  dispatch(
    setDashboardData(
      Object.fromEntries(entries.map(([key], index) => [key, results[index].content || []])),
    ),
  );
  return { ok: true };
};
