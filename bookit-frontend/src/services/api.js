const API_URL = 'http://localhost:3000/api';

export const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem('bookit_token');
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    // Handling specific logic based on standard REST errors
    if (response.status === 401 || response.status === 403) {
       localStorage.removeItem('bookit_token');
       localStorage.removeItem('bookit_user');
       // In a larger app we might trigger a global event here to force logout visually
    }
    throw new Error(data?.error || data?.message || 'Error occurred during network request');
  }

  return data;
};
