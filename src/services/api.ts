import axios, { AxiosInstance } from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';

let api: AxiosInstance;

export const initializeAPI = async () => {
  const token = await SecureStore.getItemAsync('userToken');

  api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  return api;
};

export const getAPI = () => {
  if (!api) {
    throw new Error('API not initialized. Call initializeAPI first.');
  }
  return api;
};

export const setAuthToken = async (token: string) => {
  await SecureStore.setItemAsync('userToken', token);
  if (api) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
};

export const clearAuthToken = async () => {
  await SecureStore.deleteItemAsync('userToken');
  if (api) {
    delete api.defaults.headers.common['Authorization'];
  }
};

// API Endpoints
export const apiEndpoints = {
  // Auth
  login: '/auth/login',
  logout: '/auth/logout',
  me: '/auth/me',

  // Products
  products: {
    list: '/products/list',
    create: '/products/create',
    update: (id: number) => `/products/update/${id}`,
    delete: (id: number) => `/products/delete/${id}`,
    getLowStock: '/products/low-stock',
  },

  // Transactions
  transactions: {
    list: '/transactions/list',
    create: '/transactions/create',
  },

  // Dashboard
  dashboard: {
    stats: '/dashboard/stats',
  },

  // Alerts
  alerts: {
    list: '/alerts/list',
  },
};
