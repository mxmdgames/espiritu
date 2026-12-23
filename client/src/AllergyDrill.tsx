import { useMemo, useState } from "react";
import { Check, RotateCcw, Shuffle, X } from "lucide-react";
import { ALLERGY_CARDS, type AllergyCard } from "./content";

const FIRST: AllergyCard = ALLERGY_CARDS[0] as AllergyCard;

/*
 * Allergy flashcard drill — the FOH Test's allergy questions, nothing else.
 * Leitner-style: every card sits in box 1–3. "Know it" promotes it, "Still
 * learning" drops it back to box 1, and lower boxes are drawn far more often,
 * so missed cards keep cycling back. Boxes persist in localStorage.
 * Shuffle off = deck order, with missed cards reinserted a few cards later.
 */

const STORE_KEY = "allergy-drill-boxes-v1";
const WEIGHTS: Record<number, number> = { 1: 6, 2: 3, 3: 1 };

type Boxes = Record<string, number>;

function loadBoxes(): Boxes {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Boxes) : {};
    const out: Boxes = {};
    for (const c of ALLERGY_CARDS) {
      const b = Number(parsed[c.id]);
      out[c.id] = b >= 1 && b <= 3 ? b : 1;
    }
    return out;
  } catch {
    return Object.fromEntries(ALLERGY_CARDS.map((c) => [c.id, 1])) as Boxes;
  }
}

function saveBoxes(boxes: Boxes) {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(boxes));
  } catch {
    /* storage unavailable: drill still works for the session */
  }
}

function pickWeighted(boxes: Boxes, excludeId: string | null): string {
  const pool = ALLERGY_CARDS.filter((c) => c.id !== excludeId);
  const total = pool.reduce((n, c) => n + (WEIGHTS[boxes[c.id] ?? 1] ?? 1), 0);
  let r = Math.random() * total;
  for (const c of pool) {
    r -= WEIGHTS[boxes[c.id] ?? 1] ?? 1;
    if (r <= 0) return c.id;
  }
  return (pool[pool.length - 1] ?? FIRST).id;
}

