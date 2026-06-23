'use client';

const features = [
  { title: 'Instant Quiz Feedback', description: 'Get instant scoring and explanation support for every question.' },
  { title: 'Adaptive Study Planner', description: 'AI-generated daily plans tailored for exam readiness.' },
  { title: 'Video Courses', description: 'YouTube import and private streaming with mini-player support.' },
  { title: 'Premium Notes', description: 'Rich text notes with images, tables, code blocks, and PDF export.' },
];

export function FeatureGrid() {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      {features.map((feature) => (
        <div key={feature.title} className="rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl transition hover:-translate-y-1">
          <h3 className="text-2xl font-semibold text-white">{feature.title}</h3>
          <p className="mt-4 text-slate-400">{feature.description}</p>
        </div>
      ))}
    </section>
  );
}
