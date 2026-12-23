import { useEffect, useRef, useState } from "react";
import { Coffee, Flame, Pause, Play, RotateCcw, Timer, X } from "lucide-react";

/*
 * Floating Pomodoro study timer. Mounted once at the App root so it stays
 * alive (and keeps counting) across every tab/view, and never unmounts when
 * the audio players run. Collapsed it is a small pill above the bottom nav;
 * tap to expand for controls.
 *
 * Test hook: open the page with ?pomoTest=1 to use 6s focus / 4s break so
 * phase rollover can be verified quickly. Normal use is unaffected.
 */

type Phase = "focus" | "break";

const FOCUS_OPTIONS = [15, 25, 50];
const BREAK_MIN = 5;
const TEST_MODE =
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("pomoTest") === "1";

function loadFocusMin(): number {
  try {
    const v = Number(window.localStorage.getItem("pomo-focus-min"));
    return FOCUS_OPTIONS.includes(v) ? v : 25;
  } catch {
    return 25;
  }
}
function loadCycles(): number {
  try {
    return Math.max(0, Number(window.localStorage.getItem("pomo-cycles")) || 0);
  } catch {
    return 0;
  }
}
function save(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable (private mode / sandbox): timer still works */
  }
}

function fmt(totalSec: number): string {
  const s = Math.max(0, Math.ceil(totalSec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Two-tone chime via WebAudio; no audio asset needed. */
function chime(kind: Phase) {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const notes = kind === "focus" ? [660, 880] : [880, 660];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.22;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.25, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.6);
    });
    window.setTimeout(() => void ctx.close().catch(() => {}), 1600);
  } catch {
    /* audio unavailable: visual state change still signals the phase end */
  }
}

