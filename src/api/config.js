// API configuration
export const API_BASE_URL = import.meta.env.DEV 
  ? 'http://localhost:3001' 
  : '/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});