import axios from 'axios';
import { authAPI } from '@/services/authAPI';
import { clearAuthData } from '@/utils/functions';
const EXCLUDED_AUTH_URLS = ['/auth/login', '/auth/refresh-token'];
const isAuthExcluded = (url?: string): boolean => {
  if (!url) return false;
  return EXCLUDED_AUTH_URLS.some((excluded) => url.includes(excluded));
};

let isRefreshing = false;
let failedQueue: any[] = [];
const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const Axios = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

Axios.interceptors.request.use(async (config) => {
  const token = window.localStorage.getItem('access_token');
  const isExcluded = isAuthExcluded(config.url);
  if (token && !isExcluded) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

Axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const response = error.response;
    const originalRequest = error.config;
    if (response)
      switch (response.status) {
        case 500:
        case 404:
        case 403:
        case 400:
          // show toast message
          break;
        case 401:
          {
            const isExcluded = isAuthExcluded(originalRequest.url);
            if (!originalRequest._retry && !isExcluded) {
              if (isRefreshing) {
                return new Promise((resolve, reject) => {
                  failedQueue.push({ resolve, reject });
                })
                  .then((token) => {
                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    return Axios(originalRequest);
                  })
                  .catch((err) => Promise.reject(err));
              }

              originalRequest._retry = true;
              isRefreshing = true;
              try {
                const refreshToken = localStorage.getItem('refresh_token');
                if (refreshToken) {
                  const response = await authAPI.refreshToken(refreshToken);
                  localStorage.setItem('access_token', response.data.accessToken);
                  localStorage.setItem('refresh_token', response.data.refreshToken);
                  Axios.defaults.headers.Authorization = `Bearer ${response.data.accessToken}`;
                  processQueue(null, response.data.accessToken);
                  return Axios(originalRequest);
                }
              } catch (err) {
                console.log(err);
                processQueue(err, null);
                clearAuthData();
              } finally {
                isRefreshing = false;
              }
            }
            // if (response.data) {
            //   if (
            //     response.data.err &&
            //     response.data.err.code &&
            //     response.data.err.code === "TOKEN_INVALID"
            //   ) {
            //     // show toast message
            //   }
            // }
          }
          break;
      }

    return Promise.reject(error);
  }
);

export class axiosClient {
  static async get<T>(url: string, params?: unknown) {
    const response = await Axios.get<T>(url, { params });
    return response.data;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  static async post<T>(url: string, data: unknown, options?: any) {
    const response = await Axios.post<T>(url, data, options);
    return response.data;
  }

  static async put<T>(url: string, data: unknown, options?: any) {
    const response = await Axios.put<T>(url, data, options);
    return response.data;
  }

  static async patch<T>(url: string, data: unknown, options?: any) {
    const response = await Axios.patch<T>(url, data, options);
    return response.data;
  }

  static async delete<T>(url: string) {
    const response = await Axios.delete<T>(url);
    return response.data;
  }
}
