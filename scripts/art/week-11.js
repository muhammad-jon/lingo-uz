import {
  INK,
  add,
  box,
  cap,
  cyl,
  ext,
  gold,
  group,
  label,
  mat,
  poly,
  sph,
  steel,
  tor,
  tube,
  turn,
} from './kit.js';
import { person } from './people.js';
import { ANNA, OLGA, P, cloud, lilac, mint, rose, sand, sky, sun } from './scenes.js';

const PI = Math.PI;
const white = () => mat('#ffffff', { rough: 0.4, clear: 0.5 });
const card = () => mat('#d9a066', { rough: 0.6 });
const flat = [PI / 2, 0, 0];

/** Tik turgan varaq: satrlar [y, eni, rang] */
const sheet = (g, lines = [], { w = 1.6, h = 2.1, title, color = '#2f7de0' } = {}) => {
  add(g, box(w, h, 0.07, 0.03), white());
  if (title) label(g, title, w * 0.86, 0.34, { fg: color, size: 0.8 }, [0, h / 2 - 0.3, 0.045]);
  lines.forEach(([y, k = 0.76, c = '#c3cbd8', x = 0]) =>
    add(g, box(w * k, 0.075, 0.03, 0.015), c, [x - (w * (0.76 - k)) / 2, y, 0.045])
  );
};
const pen = (g, p, r, c = '#2f7de0', s = 1) => {
  const n = group(g, p, r, s);
  add(n, cyl(0.09, 0.09, 1.05, 0.03), mat(c, { rough: 0.25, clear: 1 }));
  add(n, cyl(0.09, 0.025, 0.24, 0.01), gold(), [0, -0.63, 0]);
  add(n, box(0.04, 0.42, 0.05, 0.02), gold(), [0.11, 0.3, 0]);
};
const squiggle = (g, p, s = 1, c = '#2447b8') =>
  add(
    group(g, p, [0, 0, 0], s),
    tube(
      [
        [-0.55, -0.02, 0],
        [-0.42, 0.24, 0],
        [-0.34, -0.14, 0],
        [-0.2, 0.12, 0],
        [-0.12, -0.1, 0],
        [0.02, 0.1, 0],
        [0.1, -0.09, 0],
        [0.24, 0.07, 0],
        [0.58, 0, 0],
      ],
      0.028
    ),
    c
  );
const check = (g, p, s = 1, c = '#22b573') =>
  add(
    g,
    tube(
      [
        [-0.13, 0, 0],
        [-0.03, -0.11, 0],
        [0.17, 0.14, 0],
      ],
      0.035
    ),
    c,
    p,
    [0, 0, 0],
    s
  );
/** Yumaloq muhr izi */
const seal = (g, p, c = '#3a63d8', s = 1) => {
  const n = group(g, p, [0, 0, -0.2], s);
  add(n, tor(0.32, 0.03), c);
  add(n, tor(0.23, 0.014), c);
  add(
    n,
    poly(
      Array.from({ length: 10 }, (_, i) => {
        const a = (i * PI) / 5 + PI / 2;
        const q = i % 2 ? 0.065 : 0.15;
        return [Math.cos(a) * q, Math.sin(a) * q];
      }),
      0.02,
      0.005
    ),
    c
  );
};
const wallCalendar = (g, c) => {
  add(g, box(1.9, 2.0, 0.12, 0.06), white());
  add(g, box(1.94, 0.5, 0.16, 0.06), c, [0, 0.8, 0]);
  [-0.55, 0.55].forEach((x) => add(g, tor(0.13, 0.035), steel(), [x, 1.08, 0], [0, PI / 2, 0]));
};
const bow = (g, p, c, s = 1) => {
  const n = group(g, p, [0, 0, 0], s);
  [-1, 1].forEach((k) =>
    add(n, tor(0.2, 0.07), c, [k * 0.22, 0.12, 0], [0, 0, k * 0.5], [1.15, 0.75, 1])
  );
  add(n, sph(0.11), c, [0, 0.04, 0]);
};
/** Odam belgisi: yuzsiz haykalcha */
const figure = (g, p, c, s = 1) => {
  const n = group(g, p, [0, 0, 0], s);
  const m = mat(c, { rough: 0.3, clear: 0.9 });
  add(n, sph(0.36), m, [0, 0.95, 0]);
  add(
    n,
    turn([
      [0.001, 0.52],
      [0.24, 0.5],
      [0.42, 0.34],
      [0.48, 0.05],
      [0.48, -0.75],
      [0.44, -0.82],
      [0.001, -0.82],
    ]),
    m,
    [0, 0, 0],
    [0, 0, 0],
    [1, 1, 0.75]
  );
};
const envelope = (g, c = '#ffffff') => {
  add(g, box(2.3, 1.5, 0.16, 0.06), mat(c, { rough: 0.45, clear: 0.5 }));
};
const leaf = (g, p, r, c, s = 1) => {
  const n = group(g, p, r, s);
  add(
    n,
    ext(
      (q) => {
        q.moveTo(0, -0.42);
        q.bezierCurveTo(0.42, -0.2, 0.34, 0.22, 0, 0.5);
        q.bezierCurveTo(-0.34, 0.22, -0.42, -0.2, 0, -0.42);
      },
      0.03,
      0.03
    ),
    mat(c, { rough: 0.45 })
  );
  add(n, cap(0.018, 0.85), '#a8551c', [0, -0.12, 0.05]);
};
const petals = (g, p, c, n, r, s, z = 0) => {
  for (let i = 0; i < n; i++) {
    const a = (i * PI * 2) / n;
    add(
      g,
      sph(s),
      c,
      [p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r, p[2] + z],
      [0, 0, a],
      [1.5, 0.75, 0.4]
    );
  }
};
const flake = (g, p, s) => {
  const n = group(g, p, [0, 0, 0.2], s);
  [0, 1, 2].forEach((i) =>
    add(n, cap(0.035, 0.42), mat('#fff', { glow: 0.3 }), [0, 0, 0], [0, 0, (i * PI) / 3])
  );
};

