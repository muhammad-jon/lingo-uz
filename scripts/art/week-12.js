import { person } from './people.js';
import {
  add,
  group,
  sph,
  box,
  cap,
  tor,
  tube,
  cyl,
  ext,
  poly,
  label,
  mat,
  gold,
  steel,
  INK,
} from './kit.js';
import {
  P,
  sky,
  sun,
  mint,
  rose,
  sand,
  lilac,
  white,
  tick,
  calendar,
  DIMA,
  JASUR,
  MADINA,
  NILUFAR,
  LENA,
  OLGA,
  VIKTOR,
} from './scenes.js';

const PI = Math.PI;
const dark = () => mat('#2b2f45', { rough: 0.25, clear: 0.9 });
const gloss = (c) => mat(c, { rough: 0.22, clear: 0.9 });

/** Telefon go'shagi */
const handset = (g, c, p = [0, 0, 0], r = [0, 0, 0], s = 1) => {
  const n = group(g, p, r, s);
  add(
    n,
    tube(
      [
        [-0.72, -0.12, 0],
        [-0.5, 0.2, 0],
        [0, 0.34, 0],
        [0.5, 0.2, 0],
        [0.72, -0.12, 0],
      ],
      0.16
    ),
    gloss(c)
  );
  [-1, 1].forEach((k) => {
    add(n, cyl(0.29, 0.25, 0.26, 0.09), gloss(c), [k * 0.74, -0.2, 0], [0, 0, k * 0.2]);
    add(n, cyl(0.2, 0.2, 0.06, 0.02), INK, [k * 0.77, -0.35, 0], [0, 0, k * 0.2]);
  });
  return n;
};
/** To'lqin yoylari */
const waves = (g, c, p, rz, list = [0.3, 0.5, 0.7], w = 0.05, arc = PI / 2) =>
  list.forEach((r) => add(g, tor(r, w, arc), c, p, [0, 0, rz]));
/** Smartfon korpusi. Qaytargan guruhga ekran narsalari qo'yiladi */
const smart = (g, c = '#eaf1ff') => {
  const t = group(g, [0, 0, 0], [-0.06, 0, -0.06]);
  add(t, box(1.3, 2.3, 0.18, 0.2), dark());
  add(t, box(1.16, 2.14, 0.04, 0.14), mat(c, { rough: 0.2, clear: 0.9 }), [0, 0, 0.09]);
  add(t, box(0.3, 0.06, 0.02, 0.03), INK, [0, 0.95, 0.12]);
  return t;
};
/** Chat pufagi: dumi chapda yoki o'ngda */
const chat = (g, c, w, h, p, side = -1, r = [0, 0, 0]) => {
  const n = group(g, p, r);
  add(n, box(w, h, 0.2, Math.min(w, h) * 0.32), gloss(c));
  add(
    n,
    poly(
      [
        [side * w * 0.2, -h * 0.4],
        [side * w * 0.42, -h * 0.3],
        [side * w * 0.46, -h * 0.5 - 0.24],
      ],
      0.1,
      0.04
    ),
    gloss(c)
  );
  return n;
};
const lines = (g, c, rows, z = 0.12) =>
  rows.forEach(([x, y, w]) => add(g, box(w, 0.09, 0.04, 0.03), c, [x, y, z]));
/** Uchi egilgan strelka: aylanma harakat */
const turnArrow = (g, c, R, from, arc, w = 0.09) => {
  const n = group(g, [0, 0, 0], [0, 0, from]);
  add(n, tor(R, w, arc), gloss(c));
  const a = arc;
  add(
    n,
    poly(
      [
        [-0.26, -0.02],
        [0.26, -0.02],
        [0, 0.34],
      ],
      0.12,
      0.05
    ),
    gloss(c),
    [Math.cos(a) * R, Math.sin(a) * R, 0],
    [0, 0, a]
  );
};
const arrow = (g, c, p, rz = 0, s = 1) =>
  add(
    g,
    poly(
      [
        [-0.5, 0.12],
        [0.05, 0.12],
        [0.05, 0.36],
        [0.55, 0],
        [0.05, -0.36],
        [0.05, -0.12],
        [-0.5, -0.12],
      ],
      0.12,
      0.05
    ),
    gloss(c),
    p,
    [0, 0, rz],
    s
  );
