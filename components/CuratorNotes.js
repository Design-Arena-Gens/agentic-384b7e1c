import { curatorNotes } from "../data/podcasts";
import { PenTool } from "lucide-react";

export default function CuratorNotes() {
  return (
    <section className="space-y-8">
      <header className="flex items-center gap-3">
        <PenTool className="h-6 w-6 text-neon-yellow" />
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">Editorial</p>
          <h2 className="font-display text-3xl text-white">Curator Dispatch</h2>
        </div>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {curatorNotes.map((note) => (
          <article
            key={note.id}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/75 transition hover:border-white/40 hover:bg-white/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10 opacity-70" />
            <div className="relative space-y-4">
              <h3 className="font-display text-xl text-white">{note.title}</h3>
              <p>{note.text}</p>
              <span className="text-xs uppercase tracking-[0.3em] text-white/40">
                Transmission #{note.id}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
