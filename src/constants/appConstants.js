export const BASE_URL =
  import.meta.env.VITE_BASE_URL || 'https://airbnbnew.cybersoft.edu.vn';

export const TOKEN_CYBERSOFT = import.meta.env.VITE_TOKEN_CYBERSOFT || '';

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  USER_INFO: 'userInfo',
  THEME: 'airbnbTheme',
};

export const USER_ROLES = {
  ADMIN: 'ADMIN',
  USER: 'USER',
};

export const DEFAULT_PAGE_SIZE = 8;

export const DEFAULT_ADMIN_PAGE_SIZE = 10;
