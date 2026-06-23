'use client';

const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/api';

export const getAccessToken = () => typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
export const getRefreshToken = () => typeof window !== 'undefined' ? localStorage.getItem('refreshToken') : null;
export const getUserRole = () => typeof window !== 'undefined' ? localStorage.getItem('userRole') : null;

export const setAuthTokens = (accessToken: string, refreshToken: string) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
};

export const clearAuthTokens = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('userRole');
  localStorage.removeItem('userName');
};

export const refreshAccessToken = async () => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;

  try {
    const response = await fetch(`${apiBase}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });
    const result = await response.json();
    if (!response.ok || !result.success) {
      clearAuthTokens();
      return false;
    }
    setAuthTokens(result.data.accessToken, result.data.refreshToken);
    return true;
  } catch (error) {
    clearAuthTokens();
    return false;
  }
};
