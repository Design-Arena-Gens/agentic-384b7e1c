const marqueeItems = [
  "UV Audio Installations",
  "Chromatic Storyworlds",
  "Live Holographic Sessions",
  "Sonic Tarot Readings",
  "Club Residency Drops",
  "Analog x AI Collaborations"
];

export default function NeonMarquee() {
  return (
    <div className="relative overflow-hidden rounded-full border border-white/10 bg-white/10 py-3">
      <div className="marquee-track whitespace-nowrap text-xs uppercase tracking-[0.6em] text-white/60">
        {marqueeItems.map((item) => (
          <span key={item} className="mx-10 inline-block">
            ✶ {item}
          </span>
        ))}
      </div>
    </div>
  );
}