export function PomodoroTimer() {
  const [focusMin, setFocusMin] = useState<number>(loadFocusMin);
  const focusSec = TEST_MODE ? 6 : focusMin * 60;
  const breakSec = TEST_MODE ? 4 : BREAK_MIN * 60;

  const [phase, setPhase] = useState<Phase>("focus");
  const [running, setRunning] = useState(false);
  const [remaining, setRemaining] = useState(focusSec);
  const [cycles, setCycles] = useState<number>(loadCycles);
  const [open, setOpen] = useState(false);
  const [flash, setFlash] = useState(false);
  const endsAtRef = useRef<number | null>(null);
  const phaseRef = useRef<Phase>("focus");
  phaseRef.current = phase;

  const phaseTotal = phase === "focus" ? focusSec : breakSec;

  // Countdown driven by a wall-clock deadline so tab switches, re-renders and
  // background throttling never drift the count.
  useEffect(() => {
    if (!running) return;
    if (endsAtRef.current == null) endsAtRef.current = Date.now() + remaining * 1000;
    const id = window.setInterval(() => {
      if (endsAtRef.current == null) return;
      const left = (endsAtRef.current - Date.now()) / 1000;
      if (left > 0) {
        setRemaining(left);
        return;
      }
      // Phase finished: chime, flash, count the cycle, roll into next phase.
      const finished = phaseRef.current;
      const next: Phase = finished === "focus" ? "break" : "focus";
      if (finished === "focus") {
        setCycles((c) => {
          save("pomo-cycles", String(c + 1));
          return c + 1;
        });
      }
      chime(next);
      setFlash(true);
      window.setTimeout(() => setFlash(false), 4000);
      setPhase(next);
      const nextTotal = next === "focus" ? focusSec : breakSec;
      setRemaining(nextTotal);
      endsAtRef.current = Date.now() + nextTotal * 1000;
    }, 200);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, focusSec, breakSec]);

  // Keep the browser tab title honest while a session runs.
  useEffect(() => {
    if (!running) return;
    const prev = document.title;
    document.title = `${fmt(remaining)} ${phase === "focus" ? "Focus" : "Break"} · FOH Training`;
    return () => {
      document.title = prev;
    };
  }, [running, remaining, phase]);

  const startPause = () => {
    if (running) {
      // Freeze the remaining time; the deadline is rebuilt on resume.
      if (endsAtRef.current != null) setRemaining(Math.max(0, (endsAtRef.current - Date.now()) / 1000));
      endsAtRef.current = null;
      setRunning(false);
    } else {
      endsAtRef.current = Date.now() + remaining * 1000;
      setRunning(true);
    }
  };

  const reset = () => {
    setRunning(false);
    endsAtRef.current = null;
    setPhase("focus");
    setRemaining(focusSec);
    setFlash(false);
  };

  const pickFocus = (min: number) => {
    setFocusMin(min);
    save("pomo-focus-min", String(min));
    if (phase === "focus" && !running) setRemaining(TEST_MODE ? 6 : min * 60);
  };

  const accent = phase === "focus" ? "var(--flame)" : "var(--good)";
  const pct = Math.min(100, Math.max(0, (1 - remaining / phaseTotal) * 100));

  return (
    <div
      data-pomodoro=""
      data-phase={phase}
      data-running={running ? "1" : "0"}
      className="fixed right-3 z-30 flex flex-col items-end gap-2"
      style={{ bottom: "calc(84px + env(safe-area-inset-bottom, 0px))" }}
    >
      {open && (
        <div
          className={`w-[248px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${flash ? "animate-pulse" : ""}`}
          role="dialog"
          aria-label="Pomodoro study timer"
        >
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
              {phase === "focus" ? <Flame size={14} /> : <Coffee size={14} />}
              {phase === "focus" ? "Focus" : "Break"}
            </p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close timer panel"
              className="rounded-full p-1 text-[var(--dim)]">
              <X size={16} />
            </button>
          </div>

          <p className="serif mt-1 text-center text-5xl font-bold tabular-nums" aria-live="off">
            {fmt(remaining)}
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--surface2)]" aria-hidden="true">
            <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${pct}%`, background: accent }} />
          </div>
          <p className="mt-2 text-center text-xs text-[var(--dim)]">
            {cycles} {cycles === 1 ? "session" : "sessions"} completed
          </p>

          <div className="mt-3 flex items-center justify-center gap-2">
            <button type="button" onClick={startPause}
              className="flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-sm font-bold"
              style={{ background: accent, color: "var(--on-accent)" }}>
              {running ? <Pause size={16} /> : <Play size={16} />}
              {running ? "Pause" : remaining < phaseTotal ? "Resume" : "Start"}
            </button>
            <button type="button" onClick={reset} aria-label="Reset timer"
              className="flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border)] px-3 text-sm font-semibold text-[var(--dim)]">
              <RotateCcw size={15} /> Reset
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5" role="group" aria-label="Focus length">
            {FOCUS_OPTIONS.map((min) => (
              <button key={min} type="button" onClick={() => pickFocus(min)} aria-pressed={focusMin === min}
                className={`rounded-full px-2.5 py-1 text-xs font-bold ${focusMin === min ? "text-[var(--on-accent)]" : "text-[var(--dim)] border border-[var(--border)]"}`}
                style={focusMin === min ? { background: "var(--gold)" } : undefined}>
                {min}m
              </button>
            ))}
            <span className="ml-1 text-xs text-[var(--dim)]">/ {BREAK_MIN}m break</span>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={`Pomodoro timer, ${phase}, ${fmt(remaining)} remaining. Tap for controls.`}
        className={`flex items-center gap-2 rounded-full border bg-[var(--surface)] py-2 pl-3 pr-2 shadow-lg ${flash ? "animate-pulse" : ""}`}
        style={{ borderColor: accent }}
      >
        <Timer size={16} style={{ color: accent }} />
        <span className="text-sm font-bold tabular-nums">{fmt(remaining)}</span>
        <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: accent }}>
          {phase === "focus" ? "Focus" : "Break"}
        </span>
        <span
          role="button"
          aria-label={running ? "Pause timer" : "Start timer"}
          onClick={(e) => {
            e.stopPropagation();
            startPause();
          }}
          className="flex h-7 w-7 items-center justify-center rounded-full"
          style={{ background: accent, color: "var(--on-accent)" }}
        >
          {running ? <Pause size={14} /> : <Play size={14} />}
        </span>
      </button>
    </div>
  );
}
