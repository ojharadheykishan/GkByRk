'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl sm:p-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.2),_transparent_35%)]" />
      <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6 text-white">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300 ring-1 ring-cyan-500/20">
            Premium learning for government exam aspirants
          </motion.span>
          <motion.h1 initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="max-w-3xl text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Master Rajasthan exams, UPSC, SSC, Railway, and state tests with a single modern learning hub.
          </motion.h1>
          <motion.p initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="max-w-2xl text-slate-300 sm:text-lg">
            Access notes, quizzes, mock tests, video lectures, current affairs, and AI-backed study plans with premium animations and lightning-fast performance.
          </motion.p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-400">
              Start learning now
            </Link>
            <Link href="/notes" className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3 text-base font-semibold text-slate-100 transition hover:border-slate-500">
              Browse notes
            </Link>
          </div>
        </div>

        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-2xl shadow-cyan-500/10">
          <div className="grid gap-4 rounded-[1.75rem] bg-slate-900/90 p-6">
            <div className="flex items-center justify-between text-slate-300">
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em]">Live class</span>
              <span className="text-xs text-cyan-300">Happening now</span>
            </div>
            <div className="space-y-4">
              <div className="h-44 rounded-3xl bg-gradient-to-br from-cyan-500/10 via-slate-900 to-slate-800 p-4">
                <div className="flex items-center justify-between text-slate-50">
                  <span className="font-semibold">AI Coaching Session</span>
                  <span className="text-xs text-slate-400">2h left</span>
                </div>
                <div className="mt-5 rounded-3xl bg-slate-950/80 p-4">
                  <p className="text-sm text-slate-300">Adaptive mock test analytics, revision planner, and topic drill.</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900/90 p-4 text-slate-200">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Top course</p>
                  <p className="mt-2 font-semibold">Rajasthan GK Crash Course</p>
                </div>
                <div className="rounded-3xl bg-slate-900/90 p-4 text-slate-200">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Daily quiz</p>
                  <p className="mt-2 font-semibold">Current Affairs Sprint</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
