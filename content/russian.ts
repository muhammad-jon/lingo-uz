import type { CourseContent } from '../src/server/content/format';

import { withPictures } from './russian/pictures';
import { week1 } from './russian/week-1';
import { week2 } from './russian/week-2';
import { week3 } from './russian/week-3';
import { week4 } from './russian/week-4';
import { week5 } from './russian/week-5';
import { week6 } from './russian/week-6';
import { week7 } from './russian/week-7';
import { week8 } from './russian/week-8';
import { week9 } from './russian/week-9';
import { week10 } from './russian/week-10';
import { week11 } from './russian/week-11';
import { week12 } from './russian/week-12';
import { week13 } from './russian/week-13';
import { week14 } from './russian/week-14';
import { week15 } from './russian/week-15';
import { week16 } from './russian/week-16';

// ----------------------------------------------------------------------

/** Reja: docs/course/russian-plan.md. Ruscha matnni ona tili egasi hali ko'rmagan. */
export const course: CourseContent = {
  slug: 'rus-tili-0-dan',
  title: 'Rus tili 0 dan',
  description:
    "Kundalik hayot va ish uchun rus tili. «Chinor» xostelida ishlayotgan Jasur bilan birga alifbodan boshlab, 16 haftada oddiy vaziyatlarda gaplashishni o'rganasiz.",
  status: 'published',
  modules: withPictures([
    week1,
    week2,
    week3,
    week4,
    week5,
    week6,
    week7,
    week8,
    week9,
    week10,
    week11,
    week12,
    week13,
    week14,
    week15,
    week16,
  ]),
};
