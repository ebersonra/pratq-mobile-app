import axios, { type AxiosInstance } from 'axios';
import { getApiBaseUrl } from '../../config/env';

export interface ApiErrorBody {
  error?: { code: string; message: string; details?: unknown };
}

export function createHttpClient(): AxiosInstance {
  const client = axios.create({
    baseURL: getApiBaseUrl(),
    timeout: 30000,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  });

  client.interceptors.response.use(
    (res) => res,
    (error) => {
      const message =
        (error.response?.data as ApiErrorBody)?.error?.message ??
        error.message ??
        'Request failed';
      return Promise.reject(new Error(message));
    },
  );

  return client;
}

let client: AxiosInstance | null = null;

export function getHttpClient(): AxiosInstance {
  if (!client) client = createHttpClient();
  return client;
}

export function setAuthToken(token: string | null) {
  const c = getHttpClient();
  if (token) {
    c.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete c.defaults.headers.common.Authorization;
  }
}
