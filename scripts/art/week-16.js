import { person } from './people.js';
import {
  INK,
  add,
  box,
  cap,
  cyl,
  gold,
  group,
  label,
  mat,
  poly,
  sph,
  steel,
  tor,
  tube,
} from './kit.js';
import { JASUR, lilac, mint, pen, rose, sand, sky, star, sun, tick, white } from './scenes.js';

const PI = Math.PI;
const BLUE = '#2f7de0';
const GREEN = '#22b573';
const RED = '#ef4f5f';
const GRAY = '#c3cbd8';

/** Tik turgan varaq */
const sheet = (g, w = 1.7, h = 2.2) => add(g, box(w, h, 0.08, 0.04), white());
const row = (g, x, y, w, c = GRAY, h = 0.09) => add(g, box(w, h, 0.03, 0.015), c, [x, y, 0.055]);
const hand = (g, p, c = '#f2b88f') => add(g, sph(0.14), c, p);
const smallPen = (g, p, r, s = 0.55) => pen(group(g, p, r, s));
const clip = (g, y) => {
  add(g, box(0.62, 0.2, 0.14, 0.05), steel(), [0, y, 0.08]);
  add(g, tor(0.12, 0.04), steel(), [0, y + 0.14, 0.06]);
};

export const WEEK_16 = {
  /** Topshiriq: planshetdagi varaq, uchta katakdan biri kutmoqda */
  zadanie: {
    bg: sky,
    spin: -0.2,
    build: (g) => {
      add(g, box(2, 2.55, 0.12, 0.1), '#c98247', [0, 0, -0.1]);
      sheet(g, 1.76, 2.25);
      clip(g, 1.2);
      label(g, '№ 1', 0.9, 0.42, { fg: BLUE, size: 0.86 }, [-0.3, 0.78, 0.05]);
      [0.3, -0.2, -0.7].forEach((y, i) => {
        add(g, box(0.3, 0.3, 0.05, 0.05), i ? '#e8edf5' : '#dff5e8', [-0.6, y, 0.05]);
        row(g, 0.18, y, [0.95, 0.8, 0.9][i]);
      });
      tick(g, GREEN, [-0.58, 0.3, 0.14], 0.32);
      smallPen(g, [0.82, -0.62, 0.35], [0.2, 0, -0.55], 0.62);
    },
  },
  /** Tanlang: uchta variant, qo'l bittasini bosyapti */
  vyberite: {
    bg: sun,
    build: (g) => {
      [0.78, 0, -0.78].forEach((y, i) => {
        const on = i === 1;
        const n = group(g, [0, y, on ? 0.12 : 0]);
        add(n, box(2.2, 0.62, 0.16, 0.14), on ? '#dff5e8' : white());
        add(n, tor(0.17, 0.045), on ? GREEN : '#a9b3c4', [-0.78, 0, 0.1]);
        if (on) add(n, sph(0.1), GREEN, [-0.78, 0, 0.1], [0, 0, 0], [1, 1, 0.5]);
        row(n, 0.2, 0, 1.2, on ? '#8fdcb2' : GRAY, 0.13);
      });
      const h = group(g, [0.98, -0.42, 0.5], [0, 0, 0.55]);
      add(h, cap(0.12, 0.46), '#f2b88f', [0, 0.28, 0]);
      add(h, sph(0.27), '#f2b88f', [0.06, -0.12, 0], [0, 0, 0], [1.1, 1, 0.75]);
      add(h, cap(0.09, 0.2), '#f2b88f', [-0.2, 0, 0.06], [0, 0, 0.7]);
      add(h, cyl(0.26, 0.29, 0.42, 0.06), '#1f9d74', [0.08, -0.52, 0]);
    },
  },
  /** To'g'ri: katta yashil belgi */
  pravilnyy: {
    bg: mint,
    spin: -0.12,
    build: (g) => {
      add(g, cyl(1.1, 1.1, 0.26, 0.1), GREEN, [0, 0, 0], [PI / 2, 0, 0]);
      add(g, tor(1.02, 0.07), '#fff', [0, 0, 0.12]);
      tick(g, white(), [-0.03, -0.06, 0.24], 1.18);
    },
  },
  /** Variant: А, Б, В */
  variant: {
    bg: lilac,
    build: (g) => {
      [
        ['А', BLUE, -0.92, 0],
        ['Б', '#ff8a3d', 0, 0.14],
        ['В', '#8b5cf6', 0.92, 0],
      ].forEach(([letter, c, x, y]) => {
        const n = group(g, [x, y, 0], [0, 0, x * -0.08]);
        add(n, box(0.8, 1.15, 0.2, 0.14), c);
        label(n, letter, 0.7, 0.8, { size: 0.9 }, [0, 0.02, 0.11]);
      });
    },
  },
  /** Misol: 2 + 2 = 4, doskada */
  primer: {
    bg: sand,
    build: (g) => {
      add(g, box(2.5, 1.7, 0.16, 0.08), '#c98247');
      add(g, box(2.26, 1.46, 0.08, 0.04), mat('#2f7a5b', { rough: 0.8, clear: 0 }), [0, 0, 0.07]);
      label(g, '2 + 2 = 4', 2, 0.72, { size: 0.8 }, [0, 0.12, 0.12]);
      add(g, box(2.1, 0.1, 0.26, 0.04), '#a9683a', [0, -0.82, 0.14]);
      add(g, cap(0.05, 0.26), white(), [-0.5, -0.72, 0.2], [0, 0, PI / 2]);
      add(g, cap(0.05, 0.18), '#ffd23f', [-0.02, -0.72, 0.22], [0, 0, PI / 2]);
      add(g, box(0.42, 0.16, 0.2, 0.04), BLUE, [0.62, -0.69, 0.2]);
    },
  },
  /** Matn: sarlavha va satrlar to'la varaq */
  tekst: {
    bg: sky,
    spin: -0.22,
    build: (g) => {
      sheet(g, 1.85, 2.4);
      row(g, 0, 0.86, 1.05, BLUE, 0.17);
      [0.52, 0.3, 0.08, -0.14, -0.5, -0.72, -0.94].forEach((y, i) => {
        const w = i === 3 ? 0.8 : i === 6 ? 0.55 : 1.45;
        row(g, (w - 1.45) / 2, y, w, '#5f6b80', 0.085);
      });
    },
  },
  /** Qism: doiraning bitta bo'lagi ajralgan */
  chast: {
    bg: rose,
    tilt: 0.1,
    build: (g) => {
      const slice = (from, to, r) => {
        const pts = [[0, 0]];
        for (let i = 0; i <= 40; i++) {
          const a = from + ((to - from) * i) / 40;
          pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return poly(pts, 0.32, 0.05);
      };
      add(g, slice(PI / 2, PI * 2, 1.05), '#dfe5f0');
      add(g, slice(0, PI / 2, 1.05), '#ff8a3d', [0.24, 0.24, 0.12]);
    },
  },
  /** Imtihon: Jasur stolda varaqqa yozyapti, tepasida soat */
  ekzamen: {
    bg: sand,
    person: true,
    build: (g) => {
      person(group(g, [0, 0.02, -0.3], [0, 0, 0], 0.86), {
        ...JASUR,
        front: undefined,
        mouth: 'smile',
      });
      add(g, box(3, 0.24, 1.1, 0.08), '#c98247', [0, -1.28, 0.55]);
      const p = group(g, [0.02, -1.02, 0.72], [-0.95, 0, 0]);
      add(p, box(0.96, 0.78, 0.04, 0.02), white());
      [0.22, 0.04, -0.14].forEach((y, i) => {
        add(p, box(0.12, 0.12, 0.03, 0.02), i < 2 ? GREEN : GRAY, [-0.34, y, 0.03]);
        add(p, box(0.5, 0.05, 0.02, 0.01), GRAY, [0.06, y, 0.03]);
      });
      hand(g, [0.52, -0.9, 0.86]);
      hand(g, [-0.62, -1.02, 0.78]);
      smallPen(g, [0.44, -0.72, 0.95], [0.3, 0, -0.5], 0.3);
      const c = group(g, [0.86, 0.84, -0.1], [0, 0, 0], 0.4);
      add(c, cyl(0.86, 0.86, 0.2, 0.08), RED, [0, 0, 0], [PI / 2, 0, 0]);
      add(c, cyl(0.7, 0.7, 0.06, 0.02), white(), [0, 0, 0.1], [PI / 2, 0, 0]);
      add(c, box(0.09, 0.5, 0.05, 0.02), INK, [0, 0.22, 0.16]);
      add(c, box(0.4, 0.09, 0.05, 0.02), INK, [0.17, 0, 0.16]);
    },
  },
  /** Daraja: A1 dan boshlanadigan zinapoya, bayroqcha birinchi pog'onada */
  uroven: {
    bg: mint,
    spin: -0.3,
    build: (g) => {
      [
        ['А1', GREEN, 0.7],
        ['А2', '#a9d8f5', 1.2],
        ['В1', '#c7b6f2', 1.7],
      ].forEach(([text, c, h], i) => {
        const x = (i - 1) * 0.86;
        add(g, box(0.84, h, 0.84, 0.07), c, [x, h / 2, 0]);
        label(g, text, 0.7, 0.42, { fg: i ? '#4b5670' : '#fff', size: 0.86 }, [x, h - 0.3, 0.43]);
      });
      add(g, cyl(0.035, 0.035, 0.8, 0.01), steel(), [-0.96, 1.08, 0]);
      add(
        g,
        poly(
          [
            [0, 0.2],
            [0.46, 0],
            [0, -0.2],
          ],
          0.04,
          0.02
        ),
        RED,
        [-0.9, 1.26, 0]
      );
    },
  },
  /** Sertifikat: ramkali yotiq varaq va muhr-lenta */
  sertifikat: {
    bg: sun,
    spin: -0.16,
    build: (g) => {
      add(g, box(2.6, 1.85, 0.1, 0.05), gold());
      add(g, box(2.36, 1.61, 0.08, 0.03), white(), [0, 0, 0.04]);
      label(g, 'СЕРТИФИКАТ', 1.9, 0.36, { fg: BLUE, size: 0.86 }, [0, 0.48, 0.09]);
      add(g, box(1.3, 0.09, 0.03, 0.015), '#5f6b80', [0, 0.14, 0.09]);
      add(g, box(1.7, 0.06, 0.03, 0.015), GRAY, [0, -0.08, 0.09]);
      add(g, box(0.7, 0.05, 0.03, 0.015), GRAY, [-0.62, -0.48, 0.09]);
      [-1, 1].forEach((s) =>
        add(g, box(0.17, 0.5, 0.04, 0.02), RED, [0.74 + s * 0.12, -0.72, 0.1], [0, 0, s * 0.28])
      );
      add(g, cyl(0.29, 0.29, 0.1, 0.03), gold(), [0.74, -0.42, 0.14], [PI / 2, 0, 0]);
      star(g, 0.74, -0.42, 0.2, 0.17, RED);
    },
  },
  /** Ball: tablo, 20 dan 18 */
  ball: {
    bg: lilac,
    spin: -0.14,
    build: (g) => {
      add(g, box(2.4, 1.6, 0.26, 0.14), '#2b3350');
      add(g, box(2.14, 1.34, 0.06, 0.08), '#1a2036', [0, 0, 0.12]);
      label(g, '18 / 20', 1.95, 0.8, { fg: '#ffd23f', size: 0.86 }, [0, 0.16, 0.16]);
      for (let i = 0; i < 10; i++)
        add(
          g,
          box(0.15, 0.2, 0.05, 0.03),
          mat(i < 9 ? GREEN : '#4b5670', { glow: i < 9 ? 0.3 : 0 }),
          [-0.86 + i * 0.191, -0.42, 0.17]
        );
      [-0.7, 0.7].forEach((x) => add(g, cyl(0.09, 0.09, 0.5, 0.03), steel(), [x, -1, 0]));
      add(g, box(2, 0.14, 0.7, 0.06), steel(), [0, -1.24, 0]);
    },
  },
  /** Baho: kundalikdagi qizil «5» */
  otsenka: {
    bg: rose,
    spin: -0.2,
    build: (g) => {
      sheet(g, 1.8, 2.2);
      for (let i = 0; i < 5; i++) row(g, 0, 0.8 - i * 0.4, 1.5, '#d6e4f7', 0.035);
      row(g, -0.62, -0.02, 0.035, '#f7b6be', 2);
      label(g, '5', 1.1, 1.3, { fg: '#e5303f', size: 0.98 }, [0.1, 0.08, 0.08]);
      add(
        g,
        tube(
          [
            [-0.42, -0.66, 0.08],
            [-0.05, -0.76, 0.08],
            [0.34, -0.64, 0.08],
            [0.62, -0.72, 0.08],
          ],
          0.035
        ),
        '#e5303f'
      );
      smallPen(g, [0.92, 0.1, 0.35], [0.2, 0, -0.5], 0.66);
    },
  },
};
