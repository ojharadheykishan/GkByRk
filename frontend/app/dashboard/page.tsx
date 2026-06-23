import Link from 'next/link';
import { AdminPanel } from '../../components/AdminPanel';
import { ProtectedRoute } from '../../components/ProtectedRoute';
import { LogoutButton } from '../../components/LogoutButton';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-slate-950 px-6 py-8 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/95 p-8 shadow-glow backdrop-blur-xl">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Admin dashboard</p>
                <h1 className="mt-4 text-4xl font-semibold text-white">Full admin control center</h1>
                <p className="mt-3 max-w-2xl text-slate-400">Manage users, content, categories, quizzes, mock tests, videos, PDFs, and current affairs from one interface.</p>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                  Back to home
                </Link>
                <LogoutButton />
              </div>
            </div>
          </div>

          <div className="mt-10">
            <AdminPanel />
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}
