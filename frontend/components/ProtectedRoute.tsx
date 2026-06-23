'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    const token = localStorage.getItem('accessToken');
    if (!token || role !== 'admin') {
      router.push('/login');
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div className="min-h-screen bg-slate-950 px-6 py-10 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-xl rounded-[2rem] border border-slate-800/90 bg-slate-950/95 p-10 shadow-glow backdrop-blur-xl text-center">
          <p className="text-xl text-slate-300">Checking admin access...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
