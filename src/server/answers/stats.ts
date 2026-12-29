export type AnswerRow = {
  userId: string;
  dayId: string;
  questionKey: string;
  answer: string;
  correct: boolean;
};

export type QuestionStat = {
  dayId: string;
  questionKey: string;
  total: number;
  wrong: number;
  /** Eng ko'p uchragan noto'g'ri javoblar */
  wrongAnswers: { answer: string; count: number }[];
};

/** Har o'quvchining birinchi urinishidan: qayta ishlangan test savolni oson ko'rsatmasin. */
export function getHardQuestions(firstAnswers: AnswerRow[]): QuestionStat[] {
  const stats = new Map<string, QuestionStat>();

  firstAnswers.forEach(({ dayId, questionKey, answer, correct }) => {
    const id = `${dayId}:${questionKey}`;
    const stat = stats.get(id) ?? { dayId, questionKey, total: 0, wrong: 0, wrongAnswers: [] };

    stat.total += 1;
    if (!correct) {
      stat.wrong += 1;
      const same = stat.wrongAnswers.find((item) => item.answer === answer);
      if (same) same.count += 1;
      else stat.wrongAnswers.push({ answer, count: 1 });
    }
    stats.set(id, stat);
  });

  return Array.from(stats.values())
    .filter((stat) => stat.wrong > 0)
    .map((stat) => ({
      ...stat,
      wrongAnswers: stat.wrongAnswers.sort((a, b) => b.count - a.count).slice(0, 3),
    }))
    .sort((a, b) => b.wrong - a.wrong || b.wrong / b.total - a.wrong / a.total);
}

/** Birinchi urinishdagi to'g'ri javoblar foizi. Javob bo'lmasa null. */
export function getAccuracy(answers: AnswerRow[]) {
  return answers.length
    ? Math.round((answers.filter((row) => row.correct).length / answers.length) * 100)
    : null;
}
