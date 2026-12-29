import { z } from 'zod';

// ----------------------------------------------------------------------

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'slug: kichik harf, raqam va chiziqcha');
const text = z.string().trim().min(1);
const url = z.string().url().startsWith('https://');

/** `public/` ichidagi fayl yoki https manzil */
const audio = z.union([z.string().regex(/^\/audio\/[a-z0-9/_-]+\.mp3$/), url]);

/** 3D rasm: scripts/art */
const image = z.string().regex(/^\/images\/course\/[a-z0-9-]+\.webp$/);

const base = {
  title: text,
  /** Ixtiyoriy elementda yozilmaydi: kun davomiyligiga qo'shilmasin */
  minutes: z.number().int().positive().optional(),
  body: z.string().default(''),
  /** "Qisqa kun"ga kiradi (★) */
  core: z.boolean().default(false),
  /** Faqat shu maqsaddagi o'quvchiga: kundalik hayot yoki ish */
  goal: z.enum(['life', 'work']).optional(),
};

/** Ko'cha yozuvining rangi */
const signTone = z.enum(['red', 'blue', 'green', 'yellow', 'dark', 'white']);

const questionBase = {
  question: text,
  /** Savolda tinglanadigan ovoz */
  audio: audio.optional(),
  /** Savol ustida ko'cha yozuvi ko'rinadi */
  sign: z.object({ text, tone: signTone }).strict().optional(),
  /** Savol ustidagi rasm */
  image: image.optional(),
  explanation: text,
};

const choiceSchema = z
  .object({
    ...questionBase,
    options: z.array(text).min(2),
    /** To'g'ri javob tartib raqami, 0 dan */
    answer: z.number().int().min(0),
  })
  .strict()
  .refine((q) => q.answer < q.options.length, 'answer variantlar sonidan katta')
  .refine((q) => new Set(q.options).size === q.options.length, 'Bir xil variantlar bor');

/** O'quvchi javobni o'zi yozadi. Birinchi javob namuna sifatida ko'rsatiladi. */
const typedSchema = z.object({ ...questionBase, accept: z.array(text).min(1) }).strict();

const questionSchema = z.union([choiceSchema, typedSchema]);

export const quizSchema = z.object({ questions: z.array(questionSchema).min(1) }).strict();

const wordSchema = z
  .object({
    ru: text,
    uz: text,
    /** Taxminiy o'qilishi, faqat dastlabki haftalarda */
    hint: text.optional(),
    example: text.optional(),
    audio: audio.optional(),
    /** `look: 'signs'` da peshtaxta rangi */
    sign: signTone.optional(),
    image: image.optional(),
  })
  .strict();

export const wordsSchema = z
  .object({
    /** Boshida yashiriladigan tomon: "avval o'zingiz ayting" mashqida `ru` */
    hide: z.enum(['none', 'ru', 'uz']).default('none'),
    /** Lug'at: so'zlar «So'zlarni takrorlash» navbatiga tushadi. Harf va talaffuz mashqiga qo'yilmaydi. */
    vocab: z.boolean().default(false),
    /** `signs`: ko'cha yozuvlari ko'rinishida */
    look: z.enum(['list', 'signs']).default('list'),
    /** Har gap tagida o'quvchi o'z ovozini yozib, namuna bilan solishtiradi */
    record: z.boolean().default(false),
    words: z.array(wordSchema).min(1),
  })
  .strict();

/** Harf mashqi: bo'g'in o'qish va eshitib harfni topish */
export const drillSchema = z
  .object({
    syllables: z.array(z.object({ ru: text, audio }).strict()).min(1),
    rounds: z
      .array(
        z
          .object({
            /** Aytilgan bo'g'in yoki so'z: javobdan keyin ko'rinadi */
            text,
            audio,
            options: z.array(text).min(2),
            answer: z.number().int().min(0),
          })
          .strict()
          .refine((r) => r.answer < r.options.length, 'answer variantlar sonidan katta')
      )
      .min(1)
      .refine(
        (rounds) => new Set(rounds.map((r) => r.text)).size === rounds.length,
        'Savol takrorlangan'
      ),
  })
  .strict();

const isSameWords = (a: string[], b: string[]) =>
  [...a].sort().join(' ') === [...b].sort().join(' ');

/** So'zlarni bosib gap tuzish */
export const buildSchema = z
  .object({
    sentences: z
      .array(
        z
          .object({
            uz: text,
            ru: text,
            audio,
            /** Birinchisi asosiy, qolganlari ham to'g'ri tartib */
            answers: z.array(z.array(text).min(2)).min(1),
            /** Gapga kirmaydigan ortiqcha so'zlar */
            extra: z.array(text).default([]),
          })
          .strict()
          .refine(
            ({ answers }) => answers.every((answer) => isSameWords(answer, answers[0])),
            "Javoblar bir xil so'zlardan tuzilishi kerak"
          )
      )
      .min(1),
  })
  .strict();

