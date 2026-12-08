import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { DEFAULT_PAGE_SIZE } from '../../constants/appConstants';
import http, { extractApiErrorMessage } from '../../middlewares/http';
import { callApi, saveEntity } from '../thunkHelpers';

const initialState = {
  locations: [],
  allLocations: [],
  selectedLocation: null,
  pageIndex: 1,
  pageSize: DEFAULT_PAGE_SIZE,
  totalRow: 0,
  keyword: '',
  isLoading: false,
  error: null,
};

const viTriSlice = createSlice({
  name: 'viTriReducer',
  initialState,
  reducers: {
    setViTriLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setViTriPage: (state, action) => {
      const { data, pageIndex, pageSize, totalRow, keywords } = action.payload;
      state.locations = Array.isArray(data) ? data : [];
      state.pageIndex = pageIndex ?? 1;
      state.pageSize = pageSize ?? DEFAULT_PAGE_SIZE;
      state.totalRow = totalRow ?? 0;
      if (keywords !== undefined) {
        state.keyword = keywords ?? '';
      }
      state.isLoading = false;
      state.error = null;
    },
    setAllLocations: (state, action) => {
      state.allLocations = Array.isArray(action.payload) ? action.payload : [];
    },
    setSelectedLocation: (state, action) => {
      state.selectedLocation = action.payload;
    },
    setViTriKeyword: (state, action) => {
      state.keyword = action.payload;
    },
    setViTriError: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearViTriError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setViTriLoading,
  setViTriPage,
  setAllLocations,
  setSelectedLocation,
  setViTriKeyword,
  setViTriError,
  clearViTriError,
} = viTriSlice.actions;

export default viTriSlice.reducer;

export const getViTriPhanTrangThunk =
  ({ pageIndex = 1, pageSize = DEFAULT_PAGE_SIZE, keyword = '' } = {}, signal) =>
  async (dispatch) => {
    dispatch(setViTriLoading(true));
    dispatch(clearViTriError());

    try {
      const params = { pageIndex, pageSize };
      if (keyword && keyword.trim()) {
        params.keyword = keyword.trim();
      }

      const response = await http.get('/api/vi-tri/phan-trang-tim-kiem', {
        params,
        signal,
      });

      const content = response.data?.content || {};
      dispatch(
        setViTriPage({
          data: content.data || [],
          pageIndex: content.pageIndex || pageIndex,
          pageSize: content.pageSize || pageSize,
          totalRow: content.totalRow ?? 0,
          keywords: keyword,
        }),
      );
      return { ok: true, content };
    } catch (err) {
      if (axios.isCancel(err)) return { ok: false, cancelled: true };
      const msg = extractApiErrorMessage(err, 'Không thể tải danh sách vị trí.');
      dispatch(setViTriError(msg));
      return { ok: false, message: msg };
    }
  };

export const getAllViTriThunk = (signal) => async (dispatch) => {
  try {
    const response = await http.get('/api/vi-tri', { signal, skipLoading: true });
    dispatch(setAllLocations(response.data?.content || []));
    return { ok: true, data: response.data?.content || [] };
  } catch (err) {
    if (axios.isCancel(err)) return { ok: false, cancelled: true };
    return { ok: false, message: extractApiErrorMessage(err) };
  }
};

export const getViTriByIdThunk = (id, signal) => async (dispatch) => {
  const result = await callApi(
    { url: `/api/vi-tri/${id}`, signal, skipLoading: true },
    'Không tìm thấy vị trí.',
  );
  if (result.ok) dispatch(setSelectedLocation(result.content));
  return result;
};

export const saveViTriThunk =
  ({ id, values, imageFile }) =>
  () =>
    saveEntity({
      id,
      baseUrl: '/api/vi-tri',
      values,
      imageUpload: {
        file: imageFile,
        url: '/api/vi-tri/upload-hinh-vitri',
        param: 'maViTri',
      },
      messages: { save: 'Không thể lưu vị trí.', upload: 'tải ảnh vị trí thất bại.' },
    });

export const deleteViTriThunk = (id) => () =>
  callApi({ method: 'delete', url: `/api/vi-tri/${id}` }, 'Không thể xóa vị trí.');
