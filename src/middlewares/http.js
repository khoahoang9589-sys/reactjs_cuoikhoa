import axios from 'axios';
import { BASE_URL, STORAGE_KEYS, TOKEN_CYBERSOFT } from '../constants/appConstants';
import { history } from '../routes/history';

const dispatchGlobalEvent = (eventName) => {
  window.dispatchEvent(new Event(eventName));
};

export const extractApiErrorMessage = (err, fallback = 'Đã xảy ra lỗi khi gọi API.') => {
  if (err?.response?.data) {
    const { content, message } = err.response.data;
    if (typeof content === 'string' && content.trim()) return content;
    if (typeof message === 'string' && message.trim()) return message;
  }
  if (typeof err?.userMessage === 'string' && err.userMessage.trim()) {
    return err.userMessage;
  }
  return err?.message || fallback;
};

const http = axios.create({
  baseURL: BASE_URL,
  timeout: 20000,
});

http.interceptors.request.use(
  (config) => {
    if (!config.skipLoading) {
      dispatchGlobalEvent('api-request-start');
    }

    const accessToken = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    if (accessToken) {
      config.headers.set('token', accessToken);
    }
    if (TOKEN_CYBERSOFT) {
      config.headers.set('tokenCybersoft', TOKEN_CYBERSOFT);
    }

    return config;
  },
  (error) => {
    dispatchGlobalEvent('api-request-end');
    return Promise.reject(error);
  },
);

http.interceptors.response.use(
  (response) => {
    if (!response.config?.skipLoading) {
      dispatchGlobalEvent('api-request-end');
    }
    return response;
  },
  (error) => {
    if (!error.config?.skipLoading) {
      dispatchGlobalEvent('api-request-end');
    }

    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    if (error.response) {
      const { status } = error.response;

      if (status === 401) {
        localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER_INFO);
        dispatchGlobalEvent('auth-session-expired');

        if (history.location.pathname !== '/dang-nhap') {
          history.push('/dang-nhap');
        }
      } else if (status === 403 && history.location.pathname !== '/403') {
        history.push('/403');
      }

      error.userMessage = extractApiErrorMessage(error);
    } else if (error.request) {
      error.userMessage = 'Máy chủ không phản hồi. Vui lòng kiểm tra kết nối mạng.';
    } else {
      error.userMessage = 'Không thể khởi tạo yêu cầu kết nối.';
    }

    return Promise.reject(error);
  },
);

export default http;