const cross = (g, c, p, s = 1) => {
  const n = group(g, p, [0, 0, 0], s);
  [-1, 1].forEach((k) =>
    add(n, box(0.24, 1.2, 0.16, 0.08), gloss(c), [0, 0, 0], [0, 0, (k * PI) / 4])
  );
};
const envelope = (g) => {
  add(g, box(2.0, 1.35, 0.2, 0.08), white());
  add(
    g,
    poly(
      [
        [-0.92, 0.58],
        [0.92, 0.58],
        [0, -0.18],
      ],
      0.06,
      0.05
    ),
    '#dbe6f7',
    [0, 0, 0.12]
  );
  add(g, sph(0.17), gloss('#ef4f5f'), [0, -0.12, 0.2], [0, 0, 0], [1, 1, 0.4]);
};
const hand = (g, p, skin = '#f2b88f') => add(g, sph(0.15), skin, p);
/** Odamning yuzi oldida emas, yonidagi go'shak */
const atEar = (c) => (g) => {
  handset(g, c, [0.68, 0.08, 0.32], [0, 0.5, -PI / 2 + 0.12], 0.62);
  hand(g, [0.86, -0.1, 0.42]);
};
const desk = (g, c, plate) => {
  add(
    g,
    ext(
      (q) => {
        q.moveTo(-0.8, 0);
        q.lineTo(0.8, 0);
        q.lineTo(0.8, 0.22);
        q.lineTo(-0.55, 0.72);
        q.lineTo(-0.8, 0.72);
        q.closePath();
      },
      1.9,
      0.06
    ),
    gloss(c),
    [0, -0.6, 0],
    [0, -PI / 2, 0]
  );
  const f = group(g, [0, -0.12, 0.08], [-1.2, 0, 0]);
  plate(f);
};

