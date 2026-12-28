import { createNavigation } from 'next-intl/navigation';

import { routing } from './routing';

/** Havolalarga joriy tilni o'zi qo'shadi. `next/link` va `next/navigation` o'rniga shular ishlatiladi. */
export const { Link, redirect, useRouter, usePathname, getPathname } = createNavigation(routing);
