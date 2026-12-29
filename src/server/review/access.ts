import 'server-only';
import { timingSafeEqual } from 'crypto';

import { hashToken } from '../auth/tokens';

// ----------------------------------------------------------------------

/** Tekshiruvchi ro'yxatdan o'tmaydi: maxfiy havola yetarli. REVIEW_KEY bo'lmasa, sahifa yopiq. */
export function canReview(key: string) {
  const secret = process.env.REVIEW_KEY ?? '';
  if (secret.length < 20) return false;

  return timingSafeEqual(Buffer.from(hashToken(String(key))), Buffer.from(hashToken(secret)));
}
