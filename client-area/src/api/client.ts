import axios, { AxiosError } from 'axios';

export const http = axios.create({
  baseURL: '/api',
  withCredentials: true,
  timeout: 15000,
});

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

http.interceptors.response.use(
  (r) => r,
  (err: AxiosError<{ message?: string }>) => {
    const status = err.response?.status ?? 0;
    const message = err.response?.data?.message || err.message || 'Request failed';
    return Promise.reject(new ApiError(status, message));
  },
);
