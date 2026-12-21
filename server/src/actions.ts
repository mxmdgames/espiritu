import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import { eq } from "drizzle-orm";
import * as schema from "./schema";

const progressShape = z.object({
  checklist: z.array(z.string().max(80)).max(200).default([]),
  knownCards: z.array(z.string().max(80)).max(200).default([]),
  knownWords: z.array(z.string().max(80)).max(200).default([]),
  quizBest: z.number().int().min(0).max(100).default(0),
  quizAttempts: z.number().int().min(0).max(10000).default(0),
  scenarioBest: z.number().int().min(0).max(100).default(0),
  pacingBest: z.number().int().min(0).max(100).default(0),
  examBest: z.number().int().min(0).max(100).default(0),
  serviceBest: z.number().int().min(0).max(100).default(0),
  notes: z.record(z.string().max(80), z.string().max(4000)).default({}),
});

type Progress = z.infer<typeof progressShape>;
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

function parse(raw: string | undefined): Progress {
  if (!raw) return EMPTY;
  try {
    const parsed = progressShape.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : EMPTY;
  } catch {
    return EMPTY;
  }
}

export const Actions = {
  getProgress: defineAction({
    description: "Returns saved training progress: checklist, known flashcards and words, best drill/test scores, and ask-trainer fill-in answers.",
    request: z.object({}),
    response: z.object({ progress: progressShape }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.progress).where(eq(schema.progress.id, 1));
      return { progress: parse(rows[0]?.data) };
    },
  }),

  saveProgress: defineAction({
    description: "Saves training progress (checklist ticks, known cards/words, best scores) so it survives reopening.",
    request: z.object({ progress: progressShape }),
    response: z.object({ progress: progressShape }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const data = JSON.stringify(args.progress);
      const existing = await db.select().from(schema.progress).where(eq(schema.progress.id, 1));
      if (existing[0]) {
        await db
          .update(schema.progress)
          .set({ data, updatedAt: new Date() })
          .where(eq(schema.progress.id, 1));
      } else {
        await db.insert(schema.progress).values({ id: 1, data });
      }
      ctx.invalidateQueries();
      return { progress: args.progress };
    },
  }),

  resetProgress: defineAction({
    description: "Clears all saved training progress back to a fresh start.",
    request: z.object({}),
    response: z.object({ progress: progressShape }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      await db.delete(schema.progress).where(eq(schema.progress.id, 1));
      ctx.invalidateQueries();
      return { progress: EMPTY };
    },
  }),
} satisfies ActionsModule;
