import Link from 'next/link';
import { motion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { FeatureGrid } from '../components/FeatureGrid';
import { SectionCards } from '../components/SectionCards';

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-8 sm:px-10 lg:px-16">
      <HeroSection />
      <div className="mt-16 space-y-20">
        <SectionCards />
        <FeatureGrid />
        <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-white">Join millions of learners</h2>
              <p className="mt-3 max-w-2xl text-slate-400">Track study progress, prepare with live tests, and access curated videos and premium notes all from one powerful dashboard.</p>
            </div>
            <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/20 transition hover:bg-cyan-400">
              Explore Dashboard
            </Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
