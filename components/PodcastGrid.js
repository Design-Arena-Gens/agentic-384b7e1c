import Image from "next/image";
import { Play, Waves } from "lucide-react";

export default function PodcastGrid({ podcasts }) {
  return (
    <section className="space-y-10">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
            Hyper Curated
          </p>
          <h2 className="font-display text-4xl text-white">Flagship Vault</h2>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm text-white transition hover:border-white/40 hover:bg-white/20">
          <Waves className="h-4 w-4 text-neon-blue" />
          Unlock Full Catalog
        </button>
      </header>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {podcasts.map((podcast) => (
          <article
            key={podcast.id}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_0_30px_rgba(255,255,255,0.06)] backdrop-blur"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <div className={`absolute inset-0 z-0 bg-gradient-to-br ${podcast.accent} opacity-70`} />
              <Image
                src={podcast.cover}
                alt={podcast.title}
                width={400}
                height={400}
                className="relative z-10 aspect-square w-full object-cover transition duration-700 group-hover:scale-105"
                priority
              />
              <button className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/70 px-4 py-2 text-xs text-white/90 backdrop-blur transition hover:bg-slate-950">
                <Play className="h-3 w-3" />
                Sample
              </button>
            </div>
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl text-white">{podcast.title}</h3>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white/70">
                  {podcast.duration}
                </span>
              </div>
              <p className="text-sm text-white/65">{podcast.description}</p>
              <div className="flex flex-wrap gap-2 text-xs text-white/60">
                {podcast.vibe.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 uppercase tracking-widest"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <footer className="text-xs text-white/45">
                Hosted by {podcast.hosts.join(" • ")}
              </footer>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
