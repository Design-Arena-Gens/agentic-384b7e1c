import { genreSpotlights } from "../data/podcasts";

export default function GenreGallery() {
  return (
    <section className="space-y-10">
      <header className="flex flex-col gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">Chromatic Modes</p>
        <h2 className="font-display text-4xl text-white">Genre Spotlights</h2>
        <p className="max-w-3xl text-white/70">
          Dive into micro-scenes and genre-bending waveforms engineered for vibrant imaginations.
          Each spotlight is wrapped in its own chromatic haze and editorial mood board.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {genreSpotlights.map((genre) => (
          <article
            key={genre.name}
            className="group relative overflow-hidden rounded-3xl border border-white/10 p-6 transition hover:border-white/30"
          >
            <div className={`absolute inset-0 opacity-70 blur-xl transition duration-500 ${genre.color}`} />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                  {genre.name}
                </h3>
                <span className="rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/70">
                  Spotlight
                </span>
              </div>
              <p className="text-sm uppercase tracking-[0.4em] text-white/60">{genre.tagline}</p>
              <p className="text-sm text-white/80">{genre.blurb}</p>
              <div className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-white/60">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/10">
                  01
                </span>
                Exclusive sessions every Thursday / Live crowd design / UV zine drop
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