export const WEEK_12 = {
  allo: P(mint, { ...JASUR, mouth: 'open', front: atEar('#ef4f5f') }),
  svyaz: {
    bg: sky,
    spin: -0.2,
    tilt: 0.12,
    build: (g) => {
      const m = steel();
      [-1, 1].forEach((s) => add(g, cap(0.055, 2.05), m, [s * 0.3, -0.35, 0], [0, 0, s * 0.27]));
      [-1.05, -0.55, -0.05].forEach((y) =>
        add(g, box(0.62 - (y + 1.05) * 0.24 + 0.28, 0.07, 0.08, 0.03), m, [0, y, 0])
      );
      [
        [-0.8, 0.62],
        [-0.3, -0.68],
      ].forEach(([y, a]) => add(g, cap(0.035, 0.8), m, [0, y, 0], [0, 0, a + PI / 2]));
      add(g, sph(0.2), mat('#ef4f5f', { glow: 0.35 }), [0, 0.82, 0]);
      waves(g, gloss('#3f8cff'), [0, 0.82, 0], -PI / 4, [0.42, 0.7, 0.98], 0.06);
      waves(g, gloss('#3f8cff'), [0, 0.82, 0], (PI * 3) / 4, [0.42, 0.7, 0.98], 0.06);
      add(g, box(1.7, 0.12, 0.9, 0.05), '#a5dcc0', [0, -1.45, 0]);
    },
  },
  slyshno: {
    bg: sand,
    spin: -0.2,
    tilt: 0.05,
    build: (g) => {
      const s = '#f2b88f';
      const e = group(g, [0.35, 0, 0]);
      add(
        e,
        ext(
          (q) => {
            q.moveTo(-0.45, 0.35);
            q.bezierCurveTo(-0.5, 1.25, 0.7, 1.35, 0.72, 0.35);
            q.bezierCurveTo(0.72, -0.25, 0.3, -0.3, 0.22, -0.75);
            q.bezierCurveTo(0.1, -1.2, -0.45, -1.1, -0.4, -0.65);
            q.bezierCurveTo(-0.36, -0.3, -0.42, 0, -0.45, 0.35);
          },
          0.18,
          0.13
        ),
        s
      );
      add(
        e,
        tube(
          [
            [-0.2, 0.42, 0.24],
            [0.05, 0.85, 0.26],
            [0.45, 0.62, 0.26],
            [0.4, 0.15, 0.26],
            [0.05, -0.15, 0.26],
            [0.02, -0.55, 0.24],
          ],
          0.075
        ),
        '#dd9468'
      );
      add(e, sph(0.17), '#c97c52', [0.02, 0.2, 0.2], [0, 0, 0], [0.9, 1.2, 0.4]);
      waves(g, gloss('#3f8cff'), [-0.35, 0.15, 0.1], (PI * 3) / 4, [0.35, 0.65, 0.95], 0.065);
    },
  },
  zanyato: {
    bg: rose,
    spin: -0.15,
    tilt: 0.06,
    build: (g) => {
      const t = smart(g, '#ffe3e6');
      handset(t, '#ef4f5f', [0, 0.28, 0.24], [0, 0, 0], 0.52);
      [-0.3, 0, 0.3].forEach((x) => add(t, sph(0.1), gloss('#ef4f5f'), [x, -0.22, 0.16]));
      add(t, cyl(0.27, 0.27, 0.1, 0.04), gloss('#ef4f5f'), [0, -0.7, 0.14], [PI / 2, 0, 0]);
      cross(t, '#fff', [0, -0.7, 0.24], 0.27);
    },
  },
  nabrat: {
    bg: mint,
    spin: -0.2,
    tilt: 0.08,
    build: (g) => {
      add(g, box(1.8, 2.3, 0.3, 0.2), dark());
      for (let i = 0; i < 12; i++) {
        const p = [-0.52 + (i % 3) * 0.52, 0.76 - Math.floor(i / 3) * 0.5, 0.2];
        const t = '123456789*0#'[i];
        add(g, box(0.42, 0.38, 0.16, 0.12), i === 4 ? gloss('#22b573') : white(), p);
        label(g, t, 0.34, 0.32, { fg: i === 4 ? '#fff' : INK, size: 0.85 }, [p[0], p[1], 0.29]);
      }
    },
  },
  perezvonit: {
    bg: mint,
    spin: -0.15,
    tilt: 0.05,
    build: (g) => {
      handset(g, '#22b573', [0, -0.02, 0.05], [0, 0, 0.5], 0.78);
      turnArrow(g, '#3f8cff', 1.12, PI * 0.1, PI * 0.72);
      turnArrow(g, '#3f8cff', 1.12, PI * 1.1, PI * 0.72);
    },
  },
  davat: {
    bg: sand,
    person: true,
    build: (g) => {
      person(group(g, [-0.62, -0.28, -0.2], [0, 0.55, 0], 0.68), { ...LENA, mouth: 'open' });
      person(group(g, [0.62, -0.3, -0.2], [0, -0.55, 0], 0.68), { ...DIMA, mouth: 'open' });
      const k = group(g, [0, -0.72, 0.62], [0, 0, 0], 0.62);
      add(k, box(0.8, 0.66, 0.6, 0.06), gloss('#ef5d87'));
      add(k, box(0.88, 0.18, 0.68, 0.05), gloss('#ff86a8'), [0, 0.36, 0]);
      add(k, box(0.15, 0.86, 0.7, 0.03), gold(), [0, 0.04, 0]);
      [-1, 1].forEach((s) => add(k, tor(0.13, 0.05), gold(), [s * 0.14, 0.56, 0], [0, s * 0.4, 0]));
      hand(g, [-0.3, -0.8, 0.68], LENA.skin);
      hand(g, [0.3, -0.8, 0.68], DIMA.skin);
    },
  },
  otpravit: {
    bg: sky,
    spin: -0.3,
    tilt: 0.1,
    build: (g) => {
      envelope(group(g, [0.2, 0.05, 0], [0, 0, 0.14]));
      [0.4, 0, -0.4].forEach((y, i) =>
        add(
          g,
          cap(0.05, [0.5, 0.75, 0.4][i]),
          gloss('#3f8cff'),
          [-1.3, y - 0.12, 0],
          [0, 0, PI / 2 + 0.14]
        )
      );
      arrow(g, '#22b573', [1.0, 0.72, 0.3], 0.5, 0.85);
    },
  },
  pokazat: P(lilac, {
    ...NILUFAR,
    mouth: 'open',
    front: (g) => {
      const f = group(g, [0.05, -0.9, 0.7], [-0.12, 0, 0.05]);
      add(f, box(1.0, 0.72, 0.06, 0.04), white());
      add(f, box(0.86, 0.58, 0.03, 0.02), '#8fd0ff', [0, 0, 0.035]);
      add(f, sph(0.08), mat('#ffcf33', { glow: 0.4 }), [0.26, 0.14, 0.06], [0, 0, 0], [1, 1, 0.3]);
      add(
        f,
        poly(
          [
            [-0.42, -0.27],
            [-0.12, 0.12],
            [0.08, -0.1],
            [0.2, 0.02],
            [0.42, -0.27],
          ],
          0.02,
          0.008
        ),
        '#3dba6f',
        [0, 0, 0.06]
      );
      [-1, 1].forEach((s) => hand(g, [s * 0.54 + 0.05, -0.95, 0.74], NILUFAR.skin));
    },
  }),
  nravitsya: P(sun, {
    ...MADINA,
    mouth: 'open',
    front: (g) => {
      const t = group(g, [0.72, -0.62, 0.62], [0, -0.2, -0.05], 0.95);
      const s = MADINA.skin ?? '#f2b88f';
      add(t, box(0.42, 0.42, 0.3, 0.14), s, [0, -0.1, 0]);
      add(t, cap(0.1, 0.3), s, [-0.09, 0.22, 0.02], [0, 0, 0.12]);
      [0.05, -0.07, -0.19].forEach((y) =>
        add(t, cap(0.065, 0.2), s, [0.06, y, 0.13], [0, 0, PI / 2])
      );
    },
  }),
  srochno: {
    bg: rose,
    spin: -0.2,
    tilt: 0.12,
    build: (g) => {
      add(g, cyl(0.95, 1.05, 0.34, 0.1), dark(), [0, -0.75, 0]);
      add(
        g,
        cyl(0.66, 0.74, 0.85, 0.12),
        mat('#ff3b4e', { rough: 0.12, clear: 1, glow: 0.35 }),
        [0, -0.18, 0]
      );
      add(
        g,
        sph(0.65, 0, PI * 2, 0, PI / 2),
        mat('#ff3b4e', { rough: 0.12, clear: 1, glow: 0.35 }),
        [0, 0.2, 0]
      );
      add(
        g,
        cap(0.1, 0.35),
        mat('#fff', { glow: 0.6, opacity: 0.75 }),
        [-0.32, 0.12, 0.55],
        [0, 0, 0.1]
      );
      [-1.15, -0.6, 0, 0.6, 1.15].forEach((a) =>
        add(
          g,
          cap(0.07, 0.34),
          gloss('#ffb52e'),
          [Math.sin(a) * 1.28, 0.05 + Math.cos(a) * 1.28, 0],
          [0, 0, -a]
        )
      );
    },
  },
  vazhno: {
    bg: sun,
    spin: -0.2,
    tilt: 0.06,
    build: (g) => {
      const p = group(g, [-0.15, 0, 0], [0, 0, 0.05]);
      add(p, box(1.7, 2.2, 0.12, 0.08), white());
      lines(
        p,
        '#b9c3d3',
        [
          [0, 0.7, 1.2],
          [0, 0.45, 1.2],
          [-0.2, -0.5, 0.8],
          [0, -0.75, 1.2],
        ],
        0.08
      );
      add(p, box(1.35, 0.42, 0.05, 0.06), '#ffe36b', [0, 0, 0.07]);
      lines(
        p,
        INK,
        [
          [0, 0.08, 1.15],
          [-0.15, -0.09, 0.85],
        ],
        0.11
      );
      add(g, cyl(0.52, 0.52, 0.2, 0.08), gloss('#ef4f5f'), [0.8, 0.8, 0.25], [PI / 2, 0, 0]);
      add(g, cap(0.09, 0.26), '#fff', [0.8, 0.9, 0.38], [0, 0, 0], [1, 1, 0.5]);
      add(g, sph(0.1), '#fff', [0.8, 0.56, 0.38], [0, 0, 0], [1, 1, 0.5]);
    },
  },
  zhal: P(sky, {
    ...DIMA,
    mouth: 'none',
    tilt: 0.12,
    extra: (h) => {
      add(
        h,
        tube(
          [
            [-0.17, -0.33, 0.52],
            [-0.08, -0.26, 0.565],
            [0, -0.24, 0.575],
            [0.08, -0.26, 0.565],
            [0.17, -0.33, 0.52],
          ],
          0.022
        ),
        '#8e3b3b'
      );
      add(
        h,
        sph(0.075),
        mat('#6cc3ff', { rough: 0.1, clear: 1 }),
        [-0.27, -0.2, 0.56],
        [0, 0, 0],
        [0.8, 1.3, 0.6]
      );
    },
  }),
  soobshchenie: {
    bg: lilac,
    spin: -0.2,
    tilt: 0.08,
    build: (g) => {
      const c = chat(g, '#7a5fe0', 2.2, 1.45, [0, 0.1, 0]);
      lines(c, '#fff', [
        [0, 0.3, 1.5],
        [0, 0.04, 1.5],
        [-0.3, -0.22, 0.9],
      ]);
      add(g, cyl(0.33, 0.33, 0.18, 0.07), gloss('#ef4f5f'), [1.05, 0.8, 0.2], [PI / 2, 0, 0]);
      label(g, '1', 0.5, 0.5, { size: 0.85 }, [1.05, 0.8, 0.31]);
    },
  },
  otvetit: {
    bg: mint,
    spin: -0.2,
    tilt: 0.08,
    build: (g) => {
      const a = chat(g, '#ffffff', 1.7, 0.85, [-0.3, 0.68, -0.15]);
      label(a, '?', 0.7, 0.7, { fg: '#3f8cff', size: 0.95 }, [0, 0, 0.12]);
      const b = chat(g, '#22b573', 1.7, 0.85, [0.3, -0.5, 0.15], 1);
      lines(b, '#fff', [
        [0, 0.13, 1.1],
        [-0.2, -0.13, 0.7],
      ]);
    },
  },
  napisat: {
    bg: sun,
    spin: -0.2,
    tilt: 0.12,
    build: (g) => {
      const c = chat(g, '#ffffff', 2.2, 1.4, [0, 0, 0]);
      add(
        c,
        tube(
          Array.from({ length: 13 }, (_, i) => [
            -0.8 + i * 0.095,
            0.02 + Math.sin(i * 1.25) * 0.14,
            0.13,
          ]),
          0.045
        ),
        '#3f8cff'
      );
      const p = group(g, [0.37, 0.0, 0.18], [0.25, 0, -0.65]);
      add(p, cyl(0.02, 0.13, 0.3, 0.01), '#f6d3a6', [0, 0.15, 0], [PI, 0, 0]);
      add(p, sph(0.045), INK, [0, 0.03, 0]);
      add(p, cyl(0.14, 0.14, 1.15, 0.02), gloss('#ffb52e'), [0, 0.86, 0]);
      add(p, cyl(0.145, 0.145, 0.14, 0.02), steel(), [0, 1.48, 0]);
      add(p, cyl(0.14, 0.14, 0.2, 0.06), '#ff86a8', [0, 1.62, 0]);
    },
  },
  foto: {
    bg: rose,
    spin: -0.35,
    tilt: 0.12,
    build: (g) => {
      add(g, box(2.2, 1.4, 0.7, 0.2), dark());
      add(g, box(2.22, 0.5, 0.72, 0.1), '#ef8a3c', [0, -0.15, 0]);
      add(g, box(0.8, 0.32, 0.5, 0.1), dark(), [0, 0.8, 0]);
      add(g, cyl(0.62, 0.62, 0.36, 0.08), steel(), [0, -0.05, 0.45], [PI / 2, 0, 0]);
      add(g, cyl(0.5, 0.5, 0.3, 0.06), dark(), [0, -0.05, 0.56], [PI / 2, 0, 0]);
      add(
        g,
        sph(0.38),
        mat('#3f6fd8', { rough: 0.05, clear: 1 }),
        [0, -0.05, 0.62],
        [0, 0, 0],
        [1, 1, 0.45]
      );
      add(g, sph(0.08), mat('#fff', { glow: 0.7 }), [-0.13, 0.1, 0.79], [0, 0, 0], [1, 1, 0.4]);
      add(g, cyl(0.17, 0.17, 0.14, 0.05), gloss('#ef4f5f'), [0.75, 0.74, 0]);
      add(g, box(0.34, 0.22, 0.08, 0.05), mat('#fff3b8', { glow: 0.5 }), [-0.75, 0.42, 0.34]);
    },
  },
  lokatsiya: {
    bg: mint,
    spin: -0.15,
    tilt: 0.06,
    build: (g) => {
      const t = smart(g, '#dff2e4');
      add(t, box(1.14, 0.2, 0.03, 0.01), '#ffd166', [0, -0.35, 0.115], [0, 0, 0.12]);
      add(t, box(0.18, 1.9, 0.03, 0.01), '#fff', [-0.25, -0.05, 0.115], [0, 0, -0.08]);
      add(t, box(0.4, 0.34, 0.03, 0.03), '#a5dcc0', [0.3, -0.75, 0.115]);
      add(t, box(0.36, 0.45, 0.03, 0.03), '#8fd0ff', [0.32, 0.65, 0.115]);
      const p = group(t, [0.12, -0.3, 0.32]);
      const r = gloss('#ef3f52');
      add(p, sph(0.36), r, [0, 0.72, 0], [0, 0, 0], [1, 1, 0.7]);
      add(p, cyl(0.31, 0.015, 0.68, 0.01), r, [0, 0.3, 0], [0, 0, 0], [1, 1, 0.7]);
      add(p, sph(0.15), '#fff', [0, 0.74, 0.2], [0, 0, 0], [1, 1, 0.5]);
    },
  },
  ssylka: {
    bg: sky,
    spin: -0.25,
    tilt: 0.1,
    build: (g) => {
      const link = (p, c, ry) => {
        const n = group(g, p, [0, ry, 0.6]);
        const R = 0.38;
        const L = 0.42;
        const pts = [];
        for (let i = 0; i <= 8; i++) {
          const a = PI / 2 - (i * PI) / 8;
          pts.push([L + Math.cos(a) * R, Math.sin(a) * R, 0]);
        }
        for (let i = 0; i <= 8; i++) {
          const a = -PI / 2 - (i * PI) / 8;
          pts.push([-L + Math.cos(a) * R, Math.sin(a) * R, 0]);
        }
        add(n, tube(pts, 0.15, true), gloss(c));
      };
      link([-0.52, -0.36, 0], '#3f8cff', 0.35);
      link([0.52, 0.36, 0], '#22b573', -0.75);
    },
  },
  fayl: {
    bg: sand,
    spin: -0.25,
    tilt: 0.08,
    build: (g) => {
      add(
        g,
        poly(
          [
            [-0.85, -1.1],
            [0.85, -1.1],
            [0.85, 0.55],
            [0.3, 1.1],
            [-0.85, 1.1],
          ],
          0.12,
          0.06
        ),
        white()
      );
      add(
        g,
        poly(
          [
            [0.3, 1.1],
            [0.3, 0.55],
            [0.85, 0.55],
          ],
          0.08,
          0.05
        ),
        '#c5d5ee',
        [0.02, 0.02, 0.1]
      );
      lines(
        g,
        '#b9c3d3',
        [
          [-0.35, 0.6, 0.6],
          [0, 0.3, 1.25],
          [0, 0.05, 1.25],
        ],
        0.14
      );
      add(g, box(1.5, 0.62, 0.14, 0.1), gloss('#ef4f5f'), [-0.25, -0.5, 0.16]);
      label(g, 'ФАЙЛ', 1.3, 0.5, { size: 0.8 }, [-0.25, -0.5, 0.24]);
    },
  },
  gruppa: {
    bg: lilac,
    spin: -0.15,
    tilt: 0.06,
    build: (g) => {
      const c = chat(g, '#ffffff', 2.6, 1.75, [0, 0, 0]);
      [
        [-0.72, '#3f8cff', 0.8],
        [0.72, '#ffb52e', 0.8],
        [0, '#22b573', 1],
      ].forEach(([x, m, k], i) => {
        const n = group(c, [x, -0.05, i === 2 ? 0.3 : 0.16], [0, 0, 0], k);
        add(n, sph(0.25), gloss(m), [0, 0.3, 0], [0, 0, 0], [1, 1, 0.7]);
        add(n, sph(0.42, 0, PI * 2, 0, PI / 2), gloss(m), [0, -0.38, 0], [0, 0, 0], [1, 1, 0.6]);
      });
    },
  },
  podtverdit: {
    bg: mint,
    spin: -0.2,
    tilt: 0.08,
    build: (g) => {
      const c = chat(g, '#ffffff', 2.1, 1.3, [0, 0.12, -0.05]);
      lines(c, '#b9c3d3', [
        [-0.1, 0.32, 1.4],
        [-0.3, 0.05, 1.0],
      ]);
      add(g, cyl(0.62, 0.62, 0.22, 0.08), gloss('#22b573'), [0.72, -0.45, 0.25], [PI / 2, 0, 0]);
      tick(g, '#fff', [0.7, -0.48, 0.4], 0.72);
    },
  },
  pomoch: {
    bg: sky,
    spin: -0.25,
    tilt: 0.12,
    build: (g) => {
      for (let i = 0; i < 8; i++)
        add(
          g,
          tor(0.85, 0.33, PI / 4 + 0.01),
          i % 2 ? white() : gloss('#ef4038'),
          [0, 0, 0],
          [0, 0, (i * PI) / 4 + PI / 8]
        );
      add(g, tor(1.24, 0.045), '#ffd9a0', [0, 0, 0]);
    },
  },
  podozhdite: {
    bg: sun,
    spin: -0.2,
    tilt: 0.1,
    build: (g) => {
      const gl = mat('#dff3ff', { opacity: 0.36, rough: 0.06, clear: 1 });
      const y = mat('#ffb52e', { rough: 0.8, clear: 0 });
      [-1, 1].forEach((s) => {
        add(g, cyl(0.85, 0.85, 0.2, 0.07), gloss('#c98247'), [0, s * 1.2, 0]);
        add(g, cap(0.06, 2.1), gloss('#c98247'), [s * 0.72, 0, 0]);
        add(g, s > 0 ? cyl(0.6, 0.08, 1.05, 0.02) : cyl(0.08, 0.6, 1.05, 0.02), gl, [
          0,
          s * 0.55,
          0,
        ]);
      });
      add(g, cyl(0.36, 0.07, 0.55, 0.02), y, [0, 0.38, 0]);
      add(g, cyl(0.02, 0.02, 0.7, 0.005), y, [0, -0.2, 0]);
      add(g, cyl(0.1, 0.52, 0.42, 0.03), y, [0, -0.84, 0]);
    },
  },
  zapisatsya: {
    bg: mint,
    spin: -0.2,
    tilt: 0.1,
    build: (g) => {
      calendar(g, (n, i, p) =>
        add(n, box(0.38, 0.4, 0.06, 0.06), i === 5 ? gloss('#22b573') : '#dfe6f0', p)
      );
      tick(g, '#fff', [-0.26, -0.47, 0.22], 0.32);
      const p = group(g, [0.12, -0.6, 0.32], [0.35, 0, -0.75]);
      add(p, cyl(0.02, 0.1, 0.24, 0.01), INK, [0, 0.12, 0], [PI, 0, 0]);
      add(p, cyl(0.12, 0.12, 1.2, 0.05), gloss('#3f8cff'), [0, 0.82, 0]);
    },
  },
  otmenit: {
    bg: rose,
    spin: -0.2,
    tilt: 0.1,
    build: (g) => {
      calendar(g, (n, i, p) => add(n, box(0.38, 0.4, 0.06, 0.06), '#dfe6f0', p));
      cross(g, '#ef4f5f', [0.1, -0.2, 0.32], 1.1);
    },
  },
  perenesti: {
    bg: sky,
    spin: -0.2,
    tilt: 0.1,
    build: (g) => {
      calendar(g, (n, i, p) =>
        add(
          n,
          box(0.38, 0.4, 0.06, 0.06),
          i === 4 ? '#ffc9cf' : i === 6 ? gloss('#22b573') : '#dfe6f0',
          p
        )
      );
      arrow(g, '#3f8cff', [-0.26, -0.45, 0.34], 0, 0.85);
    },
  },
  trubka: {
    bg: sky,
    spin: -0.3,
    tilt: 0.3,
    build: (g) => {
      desk(g, '#ef4f5f', (f) => {
        add(f, cyl(0.52, 0.52, 0.08, 0.03), white(), [0, 0, 0.12], [PI / 2, 0, 0]);
        for (let i = 0; i < 10; i++) {
          const a = (i * PI) / 5.6 + 0.4;
          add(
            f,
            sph(0.075),
            INK,
            [Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0.17],
            [0, 0, 0],
            [1, 1, 0.5]
          );
        }
        add(f, cyl(0.15, 0.15, 0.1, 0.03), gold(), [0, 0, 0.17], [PI / 2, 0, 0]);
      });
      handset(g, '#ef4f5f', [0, 0.72, -0.15], [0, 0, 0.12], 1.1);
      add(
        g,
        tube(
          [
            [-0.85, 0.35, -0.1],
            [-1.25, 0, 0],
            [-1.05, -0.45, 0.1],
            [-0.8, -0.45, 0.1],
          ],
          0.045
        ),
        INK
      );
    },
  },
  avtootvetchik: {
    bg: lilac,
    spin: -0.25,
    tilt: 0.14,
    build: (g) => {
      add(g, box(2.4, 1.5, 0.6, 0.18), dark());
      add(g, box(2.0, 0.85, 0.1, 0.1), mat('#fff3d6', { rough: 0.3 }), [0, 0.18, 0.3]);
      [-0.48, 0.48].forEach((x) => {
        add(g, tor(0.24, 0.07), gloss('#7a5fe0'), [x, 0.2, 0.38]);
        for (let k = 0; k < 3; k++)
          add(g, box(0.06, 0.36, 0.05, 0.02), '#7a5fe0', [x, 0.2, 0.38], [0, 0, (k * PI) / 3]);
      });
      add(g, box(0.96, 0.07, 0.06, 0.02), '#7a5fe0', [0, -0.05, 0.38]);
      add(g, sph(0.13), mat('#ff3b4e', { glow: 0.6 }), [-0.8, -0.5, 0.32], [0, 0, 0], [1, 1, 0.5]);
      [-0.3, 0.05, 0.4].forEach((x) =>
        add(g, box(0.26, 0.17, 0.1, 0.05), white(), [x, -0.5, 0.32])
      );
      add(
        g,
        poly(
          [
            [-0.1, -0.13],
            [0.15, 0],
            [-0.1, 0.13],
          ],
          0.06,
          0.03
        ),
        gloss('#22b573'),
        [0.85, -0.5, 0.34]
      );
    },
  },
  soedinit: {
    bg: sun,
    spin: -0.2,
    tilt: 0.14,
    build: (g) => {
      const b = group(g, [0, 0, 0], [0, 0, 0.35]);
      [
        [-1, '#3f8cff'],
        [1, '#22b573'],
      ].forEach(([s, c]) => {
        add(b, cyl(0.42, 0.42, 0.7, 0.12), gloss(c), [s * 0.72, 0, 0], [0, 0, PI / 2]);
        add(b, cyl(0.2, 0.2, 0.3, 0.06), gloss(c), [s * 1.15, 0, 0], [0, 0, PI / 2]);
        add(
          b,
          tube(
            [
              [s * 1.25, 0, 0],
              [s * 1.6, 0.05, 0],
              [s * 1.8, -s * 0.35, 0],
              [s * 2.05, -s * 0.4, 0],
            ],
            0.08
          ),
          INK
        );
      });
      [-0.18, 0.18].forEach((y) => add(b, box(0.42, 0.1, 0.14, 0.03), steel(), [-0.2, y, 0]));
      [
        [-0.35, 0.95, 0.25],
        [0, 1.05, 0],
        [0.35, 0.95, -0.25],
      ].forEach(([x, y, r]) =>
        add(b, cap(0.05, 0.24), gloss('#ff8a2b'), [x, y - 0.15, 0], [0, 0, r])
      );
    },
  },
  soveshchanie: {
    bg: sand,
    person: true,
    build: (g) => {
      person(group(g, [0, 0.18, -0.6], [0, 0, 0], 0.56), { ...VIKTOR, mouth: 'open' });
      person(group(g, [-0.78, -0.18, -0.15], [0, 0.75, 0], 0.56), OLGA);
      person(group(g, [0.78, -0.18, -0.15], [0, -0.75, 0], 0.56), JASUR);
      const t = group(g, [0, -1.0, 0.45], [0.16, 0, 0]);
      add(t, cyl(1.12, 1.12, 0.14, 0.06), gloss('#c98247'), [0, 0, 0], [0, 0, 0], [1, 1, 0.62]);
      [
        [-0.45, 0.1, 0.2],
        [0.45, 0.1, -0.2],
        [0, -0.2, 0],
      ].forEach(([x, z, r]) =>
        add(t, box(0.36, 0.03, 0.26, 0.01), white(), [x, 0.09, z], [0, r, 0])
      );
    },
  },
  dobavochnyy: {
    bg: mint,
    spin: -0.3,
    tilt: 0.3,
    build: (g) => {
      desk(g, '#3a4766', (f) => {
        add(f, box(0.95, 0.4, 0.08, 0.05), mat('#b9f5cf', { glow: 0.25 }), [0.28, 0.42, 0.12]);
        label(f, '№ 12', 0.9, 0.36, { fg: '#14532d', size: 0.82 }, [0.28, 0.42, 0.17]);
        for (let i = 0; i < 9; i++)
          add(f, box(0.2, 0.17, 0.12, 0.05), white(), [
            0.02 + (i % 3) * 0.27,
            0.05 - Math.floor(i / 3) * 0.24,
            0.13,
          ]);
      });
      handset(g, '#3a4766', [-0.62, 0.02, 0.05], [0.35, PI / 2, 0], 0.85);
    },
  },
  predstavit: {
    bg: sky,
    spin: -0.2,
    tilt: 0.06,
    build: (g) => {
      [-1, 1].forEach((s) =>
        add(g, box(0.16, 1.3, 0.04, 0.02), '#3f8cff', [s * 0.32, 1.1, -0.05], [0, 0, -s * 0.42])
      );
      add(g, box(0.3, 0.2, 0.14, 0.05), steel(), [0, 0.55, 0.02]);
      add(g, box(2.1, 1.4, 0.14, 0.12), white(), [0, -0.25, 0]);
      add(g, box(2.1, 0.34, 0.16, 0.1), gloss('#3f8cff'), [0, 0.3, 0.01]);
      add(g, sph(0.2), '#f2b88f', [-0.62, -0.2, 0.1], [0, 0, 0], [1, 1, 0.5]);
      add(
        g,
        sph(0.32, 0, PI * 2, 0, PI / 2),
        gloss('#22b573'),
        [-0.62, -0.75, 0.1],
        [0, 0, 0],
        [1, 1, 0.4]
      );
      label(g, 'ИВАНОВ', 1.15, 0.36, { fg: INK, size: 0.8 }, [0.36, -0.22, 0.09]);
      lines(
        g,
        '#b9c3d3',
        [
          [0.28, -0.5, 0.9],
          [0.14, -0.7, 0.6],
        ],
        0.09
      );
    },
  },
  zakaz: {
    bg: sand,
    spin: -0.22,
    tilt: 0.1,
    build: (g) => {
      add(g, box(1.8, 2.3, 0.14, 0.12), gloss('#c98247'));
      add(g, box(1.55, 1.95, 0.06, 0.04), white(), [0, -0.08, 0.09]);
      add(g, box(0.75, 0.26, 0.2, 0.08), steel(), [0, 1.06, 0.08]);
      [0.5, 0.05, -0.4].forEach((y, i) => {
        add(g, box(0.28, 0.28, 0.06, 0.05), i < 2 ? gloss('#22b573') : '#dfe6f0', [-0.5, y, 0.14]);
        if (i < 2) tick(g, '#fff', [-0.51, y - 0.01, 0.2], 0.22);
        add(g, box([0.75, 0.6, 0.7][i], 0.1, 0.04, 0.03), '#b9c3d3', [
          0.15 - [0, 0.075, 0.025][i],
          y,
          0.13,
        ]);
      });
      add(g, box(0.72, 0.6, 0.55, 0.05), '#e9a552', [0.78, -0.95, 0.42]);
      add(g, box(0.17, 0.62, 0.57, 0.02), '#fff0c9', [0.78, -0.95, 0.42]);
    },
  },
};
