import axios from 'axios';

const BASE_URL = 'https://k8s.mectest.ru/test-app';
const USER_TOKEN = '550e8400-e29b-41d4-a716-446655440000';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${USER_TOKEN}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  },
);
