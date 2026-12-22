import { useEffect, useRef, useState } from "react";
import { Download, Headphones, Pause, Play } from "lucide-react";
import { fmtTime } from "./AudioBook";
import oneLinesSrc from "./assets/menu-one-lines.mp3";

// One guest-facing line per dish, in spec order — the short companion to
// the detailed menu audiobook. Name first, then the line to memorize.
export const ONE_LINES: { label: string; line: string }[] = [
  { label: "Queso", line: "Melted Oaxaca cheese with aguachile verde, crispy papas rayadas, and cotija, served with corn tortillas for dipping." },
  { label: "Birria Wontons", line: "Crispy wontons stuffed with birria, served with beef consommé for dipping and a soy-matcha-lime wonton salsa, topped with cabbage, red onion, and cilantro." },
  { label: "Butternut Squash Salad", line: "Butternut squash with a cinnamon and honey vinaigrette and a chipotle ricotta whip, served with Proof sourdough." },
  { label: "Mesto Pasta", line: "Mafaldine pasta in mesto, a tomato and tomatillo sauce with Anaheim and jalapeño, finished with manchego, egg yolk, and chives, with beef cheek as an option." },
  { label: "Ceviche", line: "Fresh fish cured in aguachile verde with matcha, cucumber, red onion, cilantro, and avocado." },
  { label: "Aguachile", line: "Shrimp in aguachile verde or rojo, with avocado, cucumber, red onion, cilantro, and lime." },
  { label: "Shrimp Tostada", line: "Shrimp with chili aioli, cucumber, red onion, avocado, and radish, finished with Maggi onions." },
  { label: "Fish Platter", line: "A platter of oysters, ceviche, and smoked salmon dip, served with tostadas." },
  { label: "Papas Tacos", line: "Potato tacos with chilaquiles rojo, queso fresco, lettuce, red onion, cilantro, and lime." },
  { label: "Trout", line: "Trout with Mexican chili crisp and a green herb sauce, with watercress, cilantro, white onion, and lime." },
  { label: "Burger", line: "A beef burger with bacon, caramelized onion, cheddar, chipotle aioli, and lettuce on a brioche bun." },
  { label: "Sticky Pork Belly", line: "Glazed pork belly with a chili and aguachile rojo aioli, watercress, orange, fennel, mint, cilantro, and egg." },
  { label: "Pork Porterhouse", line: "Pork porterhouse marinated with garlic, onion, and habanero, with shishito peppers, parmesan, grapes, red onion, and rosemary butter." },
  { label: "Flat Iron", line: "Flat iron steak with papas, Sonoran style beans, cotija, Maggi onions, cilantro, and chili salsa, with flour tortillas." },
  { label: "Cut of the Day", line: "The day's cut of meat with papas, beans, a trio of salsas, flour tortillas, cotija, queso fresco, and cilantro." },
  { label: "Grilled Duck", line: "Grilled duck with farro, beef demi, and green romesco with hazelnuts, manchego, zucchini, and yellow squash." },
  { label: "Korean Ribs", line: "Korean style ribs marinated with apple and soy, served with kimchi, aguachile verde, and flour tortillas." },
  { label: "Red Drum", line: "Red drum with bird sauce, a tamari, miso, and mirin sauce, with rice butter, poblanos, cilantro, white onion, and lime." },
  { label: "Oysters", line: "Oysters with Maggi onions, and matcha and a seasonal salsa on the side." },
  { label: "Caesar Salad", line: "Radicchio and butter lettuce with croutons, radish, parmesan, chili, and lemon zest, in a classic anchovy Caesar dressing." },
];

const ONE_LINES_SECONDS = 191.88;

export function OneLines() {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(ONE_LINES_SECONDS);
  const [showLines, setShowLines] = useState(false);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    const onMeta = () => setDuration(a.duration || ONE_LINES_SECONDS);
    const onTime = () => setTime(a.currentTime);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnd = () => setPlaying(false);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    a.addEventListener("ended", onEnd);
    if (a.readyState >= 1) onMeta();
    return () => {
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("ended", onEnd);
    };
  }, []);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) void a.play().catch(() => {});
    else a.pause();
  };
  const seek = (t: number) => {
    const a = ref.current;
    if (!a) return;
    a.currentTime = Math.max(0, Math.min(a.duration || duration, t));
    setTime(a.currentTime);
  };
  const pct = duration ? (time / duration) * 100 : 0;

  return (
    <section aria-label="One-line descriptions audio"
      className="mt-6 overflow-hidden rounded-[var(--radius)] bg-[var(--accent)] text-[var(--on-accent)] shadow-lg">
      <div className="p-5">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-80">
          <Headphones size={16} /> Listen on repeat · {fmtTime(duration)}
        </p>
        <h2 className="serif mt-1 text-3xl font-bold leading-tight">One-line descriptions — memorize these</h2>
        <p className="mt-1 opacity-90">
          Every dish, name first, then the one line to say to a guest. No components, no allergies —
          just the sell line. The full breakdown lives in the audiobook below.
        </p>

        <div className="mt-4 flex items-center gap-3">
          <button type="button" onClick={toggle}
            aria-label={playing ? "Pause the one-line descriptions" : "Play the one-line descriptions"}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--flame)] text-white shadow-md">
            {playing ? <Pause size={30} /> : <Play size={30} className="ml-1" />}
          </button>
          <div className="min-w-0 flex-1">
            <input type="range" min={0} max={duration || ONE_LINES_SECONDS} step={0.1} value={time}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Seek in the one-line descriptions"
              className="w-full accent-[#c8552e]" />
            <div className="flex justify-between text-sm font-bold tabular-nums opacity-90">
              <span>{fmtTime(time)}</span>
              <span>{Math.round(pct)}%</span>
              <span>-{fmtTime(duration - time)}</span>
            </div>
          </div>
        </div>

        <audio ref={ref} src={oneLinesSrc} preload="metadata" loop
          aria-label="One-line descriptions, 3 minutes 12 seconds" />
      </div>

      <div className="bg-[var(--surface)] p-5 text-[var(--text)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="serif text-xl font-bold">Read the lines</h3>
          <div className="flex gap-2">
            <button type="button" aria-expanded={showLines} onClick={() => setShowLines((v) => !v)}
              className="rounded-full border border-[var(--border)] px-3.5 py-2 text-sm font-bold">
              {showLines ? "Hide lines" : "Show lines"}
            </button>
            <a href={oneLinesSrc} download="menu-one-lines.mp3"
              aria-label="Download the one-line descriptions audio"
              className="flex items-center gap-1 rounded-full border border-[var(--border)] px-3.5 py-2 text-sm font-bold">
              <Download size={15} /> Audio
            </a>
          </div>
        </div>
        {showLines && (
          <ol className="mt-3 space-y-2">
            {ONE_LINES.map((d) => (
              <li key={d.label} className="rounded-xl border border-[var(--border)] px-3.5 py-2.5">
                <span className="font-bold text-[var(--flame)]">{d.label}. </span>
                <span>{d.line}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
