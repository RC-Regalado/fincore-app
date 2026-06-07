import axios from 'axios';
import { Configuration } from './generated';
import { clearSession, getStoredToken } from '../features/auth/session';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000';

export const apiAxios = axios.create({
  baseURL: API_BASE_URL,
});

apiAxios.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      clearSession();
      window.dispatchEvent(new Event('auth:expired'));
    }
    return Promise.reject(error);
  },
);

export const apiConfiguration = new Configuration({
  basePath: API_BASE_URL,
  accessToken: () => getStoredToken() ?? '',
});
