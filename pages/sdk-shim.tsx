// Static-hosting shim for @hatch/space-sdk/client.
//
// On GitHub Pages there is no server, so progress actions are backed by
// localStorage instead of the artifact's server actions. The app code is
// unchanged; Vite aliases the SDK import to this file (see vite.config.ts).

import { QueryClient } from "@tanstack/react-query";
import type { CSSProperties } from "react";

export const spaceQueryClient = new QueryClient();

export function SafeAreaTopScrim({ backgroundColor }: { backgroundColor?: string }) {
  const style: CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: "env(safe-area-inset-top)",
    backgroundColor: backgroundColor ?? "transparent",
    zIndex: 50,
    pointerEvents: "none",
  };
  return <div style={style} aria-hidden="true" />;
}

type Progress = {
  checklist: string[];
  knownCards: string[];
  knownWords: string[];
  quizBest: number;
  quizAttempts: number;
  scenarioBest: number;
  pacingBest: number;
  examBest: number;
  serviceBest: number;
  notes: Record<string, string>;
};

const EMPTY: Progress = {
  checklist: [],
  knownCards: [],
  knownWords: [],
  quizBest: 0,
  quizAttempts: 0,
  scenarioBest: 0,
  pacingBest: 0,
  examBest: 0,
  serviceBest: 0,
  notes: {},
};

const KEY = "foh-training-progress";

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    return { ...EMPTY, ...(JSON.parse(raw) as Partial<Progress>) };
  } catch {
    return EMPTY;
  }
}

function store(progress: Progress): Progress {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Storage full/blocked: keep the app working in-memory.
  }
  return progress;
}

export type ApiResponse<T, K extends keyof T> = Awaited<ReturnType<T[K]>>;

export function createActionClient<T>() {
  const actions = {
    async getProgress(): Promise<{ progress: Progress }> {
      return { progress: load() };
    },
    async saveProgress(args: { progress: Progress }): Promise<{ progress: Progress }> {
      return { progress: store(args.progress) };
    },
    async resetProgress(): Promise<{ progress: Progress }> {
      try {
        localStorage.removeItem(KEY);
      } catch {
        // ignore
      }
      return { progress: EMPTY };
    },
  };
  return actions as unknown as T;
}
