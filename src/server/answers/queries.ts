import 'server-only';
import { eq, asc, max, and, desc, count, inArray } from 'drizzle-orm';

import { getDb } from '../db';
import { getQuestions } from './questions';
import { requireUser } from '../current-user';
import { getAccuracy, getHardQuestions } from './stats';
import { days, users, courses, modules, dayItems, quizAnswers, dayCompletions } from '../db/schema';

import type { KeyedQuestion } from './questions';
import type { Roadmap, RoadmapDay } from '../queries/courses';

// ----------------------------------------------------------------------

const answerColumns = {
  userId: quizAnswers.userId,
  dayId: quizAnswers.dayId,
  questionKey: quizAnswers.questionKey,
  answer: quizAnswers.answer,
  correct: quizAnswers.correct,
};

const perQuestion = [quizAnswers.userId, quizAnswers.dayId, quizAnswers.questionKey];

async function getQuestionsByDay(dayIds: string[]) {
  if (!dayIds.length) return new Map<string, KeyedQuestion[]>();

  const items = await getDb()
    .select({ dayId: dayItems.dayId, type: dayItems.type, data: dayItems.data })
    .from(dayItems)
    .where(inArray(dayItems.dayId, dayIds))
    .orderBy(asc(dayItems.position));

  const result = new Map<string, KeyedQuestion[]>();
  items.forEach((item) =>
    result.set(item.dayId, [...(result.get(item.dayId) ?? []), ...getQuestions(item)])
  );
  return result;
}

// ----------------------------------------------------------------------

export type DayMistakes = { day: RoadmapDay; questions: KeyedQuestion[] };

/** Oxirgi javobi xato bo'lgan savollar, kunlar bo'yicha. Kursdan olib tashlangani chiqmaydi. */
export async function getMistakes({ days: courseDays }: Roadmap): Promise<DayMistakes[]> {
  const { id: userId } = await requireUser();

  const latest = await getDb()
    .selectDistinctOn(perQuestion, answerColumns)
    .from(quizAnswers)
    .where(eq(quizAnswers.userId, userId))
    .orderBy(...perQuestion, desc(quizAnswers.createdAt));

  const wrong = latest.filter((row) => !row.correct);
  const wrongKeys = new Set(wrong.map((row) => `${row.dayId}:${row.questionKey}`));
  const questions = await getQuestionsByDay(Array.from(new Set(wrong.map((row) => row.dayId))));

  return courseDays
    .map((day) => ({
      day,
      questions: (questions.get(day.id) ?? []).filter(({ key }) =>
        wrongKeys.has(`${day.id}:${key}`)
      ),
    }))
    .filter((item) => item.questions.length);
}

/** Kundagi savollarga oxirgi javoblar: nechtasi to'g'ri */
export async function getDayScore(dayId: string) {
  const { id: userId } = await requireUser();

  const latest = await getDb()
    .selectDistinctOn(perQuestion, answerColumns)
    .from(quizAnswers)
    .where(and(eq(quizAnswers.userId, userId), eq(quizAnswers.dayId, dayId)))
    .orderBy(...perQuestion, desc(quizAnswers.createdAt));

  return { correct: latest.filter((row) => row.correct).length, total: latest.length };
}

// ----------------------------------------------------------------------

export type LearnerResult = {
  id: string;
  name: string;
  completedDays: number;
  /** Birinchi tugatilmagan kun: shu yerda to'xtagan */
  currentDay: { number: number; title: string } | null;
  lastActiveAt: Date | null;
  accuracy: number | null;
};

export type HardQuestion = ReturnType<typeof getHardQuestions>[number] &
  KeyedQuestion & { day: { number: number; title: string } };

const HARD_LIMIT = 30;

/** Faqat admin uchun: chaqirishdan oldin rol tekshiriladi. */
export async function getResults() {
  const db = getDb();

  const [userRows, dayRows, completions, activity, firstAnswers] = await Promise.all([
    db.select({ id: users.id, name: users.displayName }).from(users),
    db
      .select({ id: days.id, title: days.title })
      .from(days)
      .innerJoin(modules, eq(modules.id, days.moduleId))
      .innerJoin(courses, eq(courses.id, modules.courseId))
      .where(eq(courses.status, 'published'))
      .orderBy(asc(courses.createdAt), asc(modules.position), asc(days.position)),
    db
      .select({
        userId: dayCompletions.userId,
        dayId: dayCompletions.dayId,
        at: dayCompletions.completedAt,
      })
      .from(dayCompletions),
    db
      .select({ userId: quizAnswers.userId, at: max(quizAnswers.createdAt), total: count() })
      .from(quizAnswers)
      .groupBy(quizAnswers.userId),
    db
      .selectDistinctOn(perQuestion, answerColumns)
      .from(quizAnswers)
      .orderBy(...perQuestion, asc(quizAnswers.createdAt)),
  ]);

  const courseDays = new Map(
    dayRows.map((day, index) => [day.id, { number: index + 1, title: day.title }])
  );

  const learners = userRows
    .map(({ id, name }): LearnerResult => {
      const done = completions.filter((row) => row.userId === id && courseDays.has(row.dayId));
      const doneIds = new Set(done.map((row) => row.dayId));
      const current = dayRows.find((day) => !doneIds.has(day.id));
      const times = [
        ...done.map((row) => row.at.getTime()),
        activity.find((row) => row.userId === id)?.at?.getTime() ?? 0,
      ];
      const last = Math.max(...times);

      return {
        id,
        name,
        completedDays: done.length,
        currentDay: (current && courseDays.get(current.id)) ?? null,
        lastActiveAt: last ? new Date(last) : null,
        accuracy: getAccuracy(firstAnswers.filter((row) => row.userId === id)),
      };
    })
    .sort((a, b) => (b.lastActiveAt?.getTime() ?? 0) - (a.lastActiveAt?.getTime() ?? 0));

  const hard = getHardQuestions(firstAnswers);
  const questions = await getQuestionsByDay(Array.from(new Set(hard.map((stat) => stat.dayId))));

  const hardQuestions = hard
    .flatMap((stat): HardQuestion[] => {
      const day = courseDays.get(stat.dayId);
      const found = questions.get(stat.dayId)?.find(({ key }) => key === stat.questionKey);
      return day && found ? [{ ...stat, ...found, day }] : [];
    })
    .slice(0, HARD_LIMIT);

  return { learners, hardQuestions, totalDays: dayRows.length };
}

export type Results = Awaited<ReturnType<typeof getResults>>;
