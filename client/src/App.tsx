import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import {
BookOpen, Check, ChevronLeft, ChevronRight, FileText, Flame, GraduationCap, Languages, Layers,
MessagesSquare, Play, RotateCcw, Shuffle, Trophy, UtensilsCrossed, Volume2, Waves, X,
} from "lucide-react";
import { api, type ApiResponse } from "./api";
import {
CHEAT_SHEETS, FLASHCARDS, FOOD_PAIRINGS, MENU_LARGE, MENU_SMALL, PACING, Q1_GUIDE, Q2_GUIDE, Q3_GUIDE,
QUIZ, SCENARIOS, STUDY_PLAN, VIDEOS, WORDS, buildProfile, type AnswerGuide,
} from "./content";
import agaveCheatSheetPdf from "./assets/agave-cocktail-cheat-sheet.pdf";
import stageCheatSheetPdf from "./assets/espiritu-stage-cheat-sheet.pdf";

type Progress = ApiResponse<typeof api, "getProgress">["progress"];
const EMPTY: Progress = { checklist: [], knownCards: [], knownWords: [], quizBest: 0, quizAttempts: 0, scenarioBest: 0, pacingBest: 0 };

type Tab = "today" | "guide" | "cards" | "quiz" | "guests" | "pace" | "say" | "menu" | "videos";

const STAGE_AT = new Date("2026-12-18T17:30:00-07:00").getTime();

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(t);
  }, []);
  const diff = STAGE_AT - now;
  if (diff <= 0) return "Stage time — 3 questions, waves, never guess an allergen.";
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  if (days > 0) return `${days}d ${hours}h to Friday 5:30 PM`;
  if (hours > 0) return `${hours}h ${mins}m to Friday 5:30 PM`;
  return `${mins}m to Friday 5:30 PM — arrive 5:10`;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i] as T; a[i] = a[j] as T; a[j] = tmp;
  }
  return a;
}

