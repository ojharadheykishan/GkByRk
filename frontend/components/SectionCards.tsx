'use client';

const stats = [
  { label: 'Notes', value: '12K+' },
  { label: 'Videos', value: '2.8K+' },
  { label: 'Mock tests', value: '550+' },
  { label: 'Daily current affairs', value: '365+' },
];

export function SectionCards() {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Explore Categories</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Find the best courses, notes, and mock tests for your exam.</h2>
          </div>
          <span className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm text-slate-300">Fast search</span>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {['Rajasthan GS', 'UPSC Prelims', 'Railway', 'SSC CGL'].map((name) => (
            <div key={name} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-cyan-500/60">
              <h3 className="text-xl font-semibold text-white">{name}</h3>
              <p className="mt-2 text-slate-400">Premium curated material, mock tests, and AI guidance.</p>
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-4">
        {stats.map((item) => (
          <div key={item.label} className="rounded-[1.75rem] border border-slate-800/90 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
            <p className="mt-4 text-4xl font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
