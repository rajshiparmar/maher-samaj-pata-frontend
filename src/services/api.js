import { API_BASE_URL } from '../constants/roles.js';

export const apiRequest = async (endpoint, options = {}, token = '') => {
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: 'Bearer ' + token } : {}),
    ...(options.headers || {})
  };
  const response = await fetch(API_BASE_URL + endpoint, {
    ...options,
    headers
  });
  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.message || 'સર્વર સાથે જોડાણ થઈ શક્યું નથી.');
  }
  return response.json();
};