export function App() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<Tab>("today");
  const progressQuery = useQuery({ queryKey: ["progress"], queryFn: () => api.getProgress({}) });
  const [local, setLocal] = useState<Progress | null>(null);
  const rawProgress: Progress = local ?? progressQuery.data?.progress ?? EMPTY;
  // Drop saved ids for cards/items that no longer exist so counts stay honest.
  const progress: Progress = {
    ...rawProgress,
    checklist: rawProgress.checklist.filter((id) => STUDY_PLAN.some((d) => d.items.some((i) => i.id === id))),
    knownCards: rawProgress.knownCards.filter((id) => FLASHCARDS.some((c) => c.id === id)),
    knownWords: rawProgress.knownWords.filter((id) => WORDS.some((w) => w.id === id)),
  };

  const save = useMutation({
    mutationFn: (p: Progress) => api.saveProgress({ progress: p }),
    onError: () => {},
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["progress"] }),
  });
  const reset = useMutation({
    mutationFn: () => api.resetProgress({}),
    onSuccess: () => setLocal(EMPTY),
    onError: () => {},
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["progress"] }),
  });

  const update = (patch: Partial<Progress>) => {
    const next = { ...progress, ...patch };
    setLocal(next);
    save.mutate(next);
  };

  const totalChecklist = STUDY_PLAN.reduce((n, d) => n + d.items.length, 0);
  const readiness = Math.round(
    (progress.checklist.length / totalChecklist) * 30 +
    (progress.knownCards.length / FLASHCARDS.length) * 25 +
    (progress.quizBest / 100) * 20 +
    (progress.scenarioBest / 100) * 10 +
    (progress.pacingBest / 100) * 10 +
    (progress.knownWords.length / WORDS.length) * 5,
  );

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "today", label: "Plan", icon: <GraduationCap size={20} /> },
    { id: "guide", label: "Guide", icon: <Languages size={20} /> },
    { id: "cards", label: "Cards", icon: <Layers size={20} /> },
    { id: "quiz", label: "Quiz", icon: <BookOpen size={20} /> },
    { id: "guests", label: "Guests", icon: <MessagesSquare size={20} /> },
    { id: "pace", label: "Pace", icon: <Waves size={20} /> },
    { id: "say", label: "Say it", icon: <Volume2 size={20} /> },
    { id: "menu", label: "Menu", icon: <UtensilsCrossed size={20} /> },
    { id: "videos", label: "Videos", icon: <Play size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-32">
        {tab === "today" && (
          <Today progress={progress} readiness={readiness} update={update} go={setTab}
            onReset={() => reset.mutate()} resetting={reset.isPending} />
        )}
        {tab === "guide" && <Guide />}
        {tab === "cards" && <Cards progress={progress} update={update} />}
        {tab === "quiz" && (
          <McqRunner
            key="quiz" title="The quiz" subtitle={`${QUIZ.length} questions from both cheat sheets. Best score saves.`}
            items={QUIZ.map((q) => ({ id: q.id, kicker: q.topic, prompt: q.q, options: q.options, answer: q.answer, why: q.why }))}
            best={progress.quizBest}
            onFinish={(pct) => update({ quizBest: Math.max(progress.quizBest, pct), quizAttempts: progress.quizAttempts + 1 })}
          />
        )}
        {tab === "guests" && (
          <McqRunner
            key="guests" title="Guest scenarios" subtitle="Pick the response that guides, never bluffs, and fixes early."
            items={SCENARIOS.map((s) => ({ id: s.id, kicker: s.guest, prompt: s.line, options: s.options, answer: s.answer, why: s.why }))}
            best={progress.scenarioBest}
            onFinish={(pct) => update({ scenarioBest: Math.max(progress.scenarioBest, pct) })}
          />
        )}
        {tab === "pace" && (
          <McqRunner
            key="pace" title="Pacing trainer" subtitle="Waves, not courses. Run one table from greet to dessert, in order."
            items={PACING.map((p, i) => ({ id: p.id, kicker: `Step ${i + 1} of ${PACING.length}`, prompt: p.prompt, options: p.options, answer: p.answer, why: p.why }))}
            best={progress.pacingBest} ordered
            onFinish={(pct) => update({ pacingBest: Math.max(progress.pacingBest, pct) })}
          />
        )}
        {tab === "say" && <SayIt progress={progress} update={update} />}
        {tab === "menu" && <Menu />}
        {tab === "videos" && <Videos />}
      </main>

      <nav aria-label="Training sections" className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--border)] bg-[var(--surface)] pb-safe">
        <div className="mx-auto grid max-w-3xl grid-cols-9">
          {tabs.map((t) => (
            <button key={t.id} type="button" onClick={() => setTab(t.id)} aria-pressed={tab === t.id}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 py-2 text-[10px] font-semibold ${tab === t.id ? "text-[var(--flame)]" : "text-[var(--dim)]"}`}>
              {t.icon}{t.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

/* ---------------- Today / study plan ---------------- */

function Today({ progress, readiness, update, go, onReset, resetting }: {
  progress: Progress; readiness: number;
  update: (p: Partial<Progress>) => void; go: (t: Tab) => void;
  onReset: () => void; resetting: boolean;
}) {
  const countdown = useCountdown();
  const [confirmReset, setConfirmReset] = useState(false);
  const toggle = (id: string) =>
    update({ checklist: progress.checklist.includes(id) ? progress.checklist.filter((x) => x !== id) : [...progress.checklist, id] });

  return (
    <div>
      <header className="pt-6">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[var(--flame)]">
          <Flame size={16} /> Espíritu Mesa · Stage Fri Dec 18, 5:30 PM
        </p>
        <h1 className="serif mt-2 text-4xl font-bold leading-tight">Guide. Pace. Confirm.</h1>
        <p className="mt-2 text-base text-[var(--dim)]">
          Ask the 3 questions, pace the table in waves, and never guess an ingredient or allergen.
        </p>
        <p className="mt-3 inline-block rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-[var(--on-accent)]">{countdown}</p>
      </header>

      <section aria-label="Readiness" className="mt-6 rounded-[var(--radius)] bg-[var(--accent)] p-5 text-[var(--on-accent)]">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold opacity-80">Stage readiness</p>
            <p className="serif text-5xl font-bold">{readiness}%</p>
          </div>
          <ul className="text-right text-sm leading-6 opacity-90">
            <li>Cards known {progress.knownCards.length}/{FLASHCARDS.length}</li>
            <li>Quiz best {progress.quizBest}%{progress.quizAttempts ? ` · ${progress.quizAttempts} run${progress.quizAttempts > 1 ? "s" : ""}` : ""}</li>
            <li>Guests {progress.scenarioBest}% · Pace {progress.pacingBest}%</li>
            <li>Words {progress.knownWords.length}/{WORDS.length}</li>
          </ul>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-black/25" role="progressbar" aria-valuenow={readiness} aria-valuemin={0} aria-valuemax={100} aria-label="Stage readiness">
          <div className="h-full rounded-full bg-[var(--gold)] transition-all" style={{ width: `${readiness}%` }} />
        </div>
      </section>

      <section aria-label="The 3 questions" className="mt-6 rounded-[var(--radius)] border-2 border-[var(--flame)] bg-[var(--surface)] p-5">
        <h2 className="serif text-2xl font-bold">The 3 questions — ask every guest</h2>
        <ol className="mt-3 space-y-2 text-lg font-medium">
          <li>1. “Bright and citrusy, or rich and spirit-forward?”</li>
          <li>2. “Any smoke okay, or keep it clean?”</li>
          <li>3. “Spicy, sweet, or neither?”</li>
        </ol>
        <p className="mt-3 text-[var(--dim)]">Then repeat it back: “Bright, a little smoke, medium spice — I've got you.”</p>
        <p className="mt-2 text-[var(--dim)]">What do the answers actually mean? “Bright” = blanco + high-acid citrus, shaken and refreshing. The Guide tab translates every answer — and every food order — into a recommendation.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={() => go("guide")} className="w-full rounded-xl bg-[var(--flame)] px-4 py-3 font-bold text-white">
            Translate the answers →
          </button>
          <button type="button" onClick={() => go("guests")} className="w-full rounded-xl border-2 border-[var(--flame)] bg-[var(--surface)] px-4 py-3 font-bold text-[var(--flame)]">
            Practice on guests →
          </button>
        </div>
      </section>

      <CheatSheets />

      {STUDY_PLAN.map((day) => {
        const done = day.items.filter((i) => progress.checklist.includes(i.id)).length;
        return (
          <section key={day.id} aria-label={`${day.day} study plan`} className="mt-8">
            <div className="flex items-baseline justify-between">
              <h2 className="serif text-2xl font-bold">{day.day} <span className="text-lg font-medium text-[var(--dim)]">· {day.title}</span></h2>
              <span className="text-sm font-bold text-[var(--dim)]">{done}/{day.items.length}</span>
            </div>
            <ul className="mt-3 space-y-2">
              {day.items.map((item) => {
                const checked = progress.checklist.includes(item.id);
                return (
                  <li key={item.id}>
                    <label className={`flex cursor-pointer items-start gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 ${checked ? "opacity-70" : ""}`}>
                      <input type="checkbox" checked={checked} onChange={() => toggle(item.id)}
                        aria-label={item.label} className="mt-1 h-6 w-6 shrink-0 accent-[#c8552e]" />
                      <span>
                        <span className={`block font-semibold ${checked ? "line-through" : ""}`}>{item.label}</span>
                        <span className="block text-sm text-[var(--dim)]">{item.detail}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <div className="mt-10 border-t border-[var(--border)] pt-5">
        {confirmReset ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-semibold">Clear all progress and start over?</p>
            <button type="button" disabled={resetting} onClick={() => { onReset(); setConfirmReset(false); }}
              className="rounded-xl bg-[var(--bad)] px-4 py-2 font-bold text-white">Yes, reset</button>
            <button type="button" onClick={() => setConfirmReset(false)}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-semibold">Keep my progress</button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirmReset(true)} className="flex items-center gap-2 font-semibold text-[var(--dim)]">
            <RotateCcw size={16} /> Reset progress
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------------- Flashcards ---------------- */

function Cards({ progress, update }: { progress: Progress; update: (p: Partial<Progress>) => void }) {
  const decks = useMemo(() => ["All", ...Array.from(new Set(FLASHCARDS.map((c) => c.deck)))], []);
  const [deck, setDeck] = useState("All");
  const [order, setOrder] = useState<string[]>(() => FLASHCARDS.map((c) => c.id));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const pool = FLASHCARDS.filter((c) => deck === "All" || c.deck === deck);
  const ordered = order.map((id) => pool.find((c) => c.id === id)).filter((c): c is NonNullable<typeof c> => Boolean(c));
  const card = ordered[Math.min(idx, ordered.length - 1)] ?? pool[0];
  if (!card) return null;
  const known = progress.knownCards.includes(card.id);

  const move = (dir: number) => { setFlipped(false); setIdx((i) => (i + dir + ordered.length) % ordered.length); };
  const mark = (isKnown: boolean) => {
    const next = isKnown
      ? Array.from(new Set([...progress.knownCards, card.id]))
      : progress.knownCards.filter((x) => x !== card.id);
    update({ knownCards: next });
    move(1);
  };

  return (
    <div className="pt-6">
      <h1 className="serif text-3xl font-bold">Flashcards</h1>
      <p className="mt-1 text-[var(--dim)]">Tap the card to flip. Mark it known only when you can say it without peeking. {progress.knownCards.length}/{FLASHCARDS.length} known.</p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a deck">
        {decks.map((d) => (
          <button key={d} type="button" aria-pressed={deck === d}
            onClick={() => { setDeck(d); setIdx(0); setFlipped(false); }}
            className={`rounded-full px-4 py-2 text-sm font-bold ${deck === d ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
            {d}
          </button>
        ))}
        <button type="button" aria-label="Shuffle deck"
          onClick={() => { setOrder(shuffle(FLASHCARDS.map((c) => c.id))); setIdx(0); setFlipped(false); }}
          className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-bold">
          <Shuffle size={15} /> Shuffle
        </button>
      </div>

      <p className="mt-5 text-sm font-bold uppercase tracking-widest text-[var(--dim)]">
        {card.deck} · {Math.min(idx + 1, ordered.length)} of {ordered.length}{known ? " · known ✓" : ""}
      </p>
      <button type="button" onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? `Answer: ${card.back}. Tap to flip back.` : `Flashcard: ${card.front}. Tap to reveal answer.`}
        className="flip-in mt-2 flex min-h-[280px] w-full flex-col items-center justify-center rounded-[var(--radius)] bg-[var(--accent)] p-6 text-center text-[var(--on-accent)] shadow-lg"
        key={`${card.id}-${flipped}`}>
        {flipped ? (
          <>
            <span className="text-sm font-bold uppercase tracking-widest opacity-70">{card.front}</span>
            <span className="serif mt-3 text-2xl font-semibold leading-snug">{card.back}</span>
            {card.say && <span className="mt-3 rounded-full bg-black/25 px-3 py-1 text-sm font-bold">Say: {card.say}</span>}
          </>
        ) : (
          <>
            <span className="serif text-3xl font-bold leading-tight">{card.front}</span>
            {card.say && <span className="mt-3 text-base opacity-80">Say it: {card.say}</span>}
            <span className="mt-6 text-sm font-semibold opacity-70">Tap to flip</span>
          </>
        )}
      </button>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => mark(false)} className="flex items-center justify-center gap-2 rounded-xl border-2 border-[var(--bad)] bg-[var(--surface)] px-4 py-3 font-bold text-[var(--bad)]">
          <X size={18} /> Still learning
        </button>
        <button type="button" onClick={() => mark(true)} className="flex items-center justify-center gap-2 rounded-xl bg-[var(--good)] px-4 py-3 font-bold text-white">
          <Check size={18} /> I know this
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <button type="button" onClick={() => move(-1)} aria-label="Previous card" className="flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-semibold">
          <ChevronLeft size={18} /> Prev
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Next card" className="flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-semibold">
          Next <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

