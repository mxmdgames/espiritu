import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import {
BookOpen, Check, ChevronLeft, ChevronRight, ClipboardCheck, Flame, GraduationCap, Languages, Layers,
MessagesSquare, Play, RotateCcw, Search, Shuffle, Timer, Trophy, UtensilsCrossed, Volume2, Waves, X,
} from "lucide-react";
import { api, type ApiResponse } from "./api";
import {
ALLERGIES, CHEAT_SHEETS, DISHES, FLASHCARDS, FOH_EXAM, FOOD_PAIRINGS, PACING, Q1_GUIDE, Q2_GUIDE, Q3_GUIDE,
QUIZ, SCENARIOS, SELL_DRILLS, SERVICE_SIM, STUDY_PLAN, VIDEOS, WORDS, buildProfile, type AnswerGuide,
} from "./content";
import { AudioBook, AudioMiniBar, useAudiobook, type Player } from "./AudioBook";
import { OneLines } from "./OneLines";
import { PomodoroTimer } from "./Pomodoro";
import { AllergyDrill } from "./AllergyDrill";

type Progress = ApiResponse<typeof api, "getProgress">["progress"];
const EMPTY: Progress = { checklist: [], knownCards: [], knownWords: [], quizBest: 0, quizAttempts: 0, scenarioBest: 0, pacingBest: 0, examBest: 0, serviceBest: 0, notes: {} };

