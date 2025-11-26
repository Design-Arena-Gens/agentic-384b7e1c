import Hero from "../components/Hero";
import NeonMarquee from "../components/NeonMarquee";
import PodcastGrid from "../components/PodcastGrid";
import GenreGallery from "../components/GenreGallery";
import MoodStack from "../components/MoodStack";
import CuratorNotes from "../components/CuratorNotes";
import { flagshipPodcasts } from "../data/podcasts";
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 py-12 md:px-10 md:py-16">
      <Hero />
      <NeonMarquee />
      <PodcastGrid podcasts={flagshipPodcasts} />
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/10 p-10">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -top-20 right-20 h-64 w-64 rounded-full bg-gradient-to-br from-neon-blue via-neon-pink to-neon-yellow blur-3xl" />
          <div className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500 blur-3xl" />
        </div>
        <div className="relative grid gap-10 md:grid-cols-[1.2fr,0.8fr] md:items-center">
          <div className="space-y-4 text-white">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60">
              Immersive Studio
            </p>
            <h2 className="font-display text-4xl">Spectrum Wave Residency</h2>
            <p className="text-white/80">
              Every quarter we select eight boundary-pushing podcasters to join a three-week audio
              residency. Think sensory labs, modular synth forests, and midnight critique salons. The
              result? Episodes that explode beyond the feed.
            </p>
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-white/60">
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2">
                Live Immersions
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2">
                360° Audio
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2">
                Holographic Audience
              </span>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1100&q=80"
              alt="Spectrum Wave residency lounge with neon lights"
              width={640}
              height={460}
              className="h-full w-full object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-midnight/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70 backdrop-blur">
              Residency — Cohort 07
            </div>
          </div>
        </div>
      </section>
      <GenreGallery />
      <MoodStack />
      <CuratorNotes />
      <footer className="rounded-3xl border border-white/10 bg-white/5 p-8 text-xs uppercase tracking-[0.3em] text-white/60">
        Spectrum Wave © {new Date().getFullYear()} — Crafted for the maximalist listening generation.
        Broadcasting from the ultraviolet horizon.
      </footer>
    </main>
  );
}