/** 11-hafta rasmlari: hujjatlar, pochta, yosh va oylar */
export const WEEK_11 = {
  nichego: {
    bg: lilac,
    spin: -0.35,
    tilt: 0.62,
    build: (g) => {
      // Bo'm-bo'sh quti
      const c = card();
      add(g, box(1.7, 0.08, 1.4, 0.03), '#b57f49', [0, -0.55, 0]);
      [-1, 1].forEach((s) => {
        add(g, box(1.7, 1.0, 0.07, 0.03), c, [0, -0.08, s * 0.68]);
        add(g, box(0.07, 1.0, 1.4, 0.03), c, [s * 0.83, -0.08, 0]);
        add(g, box(0.5, 0.06, 1.38, 0.03), '#e6b47d', [s * 1.04, 0.3, 0], [0, 0, s * -0.6]);
      });
      add(g, box(1.66, 0.06, 0.5, 0.03), '#e6b47d', [0, 0.28, 0.88], [0.6, 0, 0]);
      add(g, box(1.66, 0.06, 0.5, 0.03), '#e6b47d', [0, 0.55, -0.82], [1.1, 0, 0]);
    },
  },
  oshibka: {
    bg: rose,
    spin: -0.25,
    tilt: 0.06,
    build: (g) => {
      sheet(g, [[0.7], [0.42, 0.6], [0.14], [-0.14, 0.5], [-0.42]]);
      const n = group(g, [0.5, -0.45, 0.22]);
      const c = mat('#ef3f4f', { rough: 0.25, clear: 0.9 });
      [-1, 1].forEach((s) => add(n, cap(0.13, 0.95), c, [0, 0, 0], [0, 0, (s * PI) / 4]));
    },
  },
  ochered: {
    bg: sky,
    person: true,
    build: (g) => {
      const face = [0, 0.5, 0];
      person(group(g, [-0.98, 0.1, -1.5], face, 0.5), {
        hair: '#2a1c1c',
        style: 'short',
        top: '#8a63d2',
      });
      person(group(g, [-0.58, 0.02, -0.95], face, 0.54), { ...ANNA, front: undefined });
      person(group(g, [-0.1, -0.12, -0.35], face, 0.6), {
        hair: '#4a3024',
        style: 'swept',
        top: '#ff9f2e',
      });
      person(group(g, [0.5, -0.34, 0.3], face, 0.66), { ...OLGA, mouth: 'open' });
    },
  },
  pomoshch: {
    bg: sky,
    spin: -0.35,
    tilt: 0.1,
    build: (g) => {
      const r = mat('#f0463c', { rough: 0.3, clear: 0.9 });
      const w = mat('#ffffff', { rough: 0.3, clear: 0.9 });
      for (let i = 0; i < 8; i++)
        add(g, tor(0.85, 0.3, PI / 4 + 0.01), i % 2 ? w : r, [0, 0, 0], [0, 0, (i * PI) / 4]);
      for (let i = 0; i < 4; i++) {
        const a = (i * PI) / 2 + PI / 8 + PI / 4;
        add(g, sph(0.09), gold(), [Math.cos(a) * 1.17, Math.sin(a) * 1.17, 0]);
        add(g, tor(1.24, 0.035, PI / 2), '#e8c58d', [0, 0, 0], [0, 0, a]);
      }
    },
  },
  otvet: {
    bg: mint,
    spin: -0.2,
    tilt: 0.06,
    build: (g) => {
      const bubble = (p, c, text, s, k) => {
        const n = group(g, p, [0, 0, 0], k);
        add(n, box(1.5, 1.05, 0.24, 0.3), mat(c, { rough: 0.3, clear: 0.8 }));
        add(
          n,
          poly(
            [
              [-0.2, 0.1],
              [0.2, 0.1],
              [s * 0.35, -0.36],
            ],
            0.14,
            0.03
          ),
          c,
          [s * 0.36, -0.52, 0]
        );
        if (text) label(n, text, 0.8, 0.8, { size: 0.95 }, [0, 0, 0.13]);
        return n;
      };
      bubble([-0.55, 0.62, -0.2], '#8fa3bd', '?', -1, 0.82);
      const n = bubble([0.38, -0.38, 0.2], '#22b573', '', 1, 1.05);
      check(n, [-0.03, 0, 0.17], 2.3, '#ffffff');
    },
  },
  reshenie: {
    bg: sun,
    spin: -0.3,
    tilt: 0.3,
    build: (g) => {
      const piece = (x, y, c, z = 0, r = 0) => {
        const n = group(g, [x, y, z], [0, 0, r]);
        const m = mat(c, { rough: 0.3, clear: 0.8 });
        add(n, box(0.94, 0.94, 0.24, 0.06), m);
        return [n, m];
      };
      const [a, ma] = piece(-0.5, -0.5, '#2f7de0');
      add(a, cyl(0.17, 0.17, 0.24, 0.04), ma, [0, 0.55, 0.005], flat);
      const [b, mb] = piece(0.5, -0.5, '#ffb52e');
      add(b, cyl(0.17, 0.17, 0.26, 0.04), mb, [-0.55, 0, 0.005], flat);
      const [d, md] = piece(-0.5, 0.5, '#ef5d6f');
      add(d, cyl(0.17, 0.17, 0.26, 0.04), md, [0.55, 0, 0.005], flat);
      add(a, cyl(0.17, 0.17, 0.262, 0.04), ma, [0, 0.55, 0.006], flat);
      const [e, me] = piece(0.86, 0.86, '#22b573', 0.35, -0.22);
      add(e, cyl(0.17, 0.17, 0.24, 0.04), me, [0, -0.55, 0], flat);
    },
  },
  srok: {
    bg: sand,
    spin: -0.3,
    tilt: 0.16,
    build: (g) => {
      const w = mat('#b06a35', { rough: 0.35, clear: 0.7 });
      [-1, 1].forEach((s) => add(g, cyl(0.75, 0.75, 0.18, 0.06), w, [0, s * 1.1, 0]));
      [0, 1, 2].forEach((i) => {
        const a = (i * PI * 2) / 3 + 0.5;
        add(g, cyl(0.05, 0.05, 2.1, 0.02), w, [Math.cos(a) * 0.63, 0, Math.sin(a) * 0.63]);
      });
      const s = mat('#ffc23d', { rough: 0.7 });
      add(
        g,
        turn([
          [0.001, 0.38],
          [0.32, 0.38],
          [0.26, 0.24],
          [0.04, 0.02],
          [0.001, 0],
        ]),
        s
      );
      add(g, cyl(0.02, 0.02, 0.8, 0.005), s, [0, -0.45, 0]);
      add(
        g,
        turn([
          [0.001, -0.5],
          [0.12, -0.56],
          [0.42, -0.86],
          [0.44, -0.98],
          [0.001, -0.98],
        ]),
        s
      );
      add(
        g,
        turn([
          [0.3, -1.0],
          [0.5, -0.9],
          [0.5, -0.6],
          [0.2, -0.2],
          [0.06, 0],
          [0.2, 0.2],
          [0.5, 0.6],
          [0.5, 0.9],
          [0.3, 1.0],
        ]),
        mat('#dff3ff', { opacity: 0.32, rough: 0.05, clear: 1 })
      );
    },
  },
  podarok: {
    bg: rose,
    spin: -0.5,
    tilt: 0.3,
    build: (g) => {
      const c = mat('#7a5fe0', { rough: 0.3, clear: 0.7 });
      const y = mat('#ffd23f', { rough: 0.25, clear: 0.9 });
      add(g, box(1.5, 1.15, 1.5, 0.07), c, [0, -0.4, 0]);
      add(g, box(1.64, 0.34, 1.64, 0.07), '#8f77ee', [0, 0.28, 0]);
      add(g, box(0.28, 1.5, 1.66, 0.03), y, [0, -0.23, 0]);
      add(g, box(1.66, 1.5, 0.28, 0.03), y, [0, -0.23, 0]);
      bow(g, [0, 0.58, 0], y, 1.7);
    },
  },
  posylka: {
    bg: mint,
    spin: -0.5,
    tilt: 0.36,
    build: (g) => {
      add(g, box(2.0, 1.15, 1.4, 0.05), card());
      const s = mat('#f7ead2', { rough: 0.6 });
      add(g, box(0.09, 1.19, 1.44, 0.02), s, [-0.45, 0, 0]);
      add(g, box(2.04, 1.19, 0.09, 0.02), s, [0, 0, 0]);
      bow(g, [-0.45, 0.6, 0], s, 0.7);
      add(g, box(0.86, 0.5, 0.04, 0.02), white(), [0.3, -0.2, 0.7]);
      [0.1, -0.02, -0.14].forEach((y, i) =>
        add(g, box(0.62 - i * 0.12, 0.05, 0.02, 0.01), '#8f9bb0', [0.24, y - 0.2, 0.73])
      );
      add(g, box(0.36, 0.42, 0.04, 0.02), '#ef5d6f', [0.72, 0.29, 0.7]);
      add(g, box(0.27, 0.33, 0.05, 0.02), '#ffe3a8', [0.72, 0.29, 0.7]);
      add(g, sph(0.09), '#ff8a2b', [0.72, 0.3, 0.72], [0, 0, 0], [1, 1, 0.3]);
    },
  },
  pochta: {
    bg: sun,
    spin: -0.45,
    tilt: 0.16,
    build: (g) => {
      const b = mat('#2f6fd8', { rough: 0.28, clear: 0.9 });
      add(g, box(1.3, 1.3, 1.0, 0.08), b, [0, 0.25, 0]);
      add(g, cyl(0.5, 0.5, 1.3, 0.05), b, [0, 0.86, 0], [0, 0, PI / 2], [1.1, 1, 1]);
      add(g, box(0.86, 0.12, 0.08, 0.04), '#16305f', [0, 0.72, 0.51]);
      add(g, box(0.92, 0.05, 0.16, 0.02), '#5b93ee', [0, 0.82, 0.55], [0.4, 0, 0]);
      label(g, 'ПОЧТА', 1.1, 0.36, { size: 0.85 }, [0, 0.28, 0.515]);
      add(g, box(0.62, 0.4, 0.04, 0.02), white(), [0, -0.1, 0.52]);
      add(
        g,
        tube(
          [
            [-0.28, 0.07, 0.56],
            [0, -0.12, 0.56],
            [0.28, 0.07, 0.56],
          ],
          0.018
        ),
        '#2f6fd8'
      );
      [-0.45, 0.45].forEach((x) => add(g, box(0.14, 0.75, 0.14, 0.03), '#4a5568', [x, -0.7, 0]));
    },
  },
  pismo: {
    bg: lilac,
    spin: -0.25,
    tilt: 0.1,
    build: (g) => {
      const n = group(g, [0, 0, 0], [0, 0, 0.1]);
      envelope(n, '#fff4dd');
      add(
        n,
        poly(
          [
            [-1.08, 0.7],
            [1.08, 0.7],
            [0, -0.18],
          ],
          0.03,
          0.03
        ),
        '#ffe2ad',
        [0, 0, 0.11]
      );
      const h = mat('#ef4060', { rough: 0.25, clear: 1 });
      [-1, 1].forEach((s) =>
        add(n, sph(0.17), h, [s * 0.11, -0.05, 0.2], [0, 0, s * -0.6], [0.95, 1.25, 0.5])
      );
    },
  },
  kvitantsiya: {
    bg: sky,
    spin: -0.3,
    tilt: 0.12,
    build: (g) => {
      const n = group(g, [0, 0, 0], [0, 0, -0.08]);
      add(n, box(2.4, 1.35, 0.06, 0.03), mat('#fff3c9', { rough: 0.5 }));
      label(n, 'КВИТАНЦИЯ', 1.6, 0.32, { fg: '#c2571d', size: 0.85 }, [-0.3, 0.42, 0.04]);
      [0.12, -0.08, -0.28].forEach((y, i) =>
        add(n, box(1.3 - i * 0.25, 0.06, 0.02, 0.01), '#c9b27c', [-0.42 - i * 0.125, y, 0.04])
      );
      [0.05, 0.03, 0.07, 0.03, 0.05, 0.08, 0.03, 0.05].forEach((w, i) =>
        add(n, box(w, 0.6, 0.02, 0.005), INK, [0.42 + i * 0.1, -0.26, 0.04])
      );
      for (let i = 0; i < 7; i++)
        add(n, sph(0.055), '#a9d6f5', [-1.2, -0.56 + i * 0.185, 0.0], [0, 0, 0], [1, 1, 0.9]);
      seal(n, [0.82, 0.32, 0.05], '#3a63d8', 0.75);
    },
  },
  poluchit: P(sun, {
    ...OLGA,
    mouth: 'open',
    front: (g) => {
      const n = group(g, [0, -0.95, 0.62], [0.08, 0.16, 0], 0.62);
      add(n, box(1.5, 0.95, 0.8, 0.05), card());
      add(n, box(0.26, 0.98, 0.83, 0.02), '#f3d9a8');
      add(n, box(0.4, 0.26, 0.03, 0.01), white(), [0.46, -0.2, 0.41]);
      [-1, 1].forEach((s) => add(g, sph(0.13), '#fbcdae', [s * 0.5, -1.0, 0.86]));
    },
  }),
  vozrast: {
    bg: sand,
    person: true,
    build: (g) => {
      person(group(g, [-0.74, -0.62, 0.2], [0, 0.15, 0], 0.42), {
        hair: '#6b3f2a',
        style: 'short',
        top: '#ffb52e',
        mouth: 'open',
      });
      person(group(g, [-0.08, -0.3, -0.1], [0, 0, 0], 0.6), {
        hair: '#3b2a22',
        style: 'swept',
        top: '#2f9e75',
      });
      person(group(g, [0.68, -0.38, -0.2], [0, -0.15, 0], 0.58), {
        hair: '#e2e2e8',
        brow: '#c9c9d2',
        style: 'bald',
        top: '#5b74b8',
        mustache: true,
        beard: true,
      });
    },
  },
  chelovek: {
    bg: mint,
    tilt: 0.1,
    build: (g) => figure(g, [0, 0, 0], '#22a06b'),
  },
  lyudi: {
    bg: sky,
    tilt: 0.14,
    build: (g) => {
      figure(g, [-0.78, 0.06, -0.45], '#ffb52e', 0.9);
      figure(g, [0.78, 0.06, -0.45], '#ef5d6f', 0.9);
      figure(g, [0, 0, 0.25], '#2f7de0', 1);
    },
  },
  polovina: {
    bg: rose,
    tilt: 0.75,
    fit: 2.2,
    build: (g) => {
      add(g, cyl(1.3, 1.2, 0.1, 0.04), white(), [0, -0.12, 0]);
      const half = (r, c, y, h) =>
        add(
          g,
          ext(
            (s) => {
              s.absarc(0, 0, r, PI / 2, (PI * 3) / 2, false);
              s.closePath();
            },
            h,
            0.03
          ),
          c,
          [-0.02, y, 0],
          [-PI / 2, 0, 0]
        );
      half(1.05, mat('#d98b3f', { rough: 0.6 }), 0.02, 0.14);
      half(0.92, mat('#ffd05a', { rough: 0.45 }), 0.09, 0.08);
      [
        [-0.32, -0.55],
        [-0.65, -0.1],
        [-0.3, 0.12],
        [-0.45, 0.58],
      ].forEach(([x, z]) => add(g, cyl(0.17, 0.17, 0.06, 0.02), '#dc3f33', [x, 0.18, z]));
      [
        [-0.12, -0.2],
        [-0.68, 0.32],
        [-0.55, -0.42],
      ].forEach(([x, z]) =>
        add(g, sph(0.07), '#3dba6f', [x, 0.18, z], [0, x * 5, 0], [1.6, 0.4, 0.9])
      );
    },
  },
  primerno: {
    bg: lilac,
    spin: -0.3,
    tilt: 0.12,
    build: (g) => {
      const c = mat('#7a5fe0', { rough: 0.25, clear: 1 });
      [0.36, -0.36].forEach((y) =>
        add(
          g,
          tube(
            [
              [-0.95, y - 0.14, 0],
              [-0.5, y + 0.16, 0],
              [0, y, 0],
              [0.5, y - 0.16, 0],
              [0.95, y + 0.14, 0],
            ],
            0.17
          ),
          c
        )
      );
      [0.36, -0.36].forEach((y) =>
        [-1, 1].forEach((s) => add(g, sph(0.17), c, [s * 0.95, y + s * 0.14, 0]))
      );
    },
  },
  yanvar: {
    bg: ['#eaf6ff', '#8fc2ee'],
    spin: -0.15,
    tilt: 0.12,
    build: (g) => {
      const w = mat('#ffffff', { rough: 0.7, clear: 0.1 });
      add(g, sph(0.72), w, [0, -0.62, 0]);
      add(g, sph(0.52), w, [0, 0.3, 0]);
      [-1, 1].forEach((s) => add(g, sph(0.055), INK, [s * 0.17, 0.42, 0.48]));
      add(g, cyl(0.02, 0.08, 0.42, 0.01), '#ff8a2b', [0, 0.28, 0.68], [-PI / 2, 0, 0]);
      [-0.38, -0.66].forEach((y) => add(g, sph(0.07), '#e8413c', [0, y, 0.7]));
      add(g, tor(0.42, 0.11), '#e8413c', [0, -0.06, 0.02], [PI / 2, 0, 0]);
      add(g, cap(0.1, 0.42), '#e8413c', [0.3, -0.34, 0.6], [-0.2, 0, 0.12]);
      add(g, cyl(0.5, 0.5, 0.08, 0.03), INK, [0, 0.72, 0], [0, 0, -0.1]);
      add(g, cyl(0.32, 0.34, 0.44, 0.05), INK, [0.03, 0.95, 0], [0, 0, -0.1]);
      [-1, 1].forEach((s) => {
        add(g, cap(0.035, 0.6), '#8a5a33', [s * 0.92, -0.18, 0], [0, 0, s * -0.9]);
        add(g, cap(0.025, 0.16), '#8a5a33', [s * 1.12, 0.07, 0], [0, 0, s * 0.2]);
      });
      flake(g, [-1.0, 0.95, -0.2], 0.8);
      flake(g, [1.05, 0.75, -0.2], 0.65);
      flake(g, [-1.15, 0.35, -0.1], 0.45);
    },
  },
  mart: {
    bg: ['#fff3f6', '#f7b6c8'],
    tilt: 0.12,
    build: (g) => {
      // Bahor: uchta lola
      [
        [-0.55, 0.45, '#ffcb3d', 0.24],
        [0.55, 0.4, '#a86be0', -0.24],
        [0, 0.72, '#ef4060', 0],
      ].forEach(([x, y, c, r], i) => {
        const z = i === 2 ? 0.2 : 0;
        const m = mat(c, { rough: 0.35, clear: 0.6 });
        add(
          g,
          tube(
            [
              [x * 0.25, -1.1, z],
              [x * 0.55, -0.4, z],
              [x, y - 0.2, z],
            ],
            0.05
          ),
          '#3a9f58'
        );
        const n = group(g, [x, y, z], [0, 0, r]);
        add(
          n,
          turn([
            [0.001, -0.3],
            [0.22, -0.24],
            [0.32, 0],
            [0.27, 0.22],
            [0.2, 0.3],
          ]),
          m
        );
        [0, 1, 2, 3, 4].forEach((k) => {
          const a = (k * PI * 2) / 5 + 0.3;
          add(
            n,
            sph(0.17),
            m,
            [Math.sin(a) * 0.19, 0.2, Math.cos(a) * 0.19],
            [0, a, 0],
            [0.95, 1.5, 0.45]
          );
        });
      });
      [-1, 1].forEach((s) =>
        add(g, sph(0.5), '#4db56a', [s * 0.42, -0.72, 0.1], [0, 0, s * -0.45], [0.24, 1.15, 0.18])
      );
    },
  },
  may: {
    bg: mint,
    spin: -0.1,
    tilt: 0.12,
    build: (g) => {
      // Qoqigul va kapalak
      add(
        g,
        tube(
          [
            [-0.3, -1.2, 0],
            [-0.38, -0.5, 0],
            [-0.3, 0.1, 0],
          ],
          0.055
        ),
        '#3a9f58'
      );
      add(g, sph(0.4), '#4db56a', [0.02, -0.75, 0], [0, 0, -0.9], [0.3, 1.1, 0.2]);
      petals(g, [-0.3, 0.2, 0.05], white(), 11, 0.42, 0.2);
      add(g, sph(0.25), '#ffc62e', [-0.3, 0.2, 0.12], [0, 0, 0], [1, 1, 0.55]);
      const b = group(g, [0.72, 0.62, 0.25], [0.1, -0.35, -0.35]);
      const m = mat('#ff8a2b', { rough: 0.3, clear: 0.8 });
      [-1, 1].forEach((s) => {
        add(b, sph(0.3), m, [s * 0.28, 0.17, 0], [0, s * 0.5, s * -0.5], [1, 1.2, 0.12]);
        add(b, sph(0.21), '#ffb45c', [s * 0.22, -0.18, 0], [0, s * 0.5, s * 0.4], [1, 1.1, 0.14]);
        add(b, sph(0.08), '#fff3d6', [s * 0.32, 0.25, 0.05], [0, s * 0.5, 0], [1, 1, 0.4]);
        add(b, cap(0.014, 0.22), INK, [s * 0.07, 0.4, 0], [0, 0, s * -0.4]);
      });
      add(b, cap(0.05, 0.42), INK);
    },
  },
  iyul: {
    bg: ['#eefaff', '#7ccdf2'],
    tilt: 0.1,
    build: (g) => {
      // Yoz: kungaboqar va quyosh rangi
      add(
        g,
        tube(
          [
            [0, -1.35, -0.05],
            [0.06, -0.8, -0.05],
            [0, -0.1, -0.05],
          ],
          0.075
        ),
        '#3a9f58'
      );
      [-1, 1].forEach((s) =>
        add(g, sph(0.4), '#4db56a', [s * 0.38, -0.95, 0], [0, 0, s * -0.95], [0.42, 1.05, 0.2])
      );
      petals(g, [0, 0.35, -0.02], mat('#ffb21c', { rough: 0.4 }), 13, 0.72, 0.21);
      petals(g, [0, 0.35, 0.05], mat('#ffcf3d', { rough: 0.4 }), 12, 0.62, 0.2);
      add(g, sph(0.5), '#6f4023', [0, 0.35, 0.05], [0, 0, 0], [1, 1, 0.42]);
      for (let i = 0; i < 40; i++) {
        const a = i * 2.4;
        const r = 0.42 * Math.sqrt(i / 40);
        add(g, sph(0.03), '#a86c35', [
          Math.cos(a) * r,
          0.35 + Math.sin(a) * r,
          0.05 + 0.21 * Math.sqrt(1 - (r / 0.5) ** 2),
        ]);
      }
    },
  },
  sentyabr: {
    bg: ['#fff4e2', '#f5bf7d'],
    spin: -0.1,
    tilt: 0.12,
    build: (g) => {
      leaf(g, [-0.45, 0.25, 0], [0, 0, 0.55], '#f08a24', 1.35);
      leaf(g, [0.48, 0.42, -0.12], [0, 0, -0.5], '#e2512c', 1.2);
      leaf(g, [0.1, -0.52, 0.2], [0, 0, -0.15], '#ffc22e', 1.25);
      leaf(g, [1.0, -0.5, 0], [0, 0, -1.0], '#c9762a', 0.7);
      leaf(g, [-0.95, -0.6, 0], [0, 0, 1.1], '#e8a22e', 0.7);
    },
  },
  noyabr: {
    bg: ['#eef2f8', '#9fb0c8'],
    tilt: 0.12,
    build: (g) => {
      // Kech kuz: yomg'ir va soyabon
      const c = ['#e8413c', '#ff7a5c'];
      for (let i = 0; i < 8; i++)
        add(
          g,
          sph(1.0, (i * PI) / 4, PI / 4, 0, PI * 0.42),
          mat(c[i % 2], { rough: 0.35, clear: 0.7 }),
          [0, -0.2, 0],
          [0.12, 0.2, 0],
          [1, 0.72, 1]
        );
      add(g, sph(0.06), steel(), [0, 0.55, 0.05]);
      add(
        g,
        tube(
          [
            [0, 0.4, 0],
            [0, -0.4, 0],
            [0, -1.0, 0],
            [0.12, -1.18, 0],
            [0.28, -1.05, 0],
          ],
          0.045
        ),
        '#7b4a2b'
      );
      cloud(g, -0.2, 1.0, 1.35);
      [
        [-1.1, 0.35],
        [-1.2, -0.35],
        [1.1, 0.4],
        [1.18, -0.3],
        [-0.85, 0.75],
        [0.8, 0.8],
        [-0.95, -0.85],
        [0.95, -0.85],
      ].forEach(([x, y]) =>
        add(
          g,
          cap(0.032, 0.17),
          mat('#4f9be8', { rough: 0.1, clear: 1 }),
          [x, y, 0.3],
          [0, 0, -0.2]
        )
      );
    },
  },
  chislo: {
    bg: rose,
    spin: -0.3,
    tilt: 0.12,
    build: (g) => {
      wallCalendar(g, '#ef4f5f');
      label(g, '19', 1.6, 1.2, { fg: '#2b2430', size: 0.95 }, [0, -0.2, 0.065]);
      label(g, 'МАЯ', 1.0, 0.34, { size: 0.9 }, [0, 0.79, 0.085]);
    },
  },
  kalendar: {
    bg: sky,
    spin: -0.3,
    tilt: 0.12,
    build: (g) => {
      wallCalendar(g, '#2f7de0');
      for (let i = 0; i < 28; i++) {
        const x = -0.72 + (i % 7) * 0.24;
        const y = 0.34 - Math.floor(i / 7) * 0.32;
        add(g, box(0.17, 0.2, 0.05, 0.03), i % 7 > 4 ? '#ffb1b8' : '#cfdcec', [x, y, 0.06]);
      }
      add(g, tor(0.19, 0.035), '#ef3f4f', [0, -0.3, 0.11], [0, 0, 0], [1, 1.05, 1]);
    },
  },
  viza: {
    bg: mint,
    spin: -0.25,
    tilt: 0.3,
    build: (g) => {
      // Umumiy ko'rinish: hech qaysi davlatning hujjati emas
      [-1, 1].forEach((s) => {
        const n = group(g, [s * 0.76, 0, 0.06], [0, s * -0.14, 0]);
        add(n, box(1.56, 2.0, 0.08, 0.05), '#b8434f', [0, 0, -0.06]);
        add(n, box(1.46, 1.9, 0.08, 0.04), '#f6f1e4');
        if (s < 0) {
          seal(n, [-0.25, 0.45, 0.055], '#c9566b', 0.9);
          seal(n, [0.28, -0.35, 0.055], '#3a63d8', 0.95);
        } else {
          add(n, box(1.24, 1.15, 0.04, 0.03), '#bfe6d2', [0, 0.15, 0.04]);
          label(n, 'ВИЗА', 0.95, 0.36, { fg: '#17724a', size: 0.9 }, [0, 0.48, 0.065]);
          add(n, box(0.38, 0.48, 0.03, 0.02), '#fff', [-0.36, -0.03, 0.06]);
          add(n, sph(0.09), '#8fa3bd', [-0.36, 0.05, 0.08], [0, 0, 0], [1, 1, 0.3]);
          add(n, sph(0.15), '#8fa3bd', [-0.36, -0.17, 0.08], [0, 0, 0], [1, 0.6, 0.25]);
          [0.12, -0.03, -0.18].forEach((y) =>
            add(n, box(0.55, 0.055, 0.02, 0.01), '#5fae88', [0.24, y, 0.065])
          );
          add(n, box(1.1, 0.055, 0.02, 0.01), '#c9c2b0', [0, -0.68, 0.045]);
        }
      });
    },
  },
  registratsiya: {
    bg: sun,
    spin: -0.4,
    tilt: 0.45,
    build: (g) => {
      add(g, box(2.3, 0.08, 1.7, 0.03), white(), [0, -0.75, 0.1]);
      [-0.55, -0.35, -0.15].forEach((z) =>
        add(g, box(1.7, 0.03, 0.07, 0.01), '#c3cbd8', [-0.05, -0.7, z])
      );
      const s = group(g, [-0.62, -0.69, 0.5], [-PI / 2, 0, 0]);
      seal(s, [0, 0, 0], '#3a63d8', 1.05);
      const n = group(g, [0.45, -0.28, 0.35], [0, 0, -0.16]);
      const w = mat('#b0602c', { rough: 0.3, clear: 0.8 });
      add(n, cyl(0.42, 0.44, 0.2, 0.05), '#3a4256', [0, -0.22, 0]);
      add(
        n,
        turn([
          [0.001, 1.15],
          [0.2, 1.1],
          [0.29, 0.9],
          [0.22, 0.68],
          [0.13, 0.45],
          [0.2, 0.1],
          [0.36, -0.1],
          [0.001, -0.12],
        ]),
        w
      );
    },
  },
  dogovor: {
    bg: sand,
    spin: -0.25,
    tilt: 0.12,
    build: (g) => {
      const b = group(g, [0.12, 0.08, -0.12], [0, 0, -0.08]);
      sheet(b, [], { w: 1.75 });
      const n = group(g, [-0.08, 0, 0.02], [0, 0, 0.03]);
      sheet(n, [[0.42], [0.22], [0.02], [-0.18, 0.5]], {
        w: 1.75,
        title: 'ДОГОВОР',
        color: '#2b2430',
      });
      squiggle(n, [-0.43, -0.6, 0.06], 0.5);
      squiggle(n, [0.43, -0.6, 0.06], 0.5, '#c2384a');
      [-0.43, 0.43].forEach((x) => add(n, box(0.66, 0.03, 0.02, 0.01), INK, [x, -0.76, 0.045]));
      pen(g, [0.98, -0.1, 0.35], [0, 0, -0.5], '#22a06b');
    },
  },
  spravka: {
    bg: lilac,
    spin: -0.3,
    tilt: 0.1,
    build: (g) => {
      sheet(g, [[0.4], [0.18], [-0.04, 0.6]], { title: 'СПРАВКА', color: '#2b2430', w: 1.7 });
      seal(g, [0.32, -0.6, 0.07], '#3a63d8', 1.05);
      add(g, box(0.55, 0.03, 0.02, 0.01), INK, [-0.45, -0.72, 0.045]);
      squiggle(g, [-0.45, -0.6, 0.06], 0.42);
    },
  },
  podpis: {
    bg: sky,
    spin: -0.2,
    tilt: 0.3,
    build: (g) => {
      add(g, box(2.4, 1.3, 0.08, 0.04), white());
      add(g, box(1.8, 0.05, 0.03, 0.01), INK, [-0.05, -0.32, 0.05]);
      squiggle(g, [-0.2, -0.1, 0.08], 1.25);
      pen(g, [0.93, 0.5, 0.42], [0.35, 0, -0.6], '#ef4f5f', 1.05);
    },
  },
  kopiya: {
    bg: mint,
    spin: -0.4,
    tilt: 0.34,
    build: (g) => {
      const w = mat('#eef1f6', { rough: 0.35, clear: 0.7 });
      add(g, box(1.9, 0.75, 1.3, 0.12), w, [0, -0.2, 0]);
      add(g, box(1.94, 0.16, 1.34, 0.06), '#4a5568', [0, 0.24, 0]);
      add(g, box(1.6, 0.09, 0.12, 0.03), '#2b3246', [0, -0.22, 0.62]);
      const p = group(g, [0, -0.36, 1.0], [-PI / 2 + 0.22, 0, 0]);
      sheet(p, [[0.12], [-0.06, 0.55], [-0.24]], { w: 1.25, h: 0.95 });
      const q = group(g, [0, 0.78, -0.42], [-0.35, 0, 0]);
      sheet(q, [[0.3], [0.12, 0.55], [-0.06]], { w: 1.25, h: 1.05 });
      [0, 1].forEach((i) =>
        add(g, cyl(0.075, 0.075, 0.05, 0.02), i ? '#ef4f5f' : '#22b573', [
          0.55 + i * 0.22,
          0.34,
          0.5,
        ])
      );
    },
  },
  pol: {
    bg: sun,
    spin: -0.2,
    tilt: 0.06,
    build: (g) => {
      const b = mat('#2f7de0', { rough: 0.25, clear: 1 });
      const r = mat('#ef5d87', { rough: 0.25, clear: 1 });
      add(g, tor(0.42, 0.12), b, [-0.72, -0.18, 0]);
      add(g, cap(0.11, 0.5), b, [-0.2, 0.36, 0], [0, 0, -PI / 4]);
      add(g, cap(0.11, 0.32), b, [-0.18, 0.62, 0], [0, 0, PI / 2]);
      add(g, cap(0.11, 0.32), b, [0.03, 0.42, 0]);
      add(g, tor(0.42, 0.12), r, [0.82, 0.22, 0]);
      add(g, cap(0.11, 0.62), r, [0.82, -0.62, 0]);
      add(g, cap(0.11, 0.42), r, [0.82, -0.62, 0], [0, 0, PI / 2]);
    },
  },
  zapolnit: {
    bg: rose,
    spin: -0.28,
    tilt: 0.1,
    build: (g) => {
      add(g, box(1.95, 2.35, 0.1, 0.08), '#b5713c', [0, 0, -0.08]);
      sheet(g, [], { w: 1.7, h: 2.05 });
      add(g, box(0.7, 0.2, 0.14, 0.06), steel(), [0, 1.08, 0.06]);
      [0.62, 0.22, -0.18, -0.58].forEach((y, i) => {
        add(g, box(0.25, 0.25, 0.04, 0.04), '#c3cbd8', [-0.55, y, 0.04]);
        add(g, box(0.19, 0.19, 0.05, 0.03), '#fff', [-0.55, y, 0.045]);
        if (i < 2) check(g, [-0.55, y, 0.1]);
        add(g, box(0.9, 0.08, 0.03, 0.02), i < 2 ? '#5b6f8f' : '#d5dbe5', [0.16, y, 0.045]);
      });
      pen(g, [0.55, -0.05, 0.42], [0.2, 0, -0.75], '#ffb52e', 1.1);
    },
  },
  indeks: {
    bg: sand,
    spin: -0.22,
    tilt: 0.1,
    build: (g) => {
      envelope(g);
      [0, 1, 2, 3, 4, 5].forEach((i) => {
        const x = -0.88 + i * 0.27;
        add(g, box(0.23, 0.36, 0.03, 0.02), '#ffe1b0', [x, -0.42, 0.085]);
        label(g, '100011'[i], 0.22, 0.34, { fg: '#d2571a', size: 0.85 }, [x, -0.42, 0.105]);
      });
      [0.42, 0.22, 0.02].forEach((y, i) =>
        add(g, box(1.0 - i * 0.2, 0.06, 0.02, 0.01), '#b9c3d2', [-0.5 - i * 0.1, y, 0.085])
      );
      add(g, box(0.46, 0.54, 0.04, 0.02), '#2f9e75', [0.8, 0.35, 0.09]);
      add(g, box(0.36, 0.44, 0.05, 0.02), '#d8f3e4', [0.8, 0.35, 0.09]);
      petals(g, [0.8, 0.35, 0.12], '#ef5d6f', 5, 0.09, 0.055);
      add(g, sph(0.045), '#ffc62e', [0.8, 0.35, 0.13]);
    },
  },
  diplom: {
    bg: sky,
    spin: -0.25,
    tilt: 0.12,
    build: (g) => {
      add(g, box(2.4, 1.7, 0.08, 0.05), '#c79a45');
      add(g, box(2.22, 1.52, 0.1, 0.03), '#fffaf0');
      label(g, 'ДИПЛОМ', 1.5, 0.4, { fg: '#8a5a1c', size: 0.9 }, [0, 0.42, 0.055]);
      [0.1, -0.1].forEach((y, i) =>
        add(g, box(1.5 - i * 0.4, 0.06, 0.02, 0.01), '#d9c9a4', [0, y, 0.055])
      );
      const n = group(g, [0.72, -0.5, 0.12]);
      [-1, 1].forEach((s) =>
        add(n, box(0.17, 0.55, 0.05, 0.02), '#c2283c', [s * 0.1, -0.32, 0], [0, 0, s * 0.22])
      );
      add(n, cyl(0.27, 0.27, 0.1, 0.03), '#ef4f5f', [0, 0, 0.03], flat);
      add(n, cyl(0.18, 0.18, 0.12, 0.03), gold(), [0, 0, 0.05], flat);
      squiggle(g, [-0.55, -0.45, 0.07], 0.55);
    },
  },
  medknizhka: {
    bg: mint,
    spin: -0.4,
    tilt: 0.12,
    build: (g) => {
      add(g, box(1.55, 2.05, 0.2, 0.05), '#fffaf0', [0.04, -0.02, -0.04]);
      add(
        g,
        box(1.62, 2.12, 0.08, 0.06),
        mat('#2aa7a0', { rough: 0.35, clear: 0.7 }),
        [0, 0, 0.09]
      );
      add(g, box(1.62, 2.12, 0.06, 0.06), '#1f8a84', [0, 0, -0.15]);
      add(g, cyl(0.5, 0.5, 0.05, 0.02), '#fff', [0, 0.28, 0.14], flat);
      add(g, box(0.6, 0.2, 0.06, 0.03), '#22b573', [0, 0.28, 0.17]);
      add(g, box(0.2, 0.6, 0.06, 0.03), '#22b573', [0, 0.28, 0.17]);
      [-0.48, -0.68].forEach((y, i) =>
        add(g, box(0.95 - i * 0.3, 0.08, 0.02, 0.01), '#c9f0ec', [0, y, 0.135])
      );
    },
  },
};
