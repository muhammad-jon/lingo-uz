import type { FeedbackStatus } from 'src/server/feedback/status';

// ----------------------------------------------------------------------

export const STATUS_ICONS: Record<FeedbackStatus, { icon: string; color: string }> = {
  new: { icon: 'solar:clock-circle-bold', color: 'text.disabled' },
  seen: { icon: 'solar:eye-bold', color: 'info.main' },
  fixed: { icon: 'solar:check-circle-bold', color: 'success.main' },
  declined: { icon: 'solar:close-circle-bold', color: 'error.main' },
};
