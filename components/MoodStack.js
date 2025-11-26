import { moodPalettes } from "../data/podcasts";

export default function MoodStack() {
  return (
    <section className="space-y-10">
      <header className="flex flex-col gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">Vibe Alignment</p>
        <h2 className="font-display text-4xl text-white">Mood Palettes</h2>
        <p className="max-w-2xl text-white/70">
          Choose a chromatic mood and we will render a bespoke listening session, infused with
          luminance and narrative tension.
        </p>
      </header>
      <div className="grid gap-6 lg:grid-cols-3">
        {moodPalettes.map((mood) => (
          <article
            key={mood.title}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/40"
          >
            <div
              className={`absolute inset-0 opacity-80 blur-3xl bg-gradient-to-br ${mood.gradient}`}
            />
            <div className="relative flex h-full flex-col justify-between space-y-6 text-white">
              <header>
                <h3 className="font-display text-2xl">{mood.title}</h3>
                <p className="mt-2 text-sm text-white/70">{mood.descriptor}</p>
              </header>
              <ul className="space-y-2 text-xs uppercase tracking-[0.3em] text-white/60">
                {mood.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-white/20 bg-white/10 px-4 py-2">
                    {tag}
                  </li>
                ))}
              </ul>
              <button className="mt-4 inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/70 transition hover:border-white/40 hover:bg-white/20">
                Activate Palette
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