export function AllergyDrill() {
  const [boxes, setBoxes] = useState<Boxes>(loadBoxes);
  const [shuffleOn, setShuffleOn] = useState(true);
  const [order, setOrder] = useState<string[]>(() => ALLERGY_CARDS.map((c) => c.id));
  const [pos, setPos] = useState(0);
  const [currentId, setCurrentId] = useState<string>(() => FIRST.id);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState(0);

  const card = ALLERGY_CARDS.find((c) => c.id === currentId) ?? FIRST;
  const box = boxes[card.id] ?? 1;
  const solid = ALLERGY_CARDS.filter((c) => (boxes[c.id] ?? 1) >= 3).length;
  const learning = ALLERGY_CARDS.filter((c) => (boxes[c.id] ?? 1) === 1).length;

  const dots = useMemo(
    () =>
      ALLERGY_CARDS.map((c) => {
        const b = boxes[c.id] ?? 1;
        return { id: c.id, box: b, current: c.id === card.id };
      }),
    [boxes, card.id],
  );

  const advance = (nextBoxes: Boxes, gradedId: string, known: boolean) => {
    setSeen((s) => s + 1);
    setFlipped(false);
    if (shuffleOn) {
      setCurrentId(pickWeighted(nextBoxes, gradedId));
      return;
    }
    // Sequential: walk the order; a missed card is reinserted 3 spots later
    // so it cycles back soon instead of waiting for a full pass.
    const nextOrder = [...order];
    const curIdx = nextOrder.indexOf(gradedId);
    if (!known && curIdx >= 0 && nextOrder.length > 1) {
      nextOrder.splice(curIdx, 1);
      const insertAt = Math.min(curIdx + 3, nextOrder.length);
      nextOrder.splice(insertAt, 0, gradedId);
    }
    const nextPos = (pos + 1) % nextOrder.length;
    setOrder(nextOrder);
    setPos(nextPos);
    setCurrentId(nextOrder[nextPos] ?? gradedId);
  };

  const grade = (known: boolean) => {
    const nextBoxes = { ...boxes, [card.id]: known ? Math.min(3, box + 1) : 1 };
    setBoxes(nextBoxes);
    saveBoxes(nextBoxes);
    advance(nextBoxes, card.id, known);
  };

  const toggleShuffle = () => {
    const next = !shuffleOn;
    setShuffleOn(next);
    setFlipped(false);
    if (next) {
      setCurrentId(pickWeighted(boxes, card.id));
    } else {
      const fresh = ALLERGY_CARDS.map((c) => c.id);
      setOrder(fresh);
      setPos(0);
      setCurrentId(fresh[0] ?? FIRST.id);
    }
  };

  const reset = () => {
    const fresh: Boxes = Object.fromEntries(ALLERGY_CARDS.map((c) => [c.id, 1])) as Boxes;
    setBoxes(fresh);
    saveBoxes(fresh);
    setSeen(0);
    setFlipped(false);
    const freshOrder = ALLERGY_CARDS.map((c) => c.id);
    setOrder(freshOrder);
    setPos(0);
    setCurrentId(shuffleOn ? pickWeighted(fresh, null) : (freshOrder[0] ?? FIRST.id));
  };

  return (
    <section aria-label="Allergy flashcard drill" className="pt-6">
      <h1 className="serif text-3xl font-bold">Allergy drill</h1>
      <p className="mt-1 text-[var(--dim)]">
        Just the FOH Test's allergy questions, answers straight off the spec sheet. Flip the card, grade
        yourself honestly — cards you miss drop back and cycle in more often until they stick.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" aria-pressed={shuffleOn} onClick={toggleShuffle}
          className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ${shuffleOn ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
          <Shuffle size={15} /> Shuffle {shuffleOn ? "on" : "off"}
        </button>
        <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-bold" role="status">
          {solid}/{ALLERGY_CARDS.length} solid · {learning} still learning
        </span>
        <button type="button" onClick={reset}
          className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--dim)]">
          <RotateCcw size={14} /> Reset drill
        </button>
      </div>

      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[var(--surface2)]" role="progressbar"
        aria-valuenow={solid} aria-valuemin={0} aria-valuemax={ALLERGY_CARDS.length} aria-label="Allergy drill progress">
        <div className="h-full bg-[var(--good)] transition-all" style={{ width: `${(solid / ALLERGY_CARDS.length) * 100}%` }} />
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5" aria-hidden="true">
        {dots.map((d) => (
          <span key={d.id}
            className={`h-2.5 w-2.5 rounded-full ${d.box >= 3 ? "bg-[var(--good)]" : d.box === 2 ? "bg-[var(--gold)]" : "bg-[var(--bad)]"} ${d.current ? "ring-2 ring-[var(--text)] ring-offset-1 ring-offset-[var(--bg)]" : "opacity-70"}`} />
        ))}
      </div>

      <p className="mt-4 text-sm font-bold uppercase tracking-widest text-[var(--dim)]">
        Allergy cards · box {box} of 3{seen > 0 ? ` · ${seen} graded this session` : ""}
      </p>
      <button type="button" onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? `Answer: ${card.back}. Tap to flip back.` : `Allergy question: ${card.front}. Tap to reveal answer.`}
        className="flip-in mt-2 flex min-h-[280px] w-full flex-col items-center justify-center rounded-[var(--radius)] bg-[var(--accent)] p-6 text-center text-[var(--on-accent)] shadow-lg"
        key={`${card.id}-${flipped}`}>
        {flipped ? (
          <>
            <span className="text-sm font-bold uppercase tracking-widest opacity-70">{card.front}</span>
            <span className="serif mt-3 text-2xl font-semibold leading-snug">{card.back}</span>
            {card.flag && (
              <span className="mt-4 rounded-xl bg-black/25 px-3 py-2 text-sm font-bold">⚠ {card.flag}</span>
            )}
          </>
        ) : (
          <>
            <span className="serif text-3xl font-bold leading-tight">{card.front}</span>
            {card.flag && (
              <span className="mt-4 rounded-xl bg-black/25 px-3 py-2 text-sm font-bold">⚠ {card.flag}</span>
            )}
            <span className="mt-6 text-sm font-semibold opacity-70">Tap to flip</span>
          </>
        )}
      </button>

      {flipped ? (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => grade(false)} className="flex items-center justify-center gap-2 rounded-xl border-2 border-[var(--bad)] bg-[var(--surface)] px-4 py-3 font-bold text-[var(--bad)]">
            <X size={18} /> Still learning
          </button>
          <button type="button" onClick={() => grade(true)} className="flex items-center justify-center gap-2 rounded-xl bg-[var(--good)] px-4 py-3 font-bold text-white">
            <Check size={18} /> Know it
          </button>
        </div>
      ) : (
        <p className="mt-4 text-center text-sm font-semibold text-[var(--dim)]">Say the answer out loud, then flip to check.</p>
      )}
      {solid === ALLERGY_CARDS.length && (
        <p className="mt-4 rounded-[var(--radius)] bg-[var(--surface2)] p-4 text-center font-bold" role="status">
          Every allergy card is solid. Run it once more tomorrow and it's test-day knowledge.
        </p>
      )}
    </section>
  );
}
