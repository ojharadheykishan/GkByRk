'use client';

import { useRouter } from 'next/navigation';
import { clearAuthTokens, getRefreshToken } from './authUtils';

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    const refreshToken = getRefreshToken();
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/auth/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });
    } catch (error) {
      console.error(error);
    }
    clearAuthTokens();
    router.push('/login');
  };

  return (
    <button type="button" onClick={handleLogout} className="rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-500 hover:text-white">
      Logout
    </button>
  );
}
