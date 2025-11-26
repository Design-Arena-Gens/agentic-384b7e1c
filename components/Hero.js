import { Sparkles, Waves, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#12003c] via-[#210245] to-[#02010f] p-10 shadow-glow">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -left-10 top-10 h-64 w-64 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-500 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 blur-3xl" />
      </div>
      <div className="relative z-10 grid gap-10 lg:grid-cols-[2fr,1fr]">
        <header className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-white/80 backdrop-blur">
            <Sparkles className="h-4 w-4 text-neon-pink" />
            Spectrum Wave
          </div>
          <h1 className="font-display text-5xl leading-tight text-white drop-shadow-[0_0_40px_rgba(123,97,255,0.35)] md:text-6xl">
            A maximalist atlas of podcasts that shimmer, pulse, and roar.
          </h1>
          <p className="max-w-2xl text-lg text-white/80">
            Explore a catalog engineered for sonic adventurers. We fuse neon gradients, cinematic
            soundscapes, and editorial curation to spotlight shows that live on the edge of culture,
            tech, and storytelling.
          </p>
          <div className="flex flex-col flex-wrap gap-4 text-sm font-medium md:flex-row">
            <button className="group inline-flex items-center gap-2 rounded-full border border-transparent bg-gradient-to-r from-neon-pink via-neon-violet to-neon-blue px-6 py-3 text-midnight transition hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,30,144,0.7)]">
              <PlayCircle className="h-5 w-5" />
              Start Immersing
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-white transition hover:border-white/40 hover:bg-white/10">
              <Waves className="h-4 w-4 text-neon-blue" />
              Listen to the Curated Mix
            </button>
          </div>
          <dl className="grid gap-4 text-xs uppercase tracking-widest text-white/60 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
              <dt>Shows in rotation</dt>
              <dd className="mt-2 text-3xl font-bold text-white">248</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
              <dt>Exclusive soundscapes</dt>
              <dd className="mt-2 text-3xl font-bold text-white">86</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
              <dt>Weekly curators</dt>
              <dd className="mt-2 text-3xl font-bold text-white">14</dd>
            </div>
          </dl>
        </header>
        <aside className="relative flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-midnight/60 p-6 backdrop-blur">
            <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/60">
              <Sparkles className="h-3 w-3" />
              Featured Mix
            </span>
            <h2 className="font-display text-2xl text-white">Chronicles of the Neon Oracles</h2>
            <p className="mt-3 text-sm text-white/70">
              A kaleidoscopic journey narrated by AI poets and future anthropologists. Expect
              luminous percussion and burned-in memories.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-3 py-2">
                Episode 01 — Prismatic Warnings
                <span className="text-white/40">21:34</span>
              </li>
              <li className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-3 py-2">
                Episode 02 — Hologram Sirens
                <span className="text-white/40">27:18</span>
              </li>
              <li className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-3 py-2">
                Episode 03 — Velvet Horizons
                <span className="text-white/40">24:56</span>
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-white/10 via-white/5 to-white/10 px-6 py-5 text-sm text-white/70 backdrop-blur">
            <p>
              Broadcasting live from the Spectrum Wave Lounge — a glasshouse suspended above a
              midnight metropolis. Every Friday at 11:11 PM UTC.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
