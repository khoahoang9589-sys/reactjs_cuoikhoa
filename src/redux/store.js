import { configureStore } from '@reduxjs/toolkit';
import authReducer from './reducers/authReducer';
import binhLuanReducer from './reducers/binhLuanReducer';
import dashboardReducer from './reducers/dashboardReducer';
import datPhongReducer from './reducers/datPhongReducer';
import nguoiDungReducer from './reducers/nguoiDungReducer';
import phongReducer from './reducers/phongReducer';
import viTriReducer from './reducers/viTriReducer';

export const store = configureStore({
  reducer: {
    authReducer,
    viTriReducer,
    phongReducer,
    datPhongReducer,
    nguoiDungReducer,
    binhLuanReducer,
    dashboardReducer,
  },
});