/* ---------------- MCQ runner (quiz / guests / pace) ---------------- */

type McqItem = { id: string; kicker: string; prompt: string; options: string[]; answer: number; why: string };

function McqRunner({ title, subtitle, items, best, ordered = false, onFinish }: {
  title: string; subtitle: string; items: McqItem[]; best: number; ordered?: boolean;
  onFinish: (pct: number) => void;
}) {
  const [runId, setRunId] = useState(0);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState<McqItem[]>([]);
  const finishedRef = useRef(false);

  const deck = useMemo(() => {
    void runId;
    const base = ordered ? items : shuffle(items);
    // Shuffle option order too, remapping the answer.
    return base.map((item) => {
      const opts = item.options.map((text, i) => ({ text, correct: i === item.answer }));
      const shuffled = shuffle(opts);
      return { ...item, options: shuffled.map((o) => o.text), answer: shuffled.findIndex((o) => o.correct) };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runId]);

  const done = idx >= deck.length;
  const pct = deck.length ? Math.round((score / deck.length) * 100) : 0;

  useEffect(() => {
    if (done && !finishedRef.current) {
      finishedRef.current = true;
      onFinish(pct);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const restart = () => {
    finishedRef.current = false;
    setIdx(0); setPicked(null); setScore(0); setMisses([]); setRunId((r) => r + 1);
  };

  if (done) {
    return (
      <div className="pt-6">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[var(--flame)]"><Trophy size={16} /> {title} complete</p>
        <h1 className="serif mt-2 text-5xl font-bold">{pct}%</h1>
        <p className="mt-2 text-lg text-[var(--dim)]">
          {score} of {deck.length} correct · best {Math.max(best, pct)}%
          {pct === 100 ? " — flawless. Friday-ready." : pct >= 90 ? " — nearly there. Review the misses below." : pct >= 70 ? " — solid. One more run on the misses." : " — good reps. Flip the flashcards, then run it again."}
        </p>
        {misses.length > 0 && (
          <section aria-label="Review your misses" className="mt-6">
            <h2 className="serif text-2xl font-bold">Review the misses</h2>
            <ul className="mt-3 space-y-3">
              {misses.map((m) => (
                <li key={m.id} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
                  <p className="font-semibold">{m.prompt}</p>
                  <p className="mt-1 text-[var(--good)] font-semibold">✓ {m.options[m.answer]}</p>
                  <p className="mt-1 text-sm text-[var(--dim)]">{m.why}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        <button type="button" onClick={restart} className="mt-6 w-full rounded-xl bg-[var(--flame)] px-4 py-3 font-bold text-white">
          Run it again
        </button>
      </div>
    );
  }

  const item = deck[idx] as McqItem;
  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === item.answer) setScore((s) => s + 1);
    else setMisses((m) => [...m, item]);
  };

  return (
    <div className="pt-6">
      <h1 className="serif text-3xl font-bold">{title}</h1>
      <p className="mt-1 text-[var(--dim)]">{subtitle}{best > 0 ? ` Best so far: ${best}%.` : ""}</p>

      <div className="mt-5 flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--surface2)]" role="progressbar"
          aria-valuenow={idx} aria-valuemin={0} aria-valuemax={deck.length} aria-label={`${title} progress`}>
          <div className="h-full bg-[var(--flame)] transition-all" style={{ width: `${(idx / deck.length) * 100}%` }} />
        </div>
        <span className="text-sm font-bold text-[var(--dim)]">{idx + 1}/{deck.length} · {score} ✓</span>
      </div>

      <p className="mt-6 text-sm font-bold uppercase tracking-widest text-[var(--flame)]">{item.kicker}</p>
      <h2 className="serif mt-1 text-2xl font-bold leading-snug">{item.prompt}</h2>

      <div className="mt-5 space-y-3">
        {item.options.map((opt, i) => {
          const isAnswer = i === item.answer;
          const isPicked = i === picked;
          const cls = picked === null
            ? "border-[var(--border)] bg-[var(--surface)]"
            : isAnswer
              ? "border-[var(--good)] bg-[var(--surface)] text-[var(--good)]"
              : isPicked
                ? "border-[var(--bad)] bg-[var(--surface)] text-[var(--bad)]"
                : "border-[var(--border)] bg-[var(--surface)] opacity-60";
          return (
            <button key={i} type="button" onClick={() => choose(i)} disabled={picked !== null}
              aria-label={`Option ${i + 1}: ${opt}`}
              className={`w-full rounded-[var(--radius)] border-2 p-4 text-left text-base font-medium ${cls}`}>
              {picked !== null && isAnswer ? "✓ " : picked !== null && isPicked ? "✗ " : ""}{opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="mt-5 rounded-[var(--radius)] bg-[var(--surface2)] p-4" role="status">
          <p className="font-bold">{picked === item.answer ? "Exactly right." : "Not quite — here's the move:"}</p>
          <p className="mt-1">{item.why}</p>
          <button type="button" onClick={() => { setPicked(null); setIdx((i) => i + 1); }}
            className="mt-4 w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)]">
            {idx + 1 >= deck.length ? "See my score" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- Pronunciation ---------------- */

function SayIt({ progress, update }: { progress: Progress; update: (p: Partial<Progress>) => void }) {
  const [revealed, setRevealed] = useState<string[]>([]);
  const toggleKnown = (id: string) =>
    update({ knownWords: progress.knownWords.includes(id) ? progress.knownWords.filter((x) => x !== id) : [...progress.knownWords, id] });

  return (
    <div className="pt-6">
      <h1 className="serif text-3xl font-bold">Say it right</h1>
      <p className="mt-1 text-[var(--dim)]">
        Read the word, say it out loud, then tap to check. Mark it known when it rolls off clean.
        {" "}{progress.knownWords.length}/{WORDS.length} known.
      </p>
      <ul className="mt-5 space-y-3">
        {WORDS.map((w) => {
          const open = revealed.includes(w.id);
          const known = progress.knownWords.includes(w.id);
          return (
            <li key={w.id} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="serif text-2xl font-bold">{w.word}</p>
                  <p className="text-sm text-[var(--dim)]">{w.note}</p>
                </div>
                <button type="button" aria-pressed={known} aria-label={`Mark ${w.word} as ${known ? "not known" : "known"}`}
                  onClick={() => toggleKnown(w.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${known ? "bg-[var(--good)] text-white" : "border border-[var(--border)]"}`}>
                  {known ? "✓ Known" : "Know it?"}
                </button>
              </div>
              {open ? (
                <p className="mt-3 rounded-xl bg-[var(--surface2)] px-4 py-3 text-lg font-bold" role="status">{w.say}</p>
              ) : (
                <button type="button" onClick={() => setRevealed((r) => [...r, w.id])}
                  aria-label={`Reveal pronunciation of ${w.word}`}
                  className="mt-3 w-full rounded-xl border border-dashed border-[var(--dim)] px-4 py-3 font-semibold text-[var(--dim)]">
                  Say it first — then tap to check
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------------- Menu reference ---------------- */

function Menu() {
  return (
    <div className="pt-6">
      <h1 className="serif text-3xl font-bold">Menu anchors</h1>
      <p className="mt-1 text-[var(--dim)]">
        Published menu (July 2025 images, espiritumesa.com) — latest public version, not guaranteed Friday.
        Seafood/raw rotates daily; larges are built for sharing. Confirm market prices + seasonal items that night.
      </p>

      <div className="mt-5 rounded-[var(--radius)] border-2 border-[var(--bad)] bg-[var(--surface)] p-5">
        <h2 className="serif text-xl font-bold text-[var(--bad)]">Allergy central</h2>
        <p className="mt-1">Nuts, dairy, egg whites, shellfish — across food <em>and</em> cocktails. Agave drinks also hide sesame and gluten (beer/soy). Ask how allergies are flagged to kitchen/bar. Never guess an ingredient.</p>
      </div>

      <section aria-label="Pequeños bocados" className="mt-7">
        <h2 className="serif text-2xl font-bold">Pequeños bocados <span className="text-base font-medium text-[var(--dim)]">small</span></h2>
        <ul className="mt-3 divide-y divide-[var(--border)] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4">
          {MENU_SMALL.map((m) => (
            <li key={m.name} className="flex items-baseline justify-between gap-4 py-3">
              <span>{m.name}</span><span className="font-bold">{m.price}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Bocados grandes" className="mt-7">
        <h2 className="serif text-2xl font-bold">Bocados grandes <span className="text-base font-medium text-[var(--dim)]">large / shared</span></h2>
        <ul className="mt-3 divide-y divide-[var(--border)] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4">
          {MENU_LARGE.map((m) => (
            <li key={m.name} className="flex items-baseline justify-between gap-4 py-3">
              <span>{m.name}</span><span className="font-bold">{m.price}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Secret cocktails" className="mt-7 rounded-[var(--radius)] bg-[var(--accent)] p-5 text-[var(--on-accent)]">
        <h2 className="serif text-2xl font-bold">Cocktails — deliberately secret</h2>
        <p className="mt-2 opacity-90">Curated annually, no online “spoilers,” drinks can be strong. Choose-your-own-adventure: the guest describes likes and trusts the bartender.</p>
        <ul className="mt-4 space-y-3">
          <li><strong>The Phoenix</strong> — semi-spicy margarita, set ablaze.</li>
          <li><strong>Los Caídos</strong> — skull vessel; margarita / piña colada / mai tai hybrid.</li>
          <li><strong>Chee-Chen Eet-Za</strong> — Mayan-temple vessel.</li>
        </ul>
      </section>

      <section aria-label="Agave in one breath" className="mt-7 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="serif text-2xl font-bold">Agave in one breath</h2>
        <p className="mt-2"><strong>Blanco</strong> bright/clean · <strong>Reposado</strong> oak-rested, vanilla · <strong>Añejo</strong> aged, rich, sipping · <strong>Mezcal</strong> varied agaves, smoky/earthy.</p>
        <p className="mt-2 text-[var(--dim)]">Bright/citrus → oysters, ceviche. Smoke/reposado → birria, steak.</p>
        <p className="mt-3 font-semibold">Ask in a lull: seat numbering? Allergen flagging? Who runs cocktails? Fire-garnish safety? “What do your best servers do that others don't?”</p>
      </section>
    </div>
  );
}

/* ---------------- Videos ---------------- */

function Videos() {
  return (
    <div className="pt-6">
      <h1 className="serif text-3xl font-bold">Watch & learn</h1>
      <p className="mt-1 text-[var(--dim)]">
        Real people, real service — agave basics plus the carries and the full stages of service. If an embed won't play in-app, use the YouTube link under it.
      </p>
      <div className="mt-6 space-y-8">
        {VIDEOS.map((v) => (
          <article key={v.id} aria-label={v.title}>
            <p className="text-sm font-bold uppercase tracking-widest text-[var(--flame)]">{v.topic} · {v.runtime}</p>
            <h2 className="serif mt-1 text-2xl font-bold leading-snug">{v.title}</h2>
            <p className="mt-1 text-sm font-semibold text-[var(--dim)]">{v.channel} on YouTube</p>
            <div className="mt-3 aspect-video w-full overflow-hidden rounded-[var(--radius)] bg-black">
              <iframe
                src={v.embed}
                title={v.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full border-0"
              />
            </div>
            <p className="mt-3"><strong>What it teaches:</strong> {v.teaches}</p>
            <p className="mt-1 text-[var(--dim)]"><strong className="text-[var(--text)]">Watch for:</strong> {v.watchFor}</p>
            <a href={v.url} target="_blank" rel="noreferrer"
              aria-label={`Watch ${v.title} on YouTube`}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[var(--flame)] px-4 py-3 font-bold text-white">
              <Play size={18} /> Watch on YouTube ({v.runtime})
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Cheat sheets (PDF links + full text) ---------------- */

const CHEAT_SHEET_PDFS: Record<string, string> = {
  agave: agaveCheatSheetPdf,
  stage: stageCheatSheetPdf,
};

function CheatSheets() {
  return (
    <section aria-label="Cheat sheets" className="mt-8">
      <h2 className="serif text-2xl font-bold">Your cheat sheets</h2>
      <p className="mt-1 text-[var(--dim)]">Open the original one-pagers, or read the full text right here.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {CHEAT_SHEETS.map((sheet) => (
          <a key={sheet.id} href={CHEAT_SHEET_PDFS[sheet.id]} target="_blank" rel="noreferrer"
            aria-label={`Open the ${sheet.title} PDF`}
            className="flex items-center gap-3 rounded-[var(--radius)] bg-[var(--accent)] p-4 font-bold text-[var(--on-accent)]">
            <FileText size={24} className="shrink-0" />
            <span>{sheet.title}<span className="block text-sm font-semibold opacity-80">Open PDF ↗</span></span>
          </a>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        {CHEAT_SHEETS.map((sheet) => (
          <details key={sheet.id} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
            <summary className="serif cursor-pointer text-xl font-bold" aria-label={`Read the full ${sheet.title}`}>
              {sheet.title} — full text
            </summary>
            <p className="mt-2 font-semibold text-[var(--flame)]">{sheet.subtitle}</p>
            {sheet.sections.map((sec) => (
              <div key={sec.heading} className="mt-4">
                <h3 className="font-bold uppercase tracking-wide text-[var(--dim)]">{sec.heading}</h3>
                <ul className="mt-1 space-y-1.5">
                  {sec.lines.map((line, i) => <li key={i}>{line}</li>)}
                </ul>
              </div>
            ))}
            <a href={CHEAT_SHEET_PDFS[sheet.id]} target="_blank" rel="noreferrer"
              aria-label={`Open the ${sheet.title} PDF`}
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[var(--flame)] px-4 py-3 font-bold text-white">
              <FileText size={18} /> Open the PDF
            </a>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Guide: translator + food orders ---------------- */

function AnswerCard({ guide }: { guide: AnswerGuide }) {
  return (
    <article className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="serif text-xl font-bold">“{guide.label}”</h3>
      <p className="mt-2">{guide.means}</p>
      <dl className="mt-3 space-y-2">
        <div><dt className="font-bold text-[var(--flame)]">Steer toward</dt><dd>{guide.spirit}</dd></div>
        <div><dt className="font-bold text-[var(--flame)]">How it's built</dt><dd>{guide.build}</dd></div>
        <div><dt className="font-bold text-[var(--flame)]">Tastes like</dt><dd>{guide.tastesLike}</dd></div>
        <div><dt className="font-bold text-[var(--flame)]">Say this</dt><dd className="font-medium">{guide.say}</dd></div>
        <div><dt className="font-bold text-[var(--bad)]">Avoid</dt><dd>{guide.avoid}</dd></div>
      </dl>
    </article>
  );
}

function ChoiceRow({ label, options, value, onPick }: {
  label: string; options: { id: string; label: string }[]; value: string; onPick: (id: string) => void;
}) {
  return (
    <fieldset className="mt-5">
      <legend className="serif text-xl font-bold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onPick(o.id)}
            className={`rounded-full px-4 py-2.5 font-bold ${value === o.id ? "bg-[var(--flame)] text-white" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Guide() {
  const [q1, setQ1] = useState("bright");
  const [q2, setQ2] = useState("clean");
  const [q3, setQ3] = useState("neither");
  const [heat, setHeat] = useState(5);
  const [dish, setDish] = useState(FOOD_PAIRINGS[0]?.id ?? "");
  const profile = buildProfile(q1, q2, q3, heat);
  const food = FOOD_PAIRINGS.find((f) => f.id === dish) ?? FOOD_PAIRINGS[0];

  return (
    <div className="pt-6">
      <h1 className="serif text-3xl font-bold">The translator</h1>
      <p className="mt-1 text-[var(--dim)]">
        The 3 questions only help if you know what the answers mean. Pick what the guest said — get the
        recommendation, the exact line to say, and what to tell the bartender. Then learn why each answer
        points where it points, and do the same for food orders.
      </p>

      <section aria-label="Build a recommendation from the 3 answers" className="mt-6 rounded-[var(--radius)] border-2 border-[var(--flame)] bg-[var(--surface)] p-5">
        <h2 className="serif text-2xl font-bold">Guest said…</h2>
        <ChoiceRow label="1. Bright and citrusy, or rich and spirit-forward?"
          options={Q1_GUIDE.map((g) => ({ id: g.id, label: g.label }))} value={q1} onPick={setQ1} />
        <ChoiceRow label="2. Any smoke okay, or keep it clean?"
          options={Q2_GUIDE.map((g) => ({ id: g.id, label: g.label }))} value={q2} onPick={setQ2} />
        <ChoiceRow label="3. Spicy, sweet, or neither?"
          options={Q3_GUIDE.map((g) => ({ id: g.id, label: g.label }))} value={q3} onPick={setQ3} />
        {q3 === "spicy" && (
          <div className="mt-5">
            <label htmlFor="heat" className="serif text-xl font-bold">Heat: {heat}/10</label>
            <input id="heat" type="range" min={1} max={10} step={1} value={heat}
              aria-label={`Heat level ${heat} of 10`}
              onChange={(e) => setHeat(Number(e.target.value))} className="mt-2 w-full accent-[#c8552e]" />
            <p className="text-sm text-[var(--dim)]">
              1–3 gentle tingle · 4–6 proper kick · 7+ warn them, it's serious · 9–10 dare territory
            </p>
          </div>
        )}

        <div className="mt-6 rounded-[var(--radius)] bg-[var(--accent)] p-5 text-[var(--on-accent)]" role="status" aria-label="Combined recommendation">
          <p className="text-sm font-bold uppercase tracking-widest opacity-80">Recommendation profile</p>
          <h3 className="serif mt-1 text-3xl font-bold">{profile.headline}</h3>
          <dl className="mt-3 space-y-2">
            <div><dt className="font-bold text-[var(--gold)]">Spirit</dt><dd>{profile.spirit}</dd></div>
            <div><dt className="font-bold text-[var(--gold)]">Build</dt><dd>{profile.build}</dd></div>
            <div><dt className="font-bold text-[var(--gold)]">Say to the guest</dt><dd className="font-medium">{profile.say}</dd></div>
            <div><dt className="font-bold text-[var(--gold)]">Tell the bartender</dt><dd>{profile.ticket}</dd></div>
            <div><dt className="font-bold text-[var(--gold)]">Why it works</dt><dd>{profile.why}</dd></div>
            <div><dt className="font-bold text-[var(--gold)]">Don't drift</dt><dd>{profile.avoid}</dd></div>
          </dl>
          <p className="mt-3 text-sm opacity-80">Always add allergies to the ticket. Two sips in: “How's that landing?” — fix early.</p>
        </div>
      </section>

      <section aria-label="What each answer means" className="mt-10">
        <h2 className="serif text-2xl font-bold">What each answer really means</h2>
        <p className="mt-1 text-[var(--dim)]">Yes, bright = blanco. Here's the rest of the story, answer by answer.</p>
        <h3 className="serif mt-6 text-xl font-bold text-[var(--flame)]">Q1 · Bright or rich?</h3>
        <div className="mt-3 space-y-3">{Q1_GUIDE.map((g) => <AnswerCard key={g.id} guide={g} />)}</div>
        <h3 className="serif mt-6 text-xl font-bold text-[var(--flame)]">Q2 · Smoke or clean?</h3>
        <div className="mt-3 space-y-3">{Q2_GUIDE.map((g) => <AnswerCard key={g.id} guide={g} />)}</div>
        <h3 className="serif mt-6 text-xl font-bold text-[var(--flame)]">Q3 · Spicy, sweet, or neither?</h3>
        <div className="mt-3 space-y-3">{Q3_GUIDE.map((g) => <AnswerCard key={g.id} guide={g} />)}</div>
      </section>

      <section aria-label="Food order translator" className="mt-10">
        <h2 className="serif text-2xl font-bold">They ordered food — now what do they drink?</h2>
        <p className="mt-1 text-[var(--dim)]">Same trick, other direction: the dish tells you the drink. Tap what they ordered.</p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a dish">
          {FOOD_PAIRINGS.map((f) => (
            <button key={f.id} type="button" aria-pressed={dish === f.id} onClick={() => setDish(f.id)}
              className={`rounded-full px-4 py-2.5 text-sm font-bold ${dish === f.id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
              {f.dish}
            </button>
          ))}
        </div>
        {food && (
          <article className="mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5" role="status" aria-label={`Pairing for ${food.dish}`}>
            <h3 className="serif text-2xl font-bold">{food.dish}</h3>
            <p className="text-sm font-semibold text-[var(--dim)]">{food.detail}</p>
            <dl className="mt-3 space-y-2">
              <div><dt className="font-bold text-[var(--flame)]">Drink direction</dt><dd>{food.direction}</dd></div>
              <div><dt className="font-bold text-[var(--flame)]">Why it works</dt><dd>{food.why}</dd></div>
              <div><dt className="font-bold text-[var(--flame)]">Say this</dt><dd className="font-medium">{food.say}</dd></div>
              <div><dt className="font-bold text-[var(--bad)]">Avoid</dt><dd>{food.avoid}</dd></div>
            </dl>
          </article>
        )}
        <p className="mt-4 text-[var(--dim)]">
          The pattern underneath all of it: acid cuts fat and lifts raw seafood, smoke and oak stand up to
          char and beef, sweetness calms chile heat. Learn the pattern and you can pair anything on the menu.
        </p>
      </section>
    </div>
  );
}
