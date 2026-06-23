'use client';

import Link from 'next/link';
import { useState } from 'react';

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/90 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
        <Link href="/" className="text-lg font-semibold text-white">
          GKByRK
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {['Home', 'Notes', 'Quizzes', 'Videos', 'PDFs', 'Dashboard', 'Admin'].map((label) => (
            <Link key={label} href={label === 'Home' ? '/' : `/${label === 'Admin' ? 'login' : label.toLowerCase()}`} className="text-sm text-slate-300 transition hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <button className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800 md:hidden" onClick={() => setOpen(!open)}>
          Menu
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-800 bg-slate-950/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {['Home', 'Notes', 'Quizzes', 'Videos', 'PDFs', 'Dashboard', 'Admin'].map((label) => (
              <Link key={label} href={label === 'Home' ? '/' : `/${label === 'Admin' ? 'login' : label.toLowerCase()}`} className="text-sm text-slate-300 hover:text-white">
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
