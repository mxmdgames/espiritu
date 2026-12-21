import { useEffect, useRef, useState } from "react";
import {
  Download, Headphones, Pause, Play, Repeat, RotateCcw, RotateCw, SkipBack, SkipForward, X,
} from "lucide-react";
import { AUDIOBOOK_CHAPTERS } from "./chapters";
import audiobookSrc from "./assets/menu-audiobook.m4a";

export type LoopMode = "off" | "all" | "chapter";

// v2: cleaned audio with exact chapter cuts — a position saved against
// the older, longer recording would land in the wrong dish.
const STORE_KEY = "foh-menu-audiobook-v2";
const AUDIOBOOK_SECONDS = 721.62;
const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

export function fmtTime(s: number): string {
  if (!Number.isFinite(s) || s < 0) s = 0;
  const total = Math.round(s);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export function chapterAt(time: number): number {
  let idx = 0;
  AUDIOBOOK_CHAPTERS.forEach((c, i) => { if (time >= c.at) idx = i; });
  return idx;
}

/**
 * One audio element for the whole app, mounted in App — so the audiobook
 * keeps playing while you flip flashcards, run the quiz, or read the menu.
 * Position, speed, and loop mode survive reopening via localStorage
 * (works the same in the artifact and on the hosted copy).
 */
export function useAudiobook() {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(AUDIOBOOK_SECONDS);
  const [speed, setSpeedState] = useState(1);
  const [loop, setLoop] = useState<LoopMode>("all");
  const [loopChapter, setLoopChapter] = useState(0);
  const restored = useRef(false);
  const lastSave = useRef(0);

  const save = (patch: Record<string, unknown>) => {
    try {
      const prev = JSON.parse(localStorage.getItem(STORE_KEY) ?? "{}") as Record<string, unknown>;
      localStorage.setItem(STORE_KEY, JSON.stringify({ ...prev, ...patch }));
    } catch { /* private mode — playback still works */ }
  };

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    const onMeta = () => {
      setDuration(a.duration || AUDIOBOOK_SECONDS);
      if (restored.current) return;
      restored.current = true;
      try {
        const s = JSON.parse(localStorage.getItem(STORE_KEY) ?? "{}") as
          { time?: number; speed?: number; loop?: LoopMode };
        if (s.speed && SPEEDS.includes(s.speed)) { a.playbackRate = s.speed; setSpeedState(s.speed); }
        if (s.loop === "off" || s.loop === "all" || s.loop === "chapter") setLoop(s.loop);
        if (s.time && s.time > 3 && s.time < (a.duration || AUDIOBOOK_SECONDS) - 5) {
          a.currentTime = s.time;
          setTime(s.time);
          setStarted(true);
        }
      } catch { /* fresh start */ }
    };
    const onTime = () => {
      setTime(a.currentTime);
      if (Math.abs(a.currentTime - lastSave.current) > 4) {
        lastSave.current = a.currentTime;
        save({ time: a.currentTime });
      }
    };
    const onPlay = () => { setPlaying(true); setStarted(true); };
    const onPause = () => { setPlaying(false); save({ time: a.currentTime }); };
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    if (a.readyState >= 1) onMeta();
    return () => {
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // "Loop this dish": each chapter ends just before the next lead-in, so
  // going back at the end repeats only this dish, name first.
  useEffect(() => {
    const a = ref.current;
    if (!a || loop !== "chapter" || !playing) return;
    const cur = AUDIOBOOK_CHAPTERS[loopChapter];
    if (!cur) return;
    // Poll tightly: timeupdate alone can overshoot into the next lead-in.
    const id = window.setInterval(() => {
      if (a.currentTime >= cur.end) {
        a.currentTime = cur.at;
        void a.play().catch(() => {});
      }
    }, 80);
    return () => window.clearInterval(id);
  }, [loop, loopChapter, playing]);

  // Lock-screen / headphone controls where the platform allows them.
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: "Menu Audiobook — Fall/Winter 2026",
        artist: "FOH Training",
        album: "20 dishes · allergies · substitutions",
      });
      navigator.mediaSession.setActionHandler("play", () => { void ref.current?.play().catch(() => {}); });
      navigator.mediaSession.setActionHandler("pause", () => ref.current?.pause());
      navigator.mediaSession.setActionHandler("seekbackward", () => {
        const a = ref.current; if (a) a.currentTime = Math.max(0, a.currentTime - 15);
      });
      navigator.mediaSession.setActionHandler("seekforward", () => {
        const a = ref.current; if (a) a.currentTime = Math.min(a.duration || AUDIOBOOK_SECONDS, a.currentTime + 15);
      });
    } catch { /* not supported in this webview */ }
  }, []);

  const player = {
    ref, playing, started, time, duration, speed, loop,
    chapter: chapterAt(time),
    toggle: () => {
      const a = ref.current; if (!a) return;
      if (a.paused) void a.play().catch(() => {}); else a.pause();
    },
    seek: (t: number) => {
      const a = ref.current; if (!a) return;
      a.currentTime = Math.max(0, Math.min(a.duration || duration, t));
      setTime(a.currentTime);
    },
    nudge: (d: number) => player.seek((ref.current?.currentTime ?? time) + d),
    jump: (i: number, autoplay = true) => {
      const c = AUDIOBOOK_CHAPTERS[i]; if (!c) return;
      setLoopChapter(i);
      player.seek(c.at);
      setStarted(true);
      if (autoplay) void ref.current?.play().catch(() => {});
    },
    setSpeed: (s: number) => {
      setSpeedState(s);
      if (ref.current) ref.current.playbackRate = s;
      save({ speed: s });
    },
    setLoopMode: (m: LoopMode) => {
      setLoop(m);
      setLoopChapter(chapterAt(ref.current?.currentTime ?? time));
      save({ loop: m });
    },
    dismiss: () => { ref.current?.pause(); setStarted(false); },
    element: (
      <audio ref={ref} src={audiobookSrc} preload="metadata" loop={loop === "all"}
        aria-label="Menu audiobook, 12 minutes 2 seconds" />
    ),
  };
  return player;
}

