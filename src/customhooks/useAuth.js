import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { USER_ROLES } from '../constants/appConstants';
import {
  clearAuthError,
  logoutThunk,
  signinThunk,
  signupThunk,
} from '../redux/reducers/authReducer';

const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, isLoading, error } = useSelector((state) => state.authReducer);

  const isAuthenticated = Boolean(token && user);
  const isAdmin = String(user?.role || '').toUpperCase() === USER_ROLES.ADMIN;

  const signin = useCallback((credentials) => dispatch(signinThunk(credentials)), [dispatch]);
  const signup = useCallback((payload) => dispatch(signupThunk(payload)), [dispatch]);
  const logout = useCallback(() => dispatch(logoutThunk()), [dispatch]);
  const clearError = useCallback(() => dispatch(clearAuthError()), [dispatch]);

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    isLoading,
    error,
    signin,
    signup,
    logout,
    clearError,
  };
};

export default useAuth;
