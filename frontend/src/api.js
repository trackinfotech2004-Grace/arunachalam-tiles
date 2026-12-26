const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function fetchApi(endpoint, options = {}) {
  const { accessToken, ...requestOptions } = options;
  const headers = { 'Content-Type': 'application/json', ...requestOptions.headers };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  const res = await fetch(`${API_URL}${endpoint}`, { ...requestOptions, headers });
  if (!res.ok) { const err = await res.json().catch(() => ({ error: 'Request failed' })); throw new Error(err.error || 'Request failed'); }
  if (res.status === 204) return null;
  return res.json();
}