export type Player = ReturnType<typeof useAudiobook>;

const LOOP_OPTIONS: { id: LoopMode; label: string }[] = [
  { id: "all", label: "Loop whole book" },
  { id: "chapter", label: "Loop this dish" },
  { id: "off", label: "No loop" },
];

export function AudioBook({ player }: { player: Player }) {
  const [showChapters, setShowChapters] = useState(true);
  const cur = AUDIOBOOK_CHAPTERS[player.chapter];
  const pct = player.duration ? (player.time / player.duration) * 100 : 0;

  return (
    <section aria-label="Menu audiobook"
      className="mt-6 overflow-hidden rounded-[var(--radius)] bg-[var(--accent)] text-[var(--on-accent)] shadow-lg">
      <div className="p-5">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-80">
          <Headphones size={16} /> Listen on repeat · {fmtTime(player.duration)}
        </p>
        <h2 className="serif mt-1 text-3xl font-bold leading-tight">The menu audiobook</h2>
        <p className="mt-1 opacity-90">
          All 20 dishes — components, allergies, substitutions, and one line to remember each by —
          then the allergy rapid-fire. It keeps playing while you study the other tabs.
        </p>

        <p className="mt-4 text-sm font-bold uppercase tracking-widest opacity-70" role="status">
          {player.started ? `Now: ${cur?.label ?? ""}` : "Intro, then Queso at 0:14 · loops by default"}
        </p>

        <div className="mt-2 flex items-center gap-3">
          <button type="button" onClick={player.toggle}
            aria-label={player.playing ? "Pause the menu audiobook" : "Play the menu audiobook"}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--flame)] text-white shadow-md">
            {player.playing ? <Pause size={30} /> : <Play size={30} className="ml-1" />}
          </button>
          <div className="min-w-0 flex-1">
            <input type="range" min={0} max={player.duration || AUDIOBOOK_SECONDS} step={0.1} value={player.time}
              onChange={(e) => player.seek(Number(e.target.value))}
              aria-label="Seek in the menu audiobook"
              className="w-full accent-[#c8552e]" />
            <div className="flex justify-between text-sm font-bold tabular-nums opacity-90">
              <span>{fmtTime(player.time)}</span>
              <span>{Math.round(pct)}%</span>
              <span>-{fmtTime(player.duration - player.time)}</span>
            </div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2">
          <button type="button" aria-label="Previous dish"
            onClick={() => player.jump(Math.max(0, player.chapter - 1))}
            className="flex items-center justify-center gap-1 rounded-xl bg-black/25 px-2 py-2.5 text-sm font-bold">
            <SkipBack size={17} /> Dish
          </button>
          <button type="button" aria-label="Back 15 seconds" onClick={() => player.nudge(-15)}
            className="flex items-center justify-center gap-1 rounded-xl bg-black/25 px-2 py-2.5 text-sm font-bold">
            <RotateCcw size={17} /> 15s
          </button>
          <button type="button" aria-label="Forward 15 seconds" onClick={() => player.nudge(15)}
            className="flex items-center justify-center gap-1 rounded-xl bg-black/25 px-2 py-2.5 text-sm font-bold">
            15s <RotateCw size={17} />
          </button>
          <button type="button" aria-label="Next dish"
            onClick={() => player.jump(Math.min(AUDIOBOOK_CHAPTERS.length - 1, player.chapter + 1))}
            className="flex items-center justify-center gap-1 rounded-xl bg-black/25 px-2 py-2.5 text-sm font-bold">
            Dish <SkipForward size={17} />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Playback speed">
          <span className="text-sm font-bold opacity-80">Speed</span>
          {SPEEDS.map((s) => (
            <button key={s} type="button" aria-pressed={player.speed === s}
              aria-label={`Play at ${s} times speed`}
              onClick={() => player.setSpeed(s)}
              className={`rounded-full px-3.5 py-2 text-sm font-bold ${player.speed === s ? "bg-[var(--gold)] text-black" : "bg-black/25"}`}>
              {s}×
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Loop mode">
          <span className="flex items-center gap-1 text-sm font-bold opacity-80"><Repeat size={15} /> Repeat</span>
          {LOOP_OPTIONS.map((o) => (
            <button key={o.id} type="button" aria-pressed={player.loop === o.id}
              onClick={() => player.setLoopMode(o.id)}
              className={`rounded-full px-3.5 py-2 text-sm font-bold ${player.loop === o.id ? "bg-[var(--gold)] text-black" : "bg-black/25"}`}>
              {o.label}
            </button>
          ))}
        </div>
        {player.loop === "chapter" && (
          <p className="mt-2 text-sm opacity-90" role="status">
            Drilling {cur?.label} on repeat — pick another dish below to drill that one instead.
          </p>
        )}
      </div>

      <div className="bg-[var(--surface)] p-5 text-[var(--text)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="serif text-xl font-bold">Jump to a dish</h3>
          <div className="flex gap-2">
            <button type="button" aria-expanded={showChapters} onClick={() => setShowChapters((v) => !v)}
              className="rounded-full border border-[var(--border)] px-3.5 py-2 text-sm font-bold">
              {showChapters ? "Hide dishes" : "Show dishes"}
            </button>
            <a href={audiobookSrc} download="menu-audiobook.m4a"
              aria-label="Download the menu audiobook"
              className="flex items-center gap-1 rounded-full border border-[var(--border)] px-3.5 py-2 text-sm font-bold">
              <Download size={15} /> Audio
            </a>
          </div>
        </div>

        {showChapters && (
          <>
            <ol className="mt-3 grid gap-2 sm:grid-cols-2">
              {AUDIOBOOK_CHAPTERS.map((c, i) => {
                const active = player.started && i === player.chapter;
                return (
                  <li key={c.label}>
                    <button type="button" onClick={() => player.jump(i)}
                      aria-label={`Play from ${c.label}, at ${fmtTime(c.at)}`}
                      aria-current={active ? "true" : undefined}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left font-semibold ${
                        active
                          ? "border-[var(--flame)] bg-[var(--surface2)]"
                          : "border-[var(--border)] bg-[var(--surface)]"}`}>
                      <span className="flex min-w-0 items-center gap-2">
                        {active && player.playing
                          ? <Pause size={15} className="shrink-0 text-[var(--flame)]" />
                          : <Play size={15} className="shrink-0 text-[var(--dim)]" />}
                        <span className="truncate">{c.label}</span>
                      </span>
                      <span className="shrink-0 text-sm tabular-nums text-[var(--dim)]">{fmtTime(c.at)}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-2 text-sm text-[var(--dim)]">
              Every jump lands right on the dish name — no lead-in, no dead air. Looping a dish repeats only that dish, and the names pass starts right at Queso.
            </p>
          </>
        )}

        <details className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
          <summary className="cursor-pointer font-bold" aria-label="Read the audiobook script">
            Read along — full narration script
          </summary>
          <div className="mt-3 space-y-3">
            {AUDIOBOOK_CHAPTERS.map((c, i) => (
              <div key={c.label} className={player.started && i === player.chapter ? "rounded-lg bg-[var(--surface2)] p-3" : "p-3"}>
                <button type="button" onClick={() => player.jump(i)}
                  aria-label={`Play ${c.label} from the script`}
                  className="font-bold text-[var(--flame)]">
                  {c.label} · {fmtTime(c.at)}
                </button>
                <p className="mt-1">{c.text}</p>
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}

/** Slim bar above the tab bar, so playback is controllable from every tab. */
export function AudioMiniBar({ player, openPlayer }: { player: Player; openPlayer: () => void }) {
  const cur = AUDIOBOOK_CHAPTERS[player.chapter];
  return (
    <div className="border-b border-[var(--border)] bg-[var(--accent)] text-[var(--on-accent)]" role="region" aria-label="Menu audiobook playing">
      <div className="mx-auto flex max-w-3xl items-center gap-2 px-3 py-2">
        <button type="button" onClick={player.toggle}
          aria-label={player.playing ? "Pause the menu audiobook" : "Play the menu audiobook"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--flame)] text-white">
          {player.playing ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
        </button>
        <button type="button" onClick={openPlayer} aria-label="Open the full audiobook player"
          className="min-w-0 flex-1 text-left">
          <span className="block truncate text-sm font-bold">{cur?.label ?? "Menu audiobook"}</span>
          <span className="block text-xs tabular-nums opacity-80">
            {fmtTime(player.time)} / {fmtTime(player.duration)} · {player.speed}×
            {player.loop === "all" ? " · looping" : player.loop === "chapter" ? " · dish on repeat" : ""}
          </span>
        </button>
        <button type="button" aria-label="Back 15 seconds" onClick={() => player.nudge(-15)}
          className="shrink-0 rounded-full bg-black/25 p-2.5"><RotateCcw size={17} /></button>
        <button type="button" aria-label="Next dish"
          onClick={() => player.jump(Math.min(AUDIOBOOK_CHAPTERS.length - 1, player.chapter + 1))}
          className="shrink-0 rounded-full bg-black/25 p-2.5"><SkipForward size={17} /></button>
        <button type="button" aria-label="Stop and hide the audiobook bar" onClick={player.dismiss}
          className="shrink-0 rounded-full bg-black/25 p-2.5"><X size={17} /></button>
      </div>
      <div className="h-1 bg-black/25">
        <div className="h-full bg-[var(--flame)] transition-all"
          style={{ width: `${player.duration ? (player.time / player.duration) * 100 : 0}%` }} />
      </div>
    </div>
  );
}
