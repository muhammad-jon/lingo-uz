export const FEEDBACK_STATUSES = ['new', 'seen', 'fixed', 'declined'] as const;

export type FeedbackStatus = (typeof FEEDBACK_STATUSES)[number];

export const MAX_NOTE_LENGTH = 1000;