/** Daftarga yoziladigan mashq (bosma harflar bilan) */
export const notebookSchema = z
  .object({
    /** Bugungi yangi harflar, bo'shliq bilan: "Аа Кк" */
    letters: text.optional(),
    copy: z.array(wordSchema).min(1).optional(),
    /** Eshitib yozish: matn o'quvchi ochguncha yashirin turadi */
    dictation: z.array(z.object({ ru: text, uz: text, audio }).strict()).min(1),
    own: z.object({ task: text, sample: text }).strict(),
  })
  .strict();

export const dialogSchema = z
  .object({
    scenes: z
      .array(
        z
          .object({
            title: text.optional(),
            lines: z
              .array(
                z
                  .object({
                    speaker: text,
                    ru: text,
                    uz: text,
                    audio: audio.optional(),
                    image: image.optional(),
                  })
                  .strict()
              )
              .min(1),
          })
          .strict()
      )
      .min(1),
    /** "Jasur nima deydi?" */
    choice: questionSchema.optional(),
    /** Dialogdan keyingi hikoya va izoh (markdown) */
    after: z.string().default(''),
  })
  .strict();

export type Question = z.infer<typeof questionSchema>;
export type SignTone = z.infer<typeof signTone>;
export type Build = z.infer<typeof buildSchema>;
export type Drill = z.infer<typeof drillSchema>;
export type Quiz = z.infer<typeof quizSchema>;
export type Words = z.infer<typeof wordsSchema>;
export type Notebook = z.infer<typeof notebookSchema>;
export type Dialog = z.infer<typeof dialogSchema>;

const itemSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('video'), url, sourceName: text, ...base }).strict(),
  z.object({ type: z.literal('article'), url, sourceName: text, ...base }).strict(),
  z.object({ type: z.literal('exercise'), ...base, body: text }).strict(),
  z.object({ type: z.literal('quiz'), data: quizSchema, ...base }).strict(),
  z.object({ type: z.literal('words'), data: wordsSchema, ...base }).strict(),
  z.object({ type: z.literal('drill'), data: drillSchema, ...base }).strict(),
  z.object({ type: z.literal('build'), data: buildSchema, ...base }).strict(),
  z.object({ type: z.literal('notebook'), data: notebookSchema, ...base }).strict(),
  z.object({ type: z.literal('dialog'), data: dialogSchema, ...base }).strict(),
  /** Qoida: darsda ham, kursning «Grammatika» sahifasida ham chiqadi */
  z
    .object({ type: z.literal('grammar'), data: wordsSchema.optional(), ...base, body: text })
    .strict(),
]);

/** Kun ichidagi doimiy belgi: o'quvchining «bajarildi» belgisi shunga bog'lanadi */
export const getItemKey = ({ type, title }: { type: string; title: string }) => `${type}:${title}`;

const daySchema = z
  .object({ slug, title: text, summary: text, items: z.array(itemSchema).min(1) })
  .strict()
  .refine(
    ({ items }) => new Set(items.map(getItemKey)).size === items.length,
    "Bir kunda turi va sarlavhasi bir xil mashg'ulotlar bor"
  )
  .refine(({ items }) => {
    const [life, work] = (['life', 'work'] as const).map((goal) =>
      items.filter((item) => item.goal === goal).reduce((sum, item) => sum + (item.minutes ?? 0), 0)
    );
    return life === work;
  }, "Ikkala maqsad uchun vaqt teng bo'lishi kerak");

const moduleSchema = z
  .object({
    slug,
    title: text,
    description: z.string().default(''),
    days: z.array(daySchema).min(1),
  })
  .strict();

const unique = (values: string[]) => new Set(values).size === values.length;

export const courseSchema = z
  .object({
    slug,
    title: text,
    description: text,
    status: z.enum(['draft', 'published']),
    modules: z.array(moduleSchema).min(1),
  })
  .strict()
  .refine((c) => unique(c.modules.map((m) => m.slug)), "Modul slug'lari takrorlangan")
  .refine(
    (c) => unique(c.modules.flatMap((m) => m.days.map((d) => d.slug))),
    "Kun slug'lari butun kurs bo'yicha takrorlanmasligi kerak"
  );

/** content/ papkasidagi fayllar shu turda yoziladi. */
export type CourseContent = z.input<typeof courseSchema>;