type Tab = "today" | "guide" | "cards" | "quiz" | "guests" | "pace" | "say" | "menu" | "test" | "videos";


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
  const player = useAudiobook();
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
    { id: "test", label: "Test", icon: <ClipboardCheck size={20} /> },
    { id: "videos", label: "Videos", icon: <Play size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-32">
        {tab === "today" && (
          <Today progress={progress} readiness={readiness} update={update} go={setTab} player={player}
            onReset={() => reset.mutate()} resetting={reset.isPending} />
        )}
        {tab === "guide" && <Guide />}
        {tab === "cards" && (
          <>
            <AllergyDrill />
            <div className="mt-10 border-t border-[var(--border)] pt-2">
              <Cards progress={progress} update={update} />
            </div>
          </>
        )}
        {tab === "quiz" && (
          <McqRunner
            key="quiz" title="The quiz" subtitle={`${QUIZ.length} questions: agave, guiding guests, pacing, and the fall/winter 2026 menu spec. Best score saves.`}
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
        {tab === "test" && <FohTest progress={progress} update={update} />}
        {tab === "videos" && <Videos />}
      </main>

      {player.element}
      <PomodoroTimer />
      <nav aria-label="Training sections" className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--border)] bg-[var(--surface)] pb-safe">
        {player.started && tab !== "today" && (
          <AudioMiniBar player={player} openPlayer={() => setTab("today")} />
        )}
        <div className="mx-auto grid max-w-3xl grid-cols-10">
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

function Today({ progress, readiness, update, go, onReset, resetting, player }: {
  progress: Progress; readiness: number;
  update: (p: Partial<Progress>) => void; go: (t: Tab) => void;
  onReset: () => void; resetting: boolean; player: Player;
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const toggle = (id: string) =>
    update({ checklist: progress.checklist.includes(id) ? progress.checklist.filter((x) => x !== id) : [...progress.checklist, id] });

  return (
    <div>
      <header className="pt-6">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[var(--flame)]">
          <Flame size={16} /> FOH Training · Fall/winter 2026 menu
        </p>
        <h1 className="serif mt-2 text-4xl font-bold leading-tight">Guide. Pace. Confirm.</h1>
        <p className="mt-2 text-base text-[var(--dim)]">
          You have the job — now master the actual menu. Ask the 3 questions, pace the table in waves, know every allergy and sub, and never guess an ingredient.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => go("menu")} className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)]">20-dish menu spec →</button>
          <button type="button" onClick={() => go("test")} className="rounded-full bg-[var(--flame)] px-4 py-2 text-sm font-bold text-white">FOH Test prep →</button>
          <button type="button" onClick={() => go("cards")} className="rounded-full border-2 border-[var(--bad)] bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--bad)]">Allergy drill →</button>
        </div>
      </header>

      <OneLines />

      <AudioBook player={player} />

      <section aria-label="Readiness" className="mt-6 rounded-[var(--radius)] bg-[var(--accent)] p-5 text-[var(--on-accent)]">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold opacity-80">Test readiness</p>
            <p className="serif text-5xl font-bold">{readiness}%</p>
          </div>
          <ul className="text-right text-sm leading-6 opacity-90">
            <li>Cards known {progress.knownCards.length}/{FLASHCARDS.length}</li>
            <li>Quiz best {progress.quizBest}%{progress.quizAttempts ? ` · ${progress.quizAttempts} run${progress.quizAttempts > 1 ? "s" : ""}` : ""}</li>
            <li>Guests {progress.scenarioBest}% · Pace {progress.pacingBest}%</li>
            <li>FOH exam {progress.examBest}% · Service sim {progress.serviceBest}%</li>
            <li>Words {progress.knownWords.length}/{WORDS.length}</li>
          </ul>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-black/25" role="progressbar" aria-valuenow={readiness} aria-valuemin={0} aria-valuemax={100} aria-label="Test readiness">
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
          {pct === 100 ? " — flawless. Test-ready." : pct >= 90 ? " — nearly there. Review the misses below." : pct >= 70 ? " — solid. One more run on the misses." : " — good reps. Flip the flashcards, then run it again."}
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

/* ---------------- Menu spec + allergy filter ---------------- */

function DishCard({ dish, highlight }: { dish: (typeof DISHES)[number]; highlight?: string }) {
  return (
    <article className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
      <h3 className="serif text-xl font-bold">{dish.name}</h3>
      <p className="mt-1">{dish.components}</p>
      <p className="mt-2 text-sm">
        <span className="font-bold text-[var(--bad)]">Allergies:</span>{" "}
        {dish.allergies.map((a, i) => (
          <span key={a}>
            {i > 0 ? ", " : ""}
            {a === highlight ? <strong className="rounded bg-[var(--surface2)] px-1">{a}</strong> : a}
          </span>
        ))}
      </p>
      <p className="mt-1 text-sm">
        <span className="font-bold text-[var(--good)]">Substitutions:</span> {dish.subs}
      </p>
      {dish.note && (
        <p className="mt-2 rounded-xl border-2 border-[var(--flame)] bg-[var(--surface2)] p-3 text-sm font-semibold">
          ⚠ {dish.note}
        </p>
      )}
    </article>
  );
}

function Menu() {
  const [query, setQuery] = useState("");
  const [allergy, setAllergy] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const matchesSearch = (d: (typeof DISHES)[number]) =>
    !q || `${d.name} ${d.components} ${d.allergies.join(" ")} ${d.subs}`.toLowerCase().includes(q);

  const contains = DISHES.filter((d) => (!allergy || d.allergies.includes(allergy)) && matchesSearch(d));
  const notListed = allergy ? DISHES.filter((d) => !d.allergies.includes(allergy) && matchesSearch(d)) : [];
  const cevicheConfirm = allergy === "Shellfish" ? DISHES.find((d) => d.id === "ceviche") : undefined;

  return (
    <div className="pt-6">
      <h1 className="serif text-3xl font-bold">Fall/winter 2026 menu</h1>
      <p className="mt-1 text-[var(--dim)]">
        All {DISHES.length} dishes from the spec sheet — components, allergies, and substitutions exactly as
        listed. Search a dish or ingredient, or pick an allergy to see every dish that contains it and what
        subs exist.
      </p>

      <div className="mt-5 rounded-[var(--radius)] border-2 border-[var(--bad)] bg-[var(--surface)] p-5">
        <h2 className="serif text-xl font-bold text-[var(--bad)]">Allergy central</h2>
        <p className="mt-1">
          Onion and garlic are in nearly everything. Dairy, avocado, gluten, and shellfish run through the
          menu; honey, nuts, egg, sesame, and fish hide where guests won't expect them — and cocktails hide
          nuts, dairy, egg white, sesame, and gluten too. Flag every allergy, confirm with the kitchen/bar,
          never guess an ingredient.
        </p>
      </div>

      <label className="mt-6 block">
        <span className="serif text-xl font-bold">Search dishes & ingredients</span>
        <span className="mt-2 flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4">
          <Search size={18} className="shrink-0 text-[var(--dim)]" />
          <input
            type="search" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: romesco, Magi onion, honey, farro…"
            aria-label="Search dishes and ingredients"
            className="w-full bg-transparent py-3 outline-none"
          />
        </span>
      </label>

      <fieldset className="mt-6">
        <legend className="serif text-xl font-bold">Pick an allergy</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" aria-pressed={allergy === null} onClick={() => setAllergy(null)}
            className={`rounded-full px-4 py-2.5 text-sm font-bold ${allergy === null ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
            All {DISHES.length} dishes
          </button>
          {ALLERGIES.map((a) => {
            const count = DISHES.filter((d) => d.allergies.includes(a)).length;
            return (
              <button key={a} type="button" aria-pressed={allergy === a}
                onClick={() => setAllergy(allergy === a ? null : a)}
                aria-label={`Show dishes containing ${a} (${count} dishes)`}
                className={`rounded-full px-4 py-2.5 text-sm font-bold ${allergy === a ? "bg-[var(--bad)] text-white" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
                {a} · {count}
              </button>
            );
          })}
        </div>
      </fieldset>

      {allergy ? (
        <>
          <h2 className="serif mt-7 text-2xl font-bold">
            Contains {allergy} — {contains.length} dish{contains.length === 1 ? "" : "es"}
          </h2>
          <p className="mt-1 text-[var(--dim)]">Each card shows the substitutions the spec sheet allows. “None” means steer the guest elsewhere.</p>
          <div className="mt-4 space-y-3">
            {contains.map((d) => <DishCard key={d.id} dish={d} highlight={allergy} />)}
            {contains.length === 0 && <p className="text-[var(--dim)]">No dishes match that search.</p>}
          </div>

          {cevicheConfirm && (
            <div className="mt-6">
              <h2 className="serif text-2xl font-bold text-[var(--flame)]">Confirm with kitchen</h2>
              <p className="mt-1 text-[var(--dim)]">
                Not printed as shellfish — but the handwritten note on the spec sheet says “aguachili rojo →
                shellfish.” Check which aguachili is on it tonight.
              </p>
              <div className="mt-3"><DishCard dish={cevicheConfirm} /></div>
            </div>
          )}

          <h2 className="serif mt-7 text-2xl font-bold">Not listed with {allergy} — {notListed.length}</h2>
          <p className="mt-1 text-[var(--dim)]">
            The spec sheet doesn't list {allergy} for these. That's not a guarantee — cross-contact and
            tonight's prep are kitchen questions. Always flag the allergy.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {notListed.map((d) => (
              <li key={d.id} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold">{d.name}</li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h2 className="serif mt-7 text-2xl font-bold">
            {q ? `${contains.length} match${contains.length === 1 ? "" : "es"}` : "Every dish"}
          </h2>
          <div className="mt-4 space-y-3">
            {contains.map((d) => <DishCard key={d.id} dish={d} />)}
            {contains.length === 0 && <p className="text-[var(--dim)]">Nothing on the spec sheet matches “{query}”. Try an ingredient — or check the spelling against the sheet.</p>}
          </div>
        </>
      )}

      <section aria-label="Secret cocktails" className="mt-8 rounded-[var(--radius)] bg-[var(--accent)] p-5 text-[var(--on-accent)]">
        <h2 className="serif text-2xl font-bold">Cocktails — deliberately secret</h2>
        <p className="mt-2 opacity-90">Curated annually, no online “spoilers,” drinks can be strong. Choose-your-own-adventure: the guest describes likes and trusts the bartender.</p>
        <ul className="mt-4 space-y-3">
          <li><strong>The Phoenix</strong> — semi-spicy margarita, set ablaze.</li>
          <li><strong>Los Caídos</strong> — skull vessel; margarita / piña colada / mai tai hybrid.</li>
          <li><strong>Chee-Chen Eet-Za</strong> — Mayan-temple vessel.</li>
        </ul>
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

/* ---------------- Reference sheets (full text) ---------------- */

function CheatSheets() {
  return (
    <section aria-label="Reference sheets" className="mt-8">
      <h2 className="serif text-2xl font-bold">Reference sheets</h2>
      <p className="mt-1 text-[var(--dim)]">The full fall/winter 2026 menu spec and the agave guide, right here.</p>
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
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------------- FOH Test prep ---------------- */

function FillIn({ id, label, prompt, progress, update }: {
  id: string; label: string; prompt: string;
  progress: Progress; update: (p: Partial<Progress>) => void;
}) {
  const saved = progress.notes[id] ?? "";
  const [draft, setDraft] = useState<string | null>(null);
  const value = draft ?? saved;
  return (
    <div className="rounded-[var(--radius)] border-2 border-dashed border-[var(--gold)] bg-[var(--surface)] p-4">
      <p className="font-bold text-[var(--gold)]">✎ Ask trainer — {label}</p>
      <p className="mt-1 text-sm text-[var(--dim)]">{prompt}</p>
      <label className="mt-3 block">
        <span className="sr-only">Your answer for {label}</span>
        <textarea
          value={value} rows={3} maxLength={4000}
          placeholder="Type what your trainer tells you…"
          aria-label={`Fill in: ${label}`}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            if (draft !== null && draft !== saved) update({ notes: { ...progress.notes, [id]: draft } });
            setDraft(null);
          }}
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 outline-none"
        />
      </label>
      <div className="mt-2 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[var(--dim)]">
          {draft !== null && draft !== saved ? "Unsaved changes" : saved ? "✓ Saved" : "Not filled in yet"}
        </p>
        <button type="button"
          disabled={draft === null || draft === saved}
          aria-label={`Save answer for ${label}`}
          onClick={() => {
            if (draft !== null) update({ notes: { ...progress.notes, [id]: draft } });
            setDraft(null);
          }}
          className="rounded-xl bg-[var(--accent)] px-5 py-2.5 font-bold text-[var(--on-accent)] disabled:opacity-40">
          Save
        </button>
      </div>
    </div>
  );
}

function MockExam({ progress, update }: { progress: Progress; update: (p: Partial<Progress>) => void }) {
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);

  const q = FOH_EXAM[idx];
  const gradable = FOH_EXAM.filter((x) => x.answer);
  const graded = gradable.filter((x) => x.id in results);
  const correct = graded.filter((x) => results[x.id]).length;

  const restart = () => { setIdx(0); setTyped(""); setRevealed(false); setResults({}); setDone(false); };

  if (done || !q) {
    const pct = gradable.length ? Math.round((correct / gradable.length) * 100) : 0;
    const misses = gradable.filter((x) => results[x.id] === false);
    const unfilled = FOH_EXAM.filter((x) => x.askTrainer && !(progress.notes[x.id] ?? "").trim());
    return (
      <div className="mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[var(--flame)]"><Trophy size={16} /> Mock exam complete</p>
        <p className="serif mt-2 text-5xl font-bold">{pct}%</p>
        <p className="mt-2 text-[var(--dim)]">
          {correct} of {gradable.length} spec-sheet questions · best {Math.max(progress.examBest, pct)}%.
          {unfilled.length > 0
            ? ` ${unfilled.length} ask-trainer question${unfilled.length === 1 ? "" : "s"} still blank — those are the ones that can sink you, so get them filled.`
            : " Every ask-trainer blank is filled in. That's the whole test covered."}
        </p>
        {misses.length > 0 && (
          <>
            <h3 className="serif mt-5 text-xl font-bold">Review the misses</h3>
            <ul className="mt-2 space-y-3">
              {misses.map((m) => (
                <li key={m.id} className="rounded-xl bg-[var(--surface2)] p-4">
                  <p className="font-semibold">{m.part} Q{m.n}. {m.q}</p>
                  <p className="mt-1">{m.answer}</p>
                </li>
              ))}
            </ul>
          </>
        )}
        <button type="button" onClick={restart} className="mt-5 w-full rounded-xl bg-[var(--flame)] px-4 py-3 font-bold text-white">
          Run the mock exam again
        </button>
      </div>
    );
  }

  const advance = (gotIt: boolean | null) => {
    const nextResults = gotIt === null ? results : { ...results, [q.id]: gotIt };
    setResults(nextResults);
    setTyped(""); setRevealed(false);
    if (idx + 1 >= FOH_EXAM.length) {
      const g = FOH_EXAM.filter((x) => x.answer);
      const c = g.filter((x) => nextResults[x.id]).length;
      const pct = g.length ? Math.round((c / g.length) * 100) : 0;
      update({ examBest: Math.max(progress.examBest, pct) });
      setDone(true);
    } else {
      setIdx(idx + 1);
    }
  };

  return (
    <div className="mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--surface2)]" role="progressbar"
          aria-valuenow={idx} aria-valuemin={0} aria-valuemax={FOH_EXAM.length} aria-label="Mock exam progress">
          <div className="h-full bg-[var(--flame)] transition-all" style={{ width: `${(idx / FOH_EXAM.length) * 100}%` }} />
        </div>
        <span className="text-sm font-bold text-[var(--dim)]">{idx + 1}/{FOH_EXAM.length}</span>
      </div>

      <p className="mt-5 text-sm font-bold uppercase tracking-widest text-[var(--flame)]">
        Part {q.part === "Food" ? "1 · Food" : "2 · Bar"} — Question {q.n}
      </p>
      <h3 className="serif mt-1 text-2xl font-bold leading-snug">{q.q}</h3>
      {q.flag && (
        <p className="mt-3 rounded-xl border-2 border-[var(--flame)] bg-[var(--surface2)] p-3 font-semibold">{q.flag}</p>
      )}

      {!revealed ? (
        <>
          <label className="mt-4 block">
            <span className="font-semibold">Your answer (write it like the real test)</span>
            <textarea
              value={typed} rows={4} maxLength={4000}
              placeholder="Type your answer before you peek…"
              aria-label={`Your answer to ${q.part} question ${q.n}`}
              onChange={(e) => setTyped(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 outline-none"
            />
          </label>
          <button type="button" onClick={() => setRevealed(true)}
            className="mt-3 w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)]">
            Reveal the answer
          </button>
        </>
      ) : (
        <div className="mt-4 space-y-3" role="status">
          {typed.trim() && (
            <div className="rounded-xl bg-[var(--surface2)] p-4">
              <p className="text-sm font-bold uppercase tracking-wide text-[var(--dim)]">You wrote</p>
              <p className="mt-1 whitespace-pre-wrap">{typed}</p>
            </div>
          )}
          {q.answer && (
            <div className="rounded-xl border-2 border-[var(--good)] bg-[var(--surface)] p-4">
              <p className="text-sm font-bold uppercase tracking-wide text-[var(--good)]">Spec-sheet answer</p>
              <p className="mt-1">{q.answer}</p>
            </div>
          )}
          {q.askTrainer && (
            <FillIn id={q.id} label={`${q.part} Q${q.n}`} prompt={q.askTrainer} progress={progress} update={update} />
          )}
          {q.answer ? (
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => advance(false)}
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-[var(--bad)] px-4 py-3 font-bold text-[var(--bad)]">
                <X size={18} /> Missed it
              </button>
              <button type="button" onClick={() => advance(true)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[var(--good)] px-4 py-3 font-bold text-white">
                <Check size={18} /> Got it
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => advance(null)}
              className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)]">
              {idx + 1 >= FOH_EXAM.length ? "Finish" : "Next question"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function SellDrills() {
  const [open, setOpen] = useState<string | null>(null);
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  return (
    <div className="mt-4 space-y-3">
      {SELL_DRILLS.map((d) => {
        const isOpen = open === d.id;
        return (
          <article key={d.id} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
            <h3 className="serif text-xl font-bold">{d.title}</h3>
            <p className="mt-1 text-[var(--dim)]">{d.prompt}</p>
            {d.flag && (
              <p className="mt-3 rounded-xl border-2 border-[var(--flame)] bg-[var(--surface2)] p-3 font-semibold">{d.flag}</p>
            )}
            <label className="mt-3 block">
              <span className="font-semibold">Say it out loud, or type your pitch</span>
              <textarea
                value={typed[d.id] ?? ""} rows={3} maxLength={4000}
                placeholder="Your sell line, allergies, subs…"
                aria-label={`Your pitch for ${d.title}`}
                onChange={(e) => setTyped({ ...typed, [d.id]: e.target.value })}
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 outline-none"
              />
            </label>
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : d.id)}
              className="mt-3 w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)]">
              {isOpen ? "Hide the model answer" : "Check against the model answer"}
            </button>
            {isOpen && (
              <div className="mt-3" role="status">
                <p className="rounded-xl bg-[var(--surface2)] p-4">{d.model}</p>
                <p className="mt-3 font-bold">Did you hit every point?</p>
                <ul className="mt-2 space-y-2">
                  {d.mustMention.map((m) => {
                    const key = `${d.id}:${m}`;
                    return (
                      <li key={key}>
                        <label className="flex cursor-pointer items-start gap-3">
                          <input type="checkbox" checked={Boolean(checked[key])}
                            aria-label={`I mentioned: ${m}`}
                            onChange={() => setChecked({ ...checked, [key]: !checked[key] })}
                            className="mt-0.5 h-5 w-5 shrink-0 accent-[#2e7d46]" />
                          <span className={checked[key] ? "line-through opacity-70" : ""}>{m}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

function ServiceSim({ progress, update }: { progress: Progress; update: (p: Partial<Progress>) => void }) {
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [misses, setMisses] = useState<(typeof SERVICE_SIM)[number][]>([]);
  const finishedRef = useRef(false);

  const done = started && idx >= SERVICE_SIM.length;

  useEffect(() => {
    if (!started || done) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [started, done]);

  useEffect(() => {
    if (done && !finishedRef.current) {
      finishedRef.current = true;
      const pct = Math.round((score / SERVICE_SIM.length) * 100);
      update({ serviceBest: Math.max(progress.serviceBest, pct) });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const restart = () => {
    finishedRef.current = false;
    setStarted(true); setIdx(0); setPicked(null); setScore(0); setElapsed(0); setMisses([]);
  };

  if (!started) {
    return (
      <div className="mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
        <p>
          {SERVICE_SIM.length} guests, live-fire: celiac, nut allergy, dairy-free, vegan, a martini order, a
          spirit pour, shellfish, and a sell-the-dish. The clock runs like a real service test — answer the
          way you'd answer at the table, graded against the spec sheet.
        </p>
        {progress.serviceBest > 0 && <p className="mt-2 font-semibold text-[var(--dim)]">Best so far: {progress.serviceBest}%</p>}
        <button type="button" onClick={restart} className="mt-4 w-full rounded-xl bg-[var(--flame)] px-4 py-3 font-bold text-white">
          Start the service test
        </button>
      </div>
    );
  }

  if (done) {
    const pct = Math.round((score / SERVICE_SIM.length) * 100);
    const mins = Math.floor(elapsed / 60);
    const secs = elapsed % 60;
    return (
      <div className="mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[var(--flame)]"><Trophy size={16} /> Service test complete</p>
        <p className="serif mt-2 text-5xl font-bold">{pct}%</p>
        <p className="mt-2 text-[var(--dim)]">
          {score} of {SERVICE_SIM.length} guests handled right · {mins}m {secs}s on the clock · best {Math.max(progress.serviceBest, pct)}%
          {pct === 100 ? " — flawless service." : pct >= 75 ? " — strong. Review the misses and run it again." : " — good reps. Hit the menu spec, then run it again."}
        </p>
        {misses.length > 0 && (
          <>
            <h3 className="serif mt-5 text-xl font-bold">Review the misses</h3>
            <ul className="mt-2 space-y-3">
              {misses.map((m) => (
                <li key={m.id} className="rounded-xl bg-[var(--surface2)] p-4">
                  <p className="font-semibold">{m.guest}: {m.line}</p>
                  <p className="mt-1 font-semibold text-[var(--good)]">✓ {m.options[m.answer]}</p>
                  <p className="mt-1 text-sm text-[var(--dim)]">{m.why}</p>
                </li>
              ))}
            </ul>
          </>
        )}
        <button type="button" onClick={restart} className="mt-5 w-full rounded-xl bg-[var(--flame)] px-4 py-3 font-bold text-white">
          Run the service test again
        </button>
      </div>
    );
  }

  const item = SERVICE_SIM[idx] as (typeof SERVICE_SIM)[number];
  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === item.answer) setScore((s) => s + 1);
    else setMisses((m) => [...m, item]);
  };

  return (
    <div className="mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--surface2)]" role="progressbar"
          aria-valuenow={idx} aria-valuemin={0} aria-valuemax={SERVICE_SIM.length} aria-label="Service test progress">
          <div className="h-full bg-[var(--flame)] transition-all" style={{ width: `${(idx / SERVICE_SIM.length) * 100}%` }} />
        </div>
        <span className="flex items-center gap-1 text-sm font-bold text-[var(--dim)]">
          <Timer size={15} /> {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")}
        </span>
        <span className="text-sm font-bold text-[var(--dim)]">{idx + 1}/{SERVICE_SIM.length} · {score} ✓</span>
      </div>

      <p className="mt-5 text-sm font-bold uppercase tracking-widest text-[var(--flame)]">{item.guest}</p>
      <h3 className="serif mt-1 text-2xl font-bold leading-snug">{item.line}</h3>

      <div className="mt-4 space-y-3">
        {item.options.map((opt, i) => {
          const isAnswer = i === item.answer;
          const isPicked = i === picked;
          const cls = picked === null
            ? "border-[var(--border)] bg-[var(--bg)]"
            : isAnswer
              ? "border-[var(--good)] bg-[var(--bg)] text-[var(--good)]"
              : isPicked
                ? "border-[var(--bad)] bg-[var(--bg)] text-[var(--bad)]"
                : "border-[var(--border)] bg-[var(--bg)] opacity-60";
          return (
            <button key={i} type="button" onClick={() => choose(i)} disabled={picked !== null}
              aria-label={`Response ${i + 1}: ${opt}`}
              className={`w-full rounded-[var(--radius)] border-2 p-4 text-left font-medium ${cls}`}>
              {picked !== null && isAnswer ? "✓ " : picked !== null && isPicked ? "✗ " : ""}{opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="mt-4 rounded-xl bg-[var(--surface2)] p-4" role="status">
          <p className="font-bold">{picked === item.answer ? "Exactly right — that's the table answer." : "Not quite — here's the move:"}</p>
          <p className="mt-1">{item.why}</p>
          <button type="button" onClick={() => { setPicked(null); setIdx(idx + 1); }}
            className="mt-3 w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)]">
            {idx + 1 >= SERVICE_SIM.length ? "See my score" : "Next guest"}
          </button>
        </div>
      )}
    </div>
  );
}

function FohTest({ progress, update }: { progress: Progress; update: (p: Partial<Progress>) => void }) {
  const askTrainer = FOH_EXAM.filter((q) => q.askTrainer);
  const filled = askTrainer.filter((q) => (progress.notes[q.id] ?? "").trim()).length;
  return (
    <div className="pt-6">
      <h1 className="serif text-3xl font-bold">FOH Test prep</h1>
      <p className="mt-1 text-[var(--dim)]">
        The exact test — 15 food questions, 11 bar questions — plus a timed service-test simulation.
        Answers the spec sheet settles are revealed after you write yours. House-specific answers aren't
        invented here: they're “ask trainer” blanks you fill in and save.
      </p>
      <p className="mt-3 inline-block rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-[var(--on-accent)]">
        Mock exam best {progress.examBest}% · Service sim best {progress.serviceBest}% · Ask-trainer filled {filled}/{askTrainer.length}
      </p>

      <section aria-label="Mock exam" className="mt-8">
        <h2 className="serif text-2xl font-bold">1 · Mock exam — the exact questions</h2>
        <p className="mt-1 text-[var(--dim)]">Write your answer first, then reveal and grade yourself honestly.</p>
        <MockExam progress={progress} update={update} />
      </section>

      <section aria-label="Sell the dish drills" className="mt-10">
        <h2 className="serif text-2xl font-bold">2 · Sell-the-dish drills</h2>
        <p className="mt-1 text-[var(--dim)]">Squash salad, clams, and the mesto pasta upsell — pitch out loud, then check every point.</p>
        <SellDrills />
      </section>

      <section aria-label="Service test simulation" className="mt-10">
        <h2 className="serif text-2xl font-bold">3 · True service-test simulation</h2>
        <p className="mt-1 text-[var(--dim)]">Timed guests, graded against the spec sheet's allergies and subs.</p>
        <ServiceSim progress={progress} update={update} />
      </section>

      <section aria-label="Ask trainer fill-ins" className="mt-10">
        <h2 className="serif text-2xl font-bold">4 · Ask-trainer blanks</h2>
        <p className="mt-1 text-[var(--dim)]">
          Everything the spec sheet doesn't answer: to-go items, meat and seafood sources, well spirits,
          brand lists, draft lines, Cubana/Michelada beers, seating chart and ghost seats, Sonoran beans.
          Get each one from your trainer and save it here — {filled} of {askTrainer.length} filled.
        </p>
        <div className="mt-4 space-y-3">
          {askTrainer.map((q) => (
            <FillIn key={q.id} id={q.id} label={`${q.part} Q${q.n} — ${q.q}`}
              prompt={q.askTrainer as string} progress={progress} update={update} />
          ))}
        </div>
      </section>
    </div>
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
