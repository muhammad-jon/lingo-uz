import {
  uuid,
  text,
  date,
  index,
  jsonb,
  bigint,
  pgEnum,
  unique,
  boolean,
  integer,
  pgTable,
  timestamp,
  primaryKey,
} from 'drizzle-orm/pg-core';

// ----------------------------------------------------------------------

export const userRole = pgEnum('user_role', ['student', 'instructor', 'admin']);
export const courseStatus = pgEnum('course_status', ['draft', 'published']);
export const itemType = pgEnum('item_type', [
  'video',
  'article',
  'exercise',
  'quiz',
  'words',
  'dialog',
  'grammar',
  'notebook',
  'drill',
  'build',
]);

const createdAt = timestamp('created_at', { withTimezone: true }).notNull().defaultNow();

/** O'quvchining maqsadi: kundalik hayot yoki ish */
export const goal = pgEnum('goal', ['life', 'work']);
export const loginStatus = pgEnum('login_status', ['pending', 'approved']);
export const reviewStatus = pgEnum('review_status', ['ok', 'error']);

// ----------------------------------------------------------------------

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  // Telegram Web App auth uchun: Telegram ID 32 bitdan katta bo'lishi mumkin
  telegramId: bigint('telegram_id', { mode: 'number' }).unique(),
  displayName: text('display_name').notNull(),
  photoUrl: text('photo_url'),
  role: userRole('role').notNull().default('student'),
  goal: goal('goal').notNull().default('life'),
  // Bot eslatmasi soati (Toshkent). Bo'sh bo'lsa, o'chiq
  reminderHour: integer('reminder_hour'),
  // Oxirgi eslatma kuni: kuniga bittadan oshmasin
  remindedOn: date('reminded_on'),
  // Ketma-ket javobsiz qolgan eslatmalar
  reminderMisses: integer('reminder_misses').notNull().default(0),
  createdAt,
});

/** Token ochiq saqlanmaydi, faqat SHA-256 xeshi. */
export const sessions = pgTable(
  'sessions',
  {
    tokenHash: text('token_hash').primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    createdAt,
  },
  (t) => [index('sessions_user_idx').on(t.userId)]
);

/** Brauzerdan bot orqali kirish so'rovi. Ishlatilgach o'chiriladi. */
export const loginRequests = pgTable('login_requests', {
  id: uuid('id').primaryKey().defaultRandom(),
  // Bot havolasidagi token
  startTokenHash: text('start_token_hash').notNull().unique(),
  // So'rovni boshlagan brauzerning cookie'sidagi sir
  browserSecretHash: text('browser_secret_hash').notNull().unique(),
  // Saytda va botda bir xil ko'rinadigan kod
  code: text('code').notNull(),
  status: loginStatus('status').notNull().default('pending'),
  telegramId: bigint('telegram_id', { mode: 'number' }),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  createdAt,
});

export const courses = pgTable('courses', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  description: text('description').notNull().default(''),
  coverUrl: text('cover_url'),
  status: courseStatus('status').notNull().default('draft'),
  // Bo'sh bo'lsa, platformaning o'z kursi (content/ papkasidan yuklangan)
  authorId: uuid('author_id').references(() => users.id),
  createdAt,
});

/** Roadmap bosqichi (odatda bir hafta). */
export const modules = pgTable(
  'modules',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    courseId: uuid('course_id')
      .notNull()
      .references(() => courses.id, { onDelete: 'cascade' }),
    slug: text('slug').notNull(),
    position: integer('position').notNull(),
    title: text('title').notNull(),
    description: text('description').notNull().default(''),
  },
  (t) => [unique('modules_course_slug').on(t.courseId, t.slug)]
);

/** Kunlik dars. `slug` o'zgarmaydi: kontent qayta yuklanganda progress saqlanib qoladi. */
export const days = pgTable(
  'days',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    moduleId: uuid('module_id')
      .notNull()
      .references(() => modules.id, { onDelete: 'cascade' }),
    slug: text('slug').notNull(),
    position: integer('position').notNull(),
    title: text('title').notNull(),
    summary: text('summary').notNull().default(''),
  },
  (t) => [unique('days_module_slug').on(t.moduleId, t.slug)]
);

/** Kun ichidagi material: video, maqola, mashq yoki test. */
export const dayItems = pgTable(
  'day_items',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dayId: uuid('day_id')
      .notNull()
      .references(() => days.id, { onDelete: 'cascade' }),
    position: integer('position').notNull(),
    type: itemType('type').notNull(),
    title: text('title').notNull(),
    minutes: integer('minutes'),
    url: text('url'),
    sourceName: text('source_name'),
    body: text('body').notNull().default(''),
    // "Qisqa kun"ga kiradigan element
    core: boolean('core').notNull().default(false),
    // Faqat shu maqsaddagi o'quvchiga ko'rinadi. Bo'sh bo'lsa, hammaga.
    goal: goal('goal'),
    // Turga xos ma'lumot, masalan test savollari
    data: jsonb('data'),
  },
  (t) => [index('day_items_day_idx').on(t.dayId, t.position)]
);

export const enrollments = pgTable(
  'enrollments',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    courseId: uuid('course_id')
      .notNull()
      .references(() => courses.id, { onDelete: 'cascade' }),
    createdAt,
  },
  (t) => [primaryKey({ columns: [t.userId, t.courseId] })]
);

/** Qator borligi kun tugatilganini bildiradi. */
/** Mashg'ulotning «bajarildi» belgisi */
export const itemMarks = pgTable(
  'item_marks',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    dayId: uuid('day_id')
      .notNull()
      .references(() => days.id, { onDelete: 'cascade' }),
    // day_items.id har yuklashda yangilanadi, shuning uchun tur va sarlavha (getItemKey)
    item: text('item').notNull(),
    createdAt,
  },
  (t) => [primaryKey({ columns: [t.userId, t.dayId, t.item] })]
);

/** Eskirgan: belgilar item_marks ga ko'chirilgan. Eski versiyadagi sayt o'chgach, olib tashlanadi. */
export const notebookMarks = pgTable(
  'notebook_marks',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    dayId: uuid('day_id')
      .notNull()
      .references(() => days.id, { onDelete: 'cascade' }),
    createdAt,
  },
  (t) => [primaryKey({ columns: [t.userId, t.dayId] })]
);

export const dayCompletions = pgTable(
  'day_completions',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    dayId: uuid('day_id')
      .notNull()
      .references(() => days.id, { onDelete: 'cascade' }),
    completedAt: timestamp('completed_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    primaryKey({ columns: [t.userId, t.dayId] }),
    index('day_completions_day_idx').on(t.dayId),
  ]
);

/**
 * Ona tili egasining belgilari. Kontent qayta yuklanganda `day_items` o'chib yoziladi,
 * shuning uchun belgi qatorga emas, matn mazmuniga (`key`, qarang: review/entries.ts) bog'lanadi.
 */
export const contentReviews = pgTable('content_reviews', {
  key: text('key').primaryKey(),
  daySlug: text('day_slug').notNull(),
  status: reviewStatus('status').notNull(),
  note: text('note').notNull().default(''),
  // Belgi qo'yilgan paytdagi matn: keyin tuzatilsa ham nima xato bo'lgani ko'rinadi
  content: jsonb('content').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

/** Test javoblari. Har urinish alohida qator: birinchisi savol qiyinligini, oxirgisi xatolarni beradi. */
export const quizAnswers = pgTable(
  'quiz_answers',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    dayId: uuid('day_id')
      .notNull()
      .references(() => days.id, { onDelete: 'cascade' }),
    // Savol mazmuni xeshi (answers/questions.ts): `day_items` har yuklashda qayta yoziladi
    questionKey: text('question_key').notNull(),
    // Tanlangan variant matni yoki yozilgan javob
    answer: text('answer').notNull(),
    correct: boolean('correct').notNull(),
    createdAt,
  },
  (t) => [
    index('quiz_answers_question_idx').on(t.userId, t.dayId, t.questionKey, t.createdAt),
    index('quiz_answers_day_idx').on(t.dayId),
  ]
);

/** O'quvchining so'z takrorlash navbati (words/schedule.ts). Hali takrorlanmagan so'zda qator yo'q. */
export const wordReviews = pgTable(
  'word_reviews',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    // Urg'u va tinish belgisisiz ruscha so'z
    word: text('word').notNull(),
    // Ketma-ket necha marta bilgan
    level: integer('level').notNull(),
    // Jami necha marta bilmagan: "Qiyin so'zlar" shu bo'yicha tanlanadi
    misses: integer('misses').notNull().default(0),
    dueOn: date('due_on').notNull(),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.word] })]
);

/**
 * So'z takrorlab, kunlik ishini qilgan kunlar (olov uchun). `word_reviews` da har so'zning faqat oxirgi
 * sanasi turadi, tarixni undan bilib bo'lmaydi.
 */
export const wordDays = pgTable(
  'word_days',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    // Toshkent vaqti bilan
    day: date('day').notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.day] })]
);

export const feedbackStatus = pgEnum('feedback_status', ['new', 'seen', 'fixed', 'declined']);

/** Bo'limga qoldirilgan izoh, xato yoki taklif. O'quvchilarga ismsiz ko'rinadi. */
export const feedback = pgTable(
  'feedback',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    dayId: uuid('day_id')
      .notNull()
      .references(() => days.id, { onDelete: 'cascade' }),
    // item_marks dagidek: tur va sarlavha (getItemKey)
    item: text('item').notNull(),
    note: text('note').notNull(),
    status: feedbackStatus('status').notNull().default('new'),
    // Haqorat yoki reklama: o'quvchilarga ko'rinmaydi
    hidden: boolean('hidden').notNull().default(false),
    // Yozilgan paytdagi bo'lim: keyin tuzatilsa ham nima haqida ekani bilinadi
    content: jsonb('content').notNull(),
    // Qurilma: "ishlamayapti" degan izohlar uchun
    userAgent: text('user_agent').notNull(),
    createdAt,
  },
  (t) => [
    index('feedback_item_idx').on(t.dayId, t.item, t.createdAt),
    index('feedback_user_idx').on(t.userId, t.createdAt),
  ]
);
