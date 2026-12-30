import { person, badge } from './people.js';
import {
  THREE,
  add,
  group,
  sph,
  box,
  cap,
  tor,
  tube,
  turn,
  cyl,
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
  star,
  tick,
  pot,
  tie,
  visor,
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
const glassy = (o = 0.4) => mat('#d9f0ff', { opacity: o, rough: 0.05, clear: 1 });
const wood = '#c98247';
const line = '#b9c3d3';

const hand = (g, p, c = '#f2b88f') => add(g, sph(0.15), c, p);
/** Yeng: yelkadan qo'lgacha */
const arm = (g, from, to, c, skin) => {
  const mid = from.map((v, i) => (v + to[i]) / 2);
  mid[0] += from[0] > 0 ? 0.12 : -0.12;
  add(g, tube([from, mid, to], 0.14), c);
  hand(g, to, skin);
};
/** Qog'ozdagi matn qatorlari: [x, y, eni] */
const lines = (g, rows, z = 0.08, c = line) =>
  rows.forEach(([x, y, w]) => add(g, box(w, 0.08, 0.03, 0.03), c, [x + w / 2, y, z]));
const drop = (g, p, s = 1) =>
  add(
    g,
    turn([
      [0.001, -0.14],
      [0.12, -0.08],
      [0.12, 0.03],
      [0.001, 0.24],
    ]),
    mat('#3fa9ff', { rough: 0.12, clear: 1 }),
    p,
    [0, 0, 0],
    s
  );
const steam = (g, x, y) =>
  add(
    g,
    tube(
      [
        [x, y, 0],
        [x + 0.12, y + 0.18, 0],
        [x - 0.06, y + 0.36, 0],
        [x + 0.08, y + 0.56, 0],
      ],
      0.045
    ),
    mat('#ffffff', { opacity: 0.85 })
  );
/** Yashil doiradagi belgi: ish bitdi */
const done = (g, p, s = 1) => {
  const n = group(g, p, [0, 0, 0], s);
  add(n, cyl(0.42, 0.42, 0.16, 0.06), gloss('#22b573'), [0, 0, 0], [PI / 2, 0, 0]);
  tick(n, '#fff', [-0.02, -0.03, 0.12], 0.5);
};
const wrench = (g, p, r, s = 1) => {
  const n = group(g, p, r, s);
  add(n, box(0.2, 1.25, 0.12, 0.05), steel());
  [-1, 1].forEach((k) => {
    add(
      n,
      tor(0.2, 0.09, PI * 1.45),
      steel(),
      [0, k * 0.76, 0],
      [0, 0, k > 0 ? PI * 0.78 : -PI * 0.22]
    );
  });
  return n;
};
/** Yopiq jo'mrak: devordan chiqqan quvur va dastak */
const faucet = (g) => {
  const m = steel();
  add(g, cyl(0.42, 0.42, 0.12, 0.04), m, [-1, 0.4, 0], [0, 0, PI / 2]);
  add(
    g,
    tube(
      [
        [-0.95, 0.4, 0],
        [-0.2, 0.42, 0],
        [0.42, 0.38, 0],
        [0.6, 0.12, 0],
        [0.6, -0.12, 0],
      ],
      0.19
    ),
    m
  );
  add(g, cyl(0.24, 0.24, 0.16, 0.04), m, [0.6, -0.16, 0]);
  add(g, cyl(0.24, 0.27, 0.36, 0.06), m, [-0.25, 0.66, 0]);
  add(g, cap(0.09, 0.8), gloss('#ef4f5f'), [-0.25, 0.93, 0], [0, 0, PI / 2]);
  add(g, cap(0.09, 0.8), gloss('#ef4f5f'), [-0.25, 0.93, 0], [PI / 2, 0, 0]);
};
/** Qo'lqop: kaft va besh barmoq */
const glove = (g, c, p, r, k = 1) => {
  const n = group(g, p, r, [k, 1, 1]);
  add(n, box(0.72, 0.72, 0.3, 0.14), c);
  [-0.27, -0.09, 0.09, 0.27].forEach((x, i) =>
    add(n, cap(0.1, [0.3, 0.42, 0.4, 0.26][i]), c, [x, 0.5 + [0, 0.06, 0.05, -0.02][i], 0])
  );
  add(n, cap(0.11, 0.28), c, [0.46, 0.08, 0], [0, 0, -0.75]);
  return n;
};
/** Muhandis kaskasi */
const helmet = (g, c = '#ffc52e') => {
  const m = gloss(c);
  add(g, sph(1, 0, PI * 2, 0, PI / 2), m, [0, 0, 0], [0, 0, 0], [1, 0.86, 1.12]);
  add(g, cyl(1.12, 1.12, 0.1, 0.04), m, [0, 0, 0.06], [0, 0, 0], [1, 1, 1.18]);
  add(g, cyl(0.62, 0.62, 0.09, 0.04), m, [0, -0.02, 1.0], [0.1, 0, 0], [1.1, 1, 0.75]);
  [-0.3, 0, 0.3].forEach((x) =>
    add(
      g,
      tor(1, 0.07, PI),
      m,
      [x, 0, 0],
      [0, PI / 2, 0],
      [1.1 - Math.abs(x) * 0.12, 0.88 - Math.abs(x) * 0.12, 1]
    )
  );
};
const crowd = [
  [-0.62, 0, -0.45, 0.2, 0.68],
  [0.62, 0, -0.45, -0.2, 0.68],
  [0, -0.32, 0.2, 0, 0.8],
];

export const WEEK_14 = {
  rezyume: {
    bg: sky,
    spin: -0.22,
    tilt: 0.1,
    build: (g) => {
      add(g, box(1.8, 2.4, 0.1, 0.06), white());
      add(g, box(1.8, 0.4, 0.12, 0.06), gloss('#3f8cff'), [0, 1.0, 0.01]);
      label(g, 'РЕЗЮМЕ', 1.3, 0.3, { size: 0.85 }, [0, 1.0, 0.08]);
      add(g, box(0.64, 0.72, 0.06, 0.04), '#cfe6fb', [-0.48, 0.32, 0.06]);
      add(g, sph(0.17), '#f2b88f', [-0.48, 0.42, 0.11], [0, 0, 0], [1, 1.1, 0.5]);
      add(
        g,
        sph(0.185, 0, PI * 2, 0, PI / 2),
        '#2c201d',
        [-0.48, 0.46, 0.11],
        [0, 0, 0],
        [1, 1.05, 0.55]
      );
      add(
        g,
        sph(0.27, 0, PI * 2, 0, PI / 2),
        '#1f9d74',
        [-0.48, -0.02, 0.1],
        [0, 0, 0],
        [1, 0.95, 0.4]
      );
      lines(g, [
        [0, 0.54, 0.7],
        [0, 0.34, 0.5],
        [0, 0.14, 0.62],
        [-0.72, -0.34, 1.42],
        [-0.72, -0.56, 1.15],
        [-0.72, -0.78, 1.35],
        [-0.72, -1.0, 0.8],
      ]);
    },
  },
  obrazovanie: {
    bg: lilac,
    spin: -0.45,
    tilt: 0.3,
    build: (g) => {
      [
        ['#22b573', 0.9, -0.9, 0.05],
        ['#3f8cff', 0.85, -0.6, -0.12],
      ].forEach(([c, w, y, r]) => {
        const b = group(g, [0, y, 0], [0, r, 0]);
        add(b, box(w * 2, 0.26, 1.25, 0.05), c);
        add(b, box(w * 2 - 0.08, 0.18, 1.27, 0.02), '#fffaf0', [0.06, 0, 0.02]);
      });
      add(g, cyl(0.52, 0.6, 0.45, 0.06), dark(), [0, -0.22, 0]);
      add(g, box(1.7, 0.09, 1.7, 0.04), dark(), [0, 0.06, 0], [0, PI / 4, 0]);
      add(g, sph(0.08), gold(), [0, 0.14, 0]);
      add(
        g,
        tube(
          [
            [0, 0.14, 0],
            [0.5, 0.13, 0.4],
            [0.76, 0.05, 0.6],
            [0.78, -0.3, 0.62],
          ],
          0.03
        ),
        gold()
      );
      add(g, cyl(0.05, 0.1, 0.3, 0.02), gold(), [0.78, -0.44, 0.62]);
    },
  },
  vakansiya: {
    bg: sun,
    spin: -0.3,
    tilt: 0.16,
    build: (g) => {
      const c = gloss('#3f8cff');
      add(g, box(1.15, 1.2, 0.2, 0.18), c, [0, 0.45, -0.45], [-0.08, 0, 0]);
      add(g, box(1.2, 0.2, 1.05, 0.1), c, [0, -0.3, 0.05]);
      add(g, cyl(0.09, 0.09, 0.55, 0.02), steel(), [0, -0.65, 0.05]);
      for (let i = 0; i < 5; i++) {
        const a = (i * PI * 2) / 5 + 0.3;
        add(
          g,
          box(0.66, 0.09, 0.12, 0.04),
          dark(),
          [Math.sin(a) * 0.32, -0.93, 0.05 + Math.cos(a) * 0.32],
          [0, a - PI / 2, 0]
        );
        add(g, sph(0.09), dark(), [Math.sin(a) * 0.62, -1.02, 0.05 + Math.cos(a) * 0.62]);
      }
      [-1, 1].forEach((s) => {
        add(g, cap(0.05, 0.35), dark(), [s * 0.68, -0.12, 0]);
        add(g, box(0.14, 0.08, 0.6, 0.04), dark(), [s * 0.68, 0.1, 0.05]);
      });
      add(g, box(1.5, 0.46, 0.07, 0.05), white(), [0, 0.5, -0.24], [-0.08, 0, 0]);
      label(g, 'СВОБОДНО', 1.4, 0.4, { fg: '#d23240', size: 0.72 }, [0, 0.5, -0.19], [-0.08, 0, 0]);
    },
  },
  klient: {
    bg: rose,
    person: true,
    build: (g) => {
      person(group(g, [-0.12, 0.05, -0.1]), { ...OLGA, top: '#8a63d2', mouth: 'smile' });
      const b = group(g, [0.68, -0.78, 0.6], [0, -0.3, 0]);
      add(b, box(0.72, 0.8, 0.36, 0.03), '#ffb52e');
      add(b, box(0.72, 0.14, 0.37, 0.02), '#ef8a1c', [0, 0.34, 0]);
      add(b, tor(0.17, 0.028, PI), '#7a4a2b', [0, 0.4, 0.17]);
      add(b, sph(0.13), '#fbcdae', [0, 0.56, 0.17]);
      const k = group(g, [-0.72, -0.72, 0.62], [0, 0.25, 0.15]);
      add(k, box(0.62, 0.4, 0.04, 0.05), gloss('#22b573'));
      add(k, box(0.62, 0.08, 0.05, 0.01), INK, [0, 0.1, 0]);
      add(k, box(0.13, 0.1, 0.05, 0.02), gold(), [-0.17, -0.07, 0.01]);
      add(k, sph(0.14), '#fbcdae', [0.02, -0.24, 0.05]);
    },
  },
  stazhyor: P(mint, {
    ...DIMA,
    top: '#4aa3ff',
    mouth: 'smile',
    front: (g) => {
      [-1, 1].forEach((s) =>
        add(
          g,
          box(0.06, 0.62, 0.03, 0.01),
          '#ef4f5f',
          [s * 0.13, -0.68, 0.44],
          [-0.2, 0, -s * 0.36]
        )
      );
      const b = group(g, [0, -1.0, 0.6], [-0.1, 0, 0]);
      add(b, box(1.1, 0.42, 0.05, 0.05), white());
      label(b, 'СТАЖЁР', 1.0, 0.34, { fg: '#d23240', size: 0.8 }, [0, 0, 0.04]);
    },
  }),
  komanda: {
    bg: sky,
    person: true,
    build: (g) =>
      [LENA, DIMA, JASUR].forEach((who, i) => {
        const [x, y, z, r, s] = crowd[i];
        person(group(g, [x, y, z], [0, r, 0], s), { ...who, top: '#1f9d74', front: badge });
      }),
  },
  partnyor: {
    bg: sand,
    person: true,
    build: (g) => {
      person(group(g, [-0.62, -0.02, -0.2], [0, 0.35, 0], 0.68), {
        ...VIKTOR,
        top: '#3c5a86',
        front: tie('#c8323e'),
      });
      person(group(g, [0.62, -0.02, -0.2], [0, -0.35, 0], 0.68), {
        ...NILUFAR,
        top: '#8a63d2',
        mouth: 'smile',
      });
      const h = (s, c, skin) => {
        add(
          g,
          tube(
            [
              [s * 1.12, -1.25, 0.15],
              [s * 0.8, -1.1, 0.5],
              [s * 0.24, -0.86, 0.66],
            ],
            0.16
          ),
          c
        );
        add(g, box(0.4, 0.28, 0.2, 0.1), skin, [s * 0.1, -0.8, 0.68 + s * 0.05], [0, 0, s * 0.35]);
      };
      h(-1, '#3c5a86', '#f5c3a0');
      h(1, '#8a63d2', '#e3a07a');
    },
  },
  nozh: {
    bg: rose,
    spin: -0.2,
    tilt: 0.12,
    build: (g) => {
      const n = group(g, [0, 0, 0], [0, 0, -0.75]);
      add(
        n,
        poly(
          [
            [-0.2, 0],
            [0.2, 0],
            [0.22, 0.95],
            [0.08, 1.45],
            [-0.2, 1.62],
          ],
          0.03,
          0.025
        ),
        steel()
      );
      add(n, box(0.5, 0.12, 0.17, 0.05), gold(), [0, -0.03, 0]);
      add(n, box(0.34, 1.05, 0.2, 0.12), '#7a4a2b', [0, -0.6, 0]);
      [-0.35, -0.6, -0.85].forEach((y) => add(n, sph(0.045), gold(), [0, y, 0.1]));
    },
  },
  lozhka: {
    bg: mint,
    spin: -0.2,
    tilt: 0.12,
    build: (g) => {
      const n = group(g, [0, 0, 0], [0, 0, -0.75]);
      add(n, sph(0.45), steel(), [0, 0.95, 0], [0, 0, 0], [0.85, 1.2, 0.22]);
      add(
        n,
        sph(0.37),
        mat('#8e99ab', { rough: 0.2, metal: 0.6 }),
        [0, 0.97, 0.05],
        [0, 0, 0],
        [0.85, 1.2, 0.2]
      );
      add(n, cap(0.08, 1.6), steel(), [0, -0.35, 0]);
      add(n, sph(0.15), steel(), [0, -1.15, 0], [0, 0, 0], [1, 1.6, 0.5]);
    },
  },
  vilka: {
    bg: sun,
    spin: -0.2,
    tilt: 0.12,
    build: (g) => {
      const n = group(g, [0, 0, 0], [0, 0, -0.75]);
      add(n, box(0.72, 0.42, 0.12, 0.1), steel(), [0, 0.62, 0]);
      [-0.29, -0.1, 0.1, 0.29].forEach((x) => add(n, cap(0.055, 0.6), steel(), [x, 1.05, 0]));
      add(n, cap(0.08, 1.4), steel(), [0, -0.3, 0]);
      add(n, sph(0.15), steel(), [0, -1.05, 0], [0, 0, 0], [1, 1.6, 0.5]);
    },
  },
  tryapka: {
    bg: sky,
    spin: -0.2,
    tilt: 0.75,
    build: (g) => {
      const c = document.createElement('canvas');
      c.width = c.height = 512;
      const x = c.getContext('2d');
      x.fillStyle = '#ffd35c';
      x.fillRect(0, 0, 512, 512);
      x.fillStyle = 'rgba(240,110,50,.55)';
      for (let i = 0; i < 4; i++) {
        x.fillRect(i * 128 + 36, 0, 56, 512);
        x.fillRect(0, i * 128 + 36, 512, 56);
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      const q = new THREE.PlaneGeometry(2, 1.9, 70, 70);
      const p = q.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const a = p.getX(i);
        const b = p.getY(i);
        p.setZ(i, 0.12 + Math.sin(a * 5 + b * 2) * 0.09 + Math.cos(b * 5 - a * 2) * 0.07);
        p.setX(i, a + Math.sin(b * 4) * 0.07);
        p.setY(i, b + Math.sin(a * 4) * 0.07);
      }
      q.computeVertexNormals();
      const m = mat('#fff', { rough: 0.9, clear: 0 });
      m.map = t;
      add(g, q, m, [0, 0, 0], [-PI / 2, 0, 0.3]);
      drop(g, [-1.1, 0.12, 0.75], 0.9);
      drop(g, [-1.25, 0.12, 0.3], 0.65);
    },
  },
  vedro: {
    bg: mint,
    spin: -0.3,
    tilt: 0.34,
    build: (g) => {
      add(g, cyl(0.95, 0.68, 1.5, 0.05), gloss('#3f8cff'), [0, -0.2, 0]);
      add(g, tor(0.95, 0.08), gloss('#2465bd'), [0, 0.55, 0], [PI / 2, 0, 0]);
      add(g, cyl(0.88, 0.88, 0.03, 0.01), mat('#8fdcff', { rough: 0.08, clear: 1 }), [0, 0.57, 0]);
      add(g, tor(0.97, 0.045, PI), steel(), [0, 0.5, 0], [0.45, 0, 0], [1, 1.05, 1]);
      add(g, cap(0.08, 0.36), white(), [0, 1.42, 0.44], [0, 0, PI / 2]);
      [
        [-0.4, 0.3, 0.2],
        [-0.12, 0.45, 0.15],
        [-0.55, 0, 0.13],
        [0.3, 0.4, 0.12],
      ].forEach(([x, z, r]) => add(g, sph(r), mat('#fff', { rough: 0.2, clear: 1 }), [x, 0.6, z]));
    },
  },
  instrument: {
    bg: sand,
    spin: -0.35,
    tilt: 0.25,
    build: (g) => {
      const c = gloss('#ef4f5f');
      add(g, box(2.2, 0.85, 0.95, 0.08), c, [0, -0.5, 0]);
      add(g, box(2.24, 0.14, 1.0, 0.05), '#b8303f', [0, -0.12, 0]);
      add(g, box(0.4, 0.26, 0.08, 0.04), gold(), [0, -0.3, 0.5]);
      wrench(g, [-0.62, 0.42, 0], [0, 0, 0.18], 0.85);
      add(g, cyl(0.07, 0.07, 1.0, 0.02), wood, [0.12, 0.35, 0.05], [0, 0, -0.06]);
      add(g, box(0.72, 0.26, 0.26, 0.05), steel(), [0.15, 0.88, 0.05], [0, 0, -0.06]);
      add(g, cyl(0.13, 0.15, 0.55, 0.05), gloss('#ffc52e'), [0.75, 0.62, 0], [0, 0, -0.2]);
      add(g, cap(0.045, 0.6), steel(), [0.66, 0.18, 0], [0, 0, -0.2]);
    },
  },
  kompyuter: {
    bg: lilac,
    spin: -0.3,
    tilt: 0.2,
    build: (g) => {
      add(g, box(2.3, 1.45, 0.12, 0.08), dark(), [0, 0.45, 0]);
      add(g, box(2.1, 1.22, 0.05, 0.03), mat('#4aa3ff', { glow: 0.25 }), [0, 0.48, 0.06]);
      add(g, box(1.1, 0.75, 0.03, 0.04), white(), [-0.25, 0.5, 0.1]);
      add(g, box(1.1, 0.15, 0.04, 0.03), '#ffb52e', [-0.25, 0.8, 0.11]);
      lines(
        g,
        [
          [-0.68, 0.58, 0.8],
          [-0.68, 0.4, 0.55],
          [-0.68, 0.25, 0.7],
        ],
        0.12
      );
      add(g, box(0.22, 0.4, 0.1, 0.03), steel(), [0, -0.45, -0.05]);
      add(g, box(0.9, 0.08, 0.5, 0.04), steel(), [0, -0.68, 0]);
      add(g, box(1.75, 0.09, 0.6, 0.05), white(), [-0.15, -0.68, 0.75]);
      for (let r = 0; r < 3; r++)
        for (let i = 0; i < 9; i++)
          add(g, box(0.14, 0.05, 0.13, 0.02), '#8c97ad', [
            -0.87 + i * 0.18,
            -0.62,
            0.58 + r * 0.17,
          ]);
      add(g, sph(0.2), white(), [1.02, -0.66, 0.78], [0, 0, 0], [0.8, 0.5, 1.15]);
    },
  },
  forma: {
    bg: sun,
    spin: -0.2,
    tilt: 0.08,
    build: (g) => {
      const c = mat('#2f7de0', { rough: 0.6 });
      const l = '#ffd23f';
      add(
        g,
        poly(
          [
            [-0.62, -1.15],
            [0.62, -1.15],
            [0.6, 0.35],
            [1.0, -0.2],
            [1.28, 0.02],
            [0.72, 0.85],
            [0.28, 1.0],
            [0, 0.78],
            [-0.28, 1.0],
            [-0.72, 0.85],
            [-1.28, 0.02],
            [-1.0, -0.2],
            [-0.6, 0.35],
          ],
          0.2,
          0.08
        ),
        c
      );
      [-0.35, -0.75].forEach((y) => add(g, box(1.42, 0.14, 0.4, 0.03), l, [0, y, 0]));
      add(g, box(0.04, 1.75, 0.04, 0.01), '#1c4f96', [0, -0.2, 0.19]);
      add(g, box(0.42, 0.4, 0.05, 0.04), '#2465bd', [0.34, 0.25, 0.19]);
      add(g, box(0.3, 0.14, 0.05, 0.03), white(), [-0.34, 0.35, 0.19]);
      add(g, tor(0.13, 0.03, PI * 1.4), steel(), [0, 1.35, 0], [0, 0, -0.5]);
      add(g, cap(0.03, 0.18), steel(), [0, 1.14, 0]);
      add(
        g,
        tube(
          [
            [-0.55, 0.88, 0],
            [0, 1.08, 0],
            [0.55, 0.88, 0],
          ],
          0.05
        ),
        wood
      );
    },
  },
  prochitat: {
    bg: sand,
    spin: -0.4,
    tilt: 0.2,
    build: (g) => {
      const b = group(g, [0, 0, 0], [0, 0, 0.06]);
      add(b, box(1.4, 1.9, 0.36, 0.03), '#fffaf0', [0.05, 0, 0]);
      [-1, 1].forEach((s) =>
        add(b, box(1.55, 2.05, 0.08, 0.04), gloss('#8a63d2'), [0, 0, s * 0.21])
      );
      add(b, box(0.1, 2.05, 0.5, 0.04), '#6a45b4', [-0.76, 0, 0]);
      add(b, box(0.9, 0.12, 0.03, 0.02), gold(), [0.02, 0.6, 0.26]);
      add(b, box(0.6, 0.09, 0.03, 0.02), '#fff', [0.02, 0.38, 0.26]);
      label(b, 'КОНЕЦ', 0.95, 0.3, { size: 0.85 }, [0.02, -0.05, 0.26]);
      done(g, [0.75, -0.75, 0.42], 1.05);
    },
  },
  prigotovit: {
    bg: mint,
    spin: -0.2,
    tilt: 0.22,
    build: (g) => {
      const n = group(g, [0, 0, 0], [0, 0, 0], 0.95);
      pot(n);
      [-0.45, 0, 0.45].forEach((x, i) => steam(n, x, 0.95 + (i % 2) * 0.12));
      add(g, cyl(1.15, 1.2, 0.14, 0.05), dark(), [0, -0.76, 0]);
      done(g, [0.78, -0.35, 0.8], 0.9);
    },
  },
  proverit: {
    bg: sky,
    spin: -0.22,
    tilt: 0.12,
    build: (g) => {
      add(g, box(1.7, 2.2, 0.1, 0.06), white(), [-0.15, 0, 0]);
      [0.72, 0.28, -0.16, -0.6].forEach((y, i) => {
        add(g, box(0.26, 0.26, 0.05, 0.05), i < 2 ? gloss('#22b573') : '#dfe6f0', [-0.72, y, 0.07]);
        if (i < 2) tick(g, '#fff', [-0.73, y - 0.01, 0.12], 0.2);
        lines(g, [[-0.45, y, [0.85, 0.65, 0.9, 0.7][i]]]);
      });
      const m = group(g, [0.42, -0.32, 0.42], [0, 0, 0.6]);
      add(m, tor(0.52, 0.09), gloss('#ff8a3c'));
      add(m, cyl(0.5, 0.5, 0.05, 0.02), glassy(0.45), [0, 0, 0], [PI / 2, 0, 0]);
      add(m, cap(0.1, 0.62), dark(), [0, -0.98, 0]);
    },
  },
  zakonchit: {
    bg: sun,
    spin: -0.18,
    tilt: 0.16,
    build: (g) => {
      add(g, box(2.7, 0.12, 1.1, 0.05), '#5b6478', [0, -1.05, 0.1]);
      for (let i = 0; i < 9; i++)
        for (let j = 0; j < 2; j++)
          add(g, box(0.3, 0.04, 0.2, 0.005), (i + j) % 2 ? '#fff' : '#23262f', [
            -1.2 + i * 0.3,
            -0.98,
            0.2 + j * 0.2,
          ]);
      [-1, 1].forEach((s) => {
        add(g, cyl(0.08, 0.08, 2.2, 0.03), gloss('#ef4f5f'), [s * 1.18, 0.05, 0]);
        add(g, sph(0.13), gold(), [s * 1.18, 1.2, 0]);
      });
      add(g, box(2.36, 0.62, 0.1, 0.03), white(), [0, 0.8, 0]);
      label(g, 'ФИНИШ', 1.9, 0.52, { fg: '#d23240', size: 0.85 }, [0, 0.8, 0.07]);
      add(g, box(2.3, 0.07, 0.03, 0.01), '#ef4f5f', [0, -0.15, 0.05]);
    },
  },
  pochinit: {
    bg: mint,
    spin: -0.15,
    tilt: 0.1,
    build: (g) => {
      faucet(g);
      wrench(g, [0.55, -0.72, 0.42], [0, 0, 1.05], 0.8);
      done(g, [0.85, 0.85, 0.2], 0.95);
    },
  },
  oplatit: {
    bg: sky,
    spin: -0.35,
    tilt: 0.3,
    build: (g) => {
      const t = group(g, [-0.25, -0.1, 0], [-0.3, 0, 0]);
      add(t, box(1.25, 1.95, 0.36, 0.14), dark());
      add(t, box(1.0, 0.62, 0.05, 0.04), mat('#b9f5cf', { glow: 0.3 }), [0, 0.52, 0.18]);
      tick(t, '#17824f', [0, 0.5, 0.22], 0.42);
      for (let i = 0; i < 9; i++)
        add(t, box(0.25, 0.18, 0.08, 0.05), i === 8 ? '#22b573' : '#eef2f8', [
          -0.32 + (i % 3) * 0.32,
          -0.02 - Math.floor(i / 3) * 0.27,
          0.2,
        ]);
      add(t, box(0.7, 0.5, 0.03, 0.01), white(), [0, 1.15, 0.02]);
      const c = group(g, [0.72, -0.05, 0.62], [-0.25, -0.35, 0.35]);
      add(c, box(1.15, 0.74, 0.05, 0.07), gloss('#ff8a3c'));
      add(c, box(0.22, 0.17, 0.03, 0.03), gold(), [-0.32, 0.08, 0.03]);
      add(c, box(0.8, 0.07, 0.03, 0.02), '#fff', [-0.05, -0.2, 0.03]);
    },
  },
  opasno: {
    bg: rose,
    spin: -0.15,
    tilt: 0.08,
    build: (g) => {
      const tri = (r) =>
        [0, 1, 2].map((i) => {
          const a = PI / 2 + (i * PI * 2) / 3;
          return [Math.cos(a) * r, Math.sin(a) * r];
        });
      add(g, poly(tri(1.22), 0.12, 0.12), dark());
      add(g, poly(tri(1.0), 0.14, 0.08), gloss('#ffc52e'), [0, 0, 0.06]);
      add(
        g,
        poly(
          [
            [0.12, 0.6],
            [-0.26, -0.02],
            [-0.02, -0.02],
            [-0.12, -0.44],
            [0.28, 0.16],
            [0.04, 0.16],
          ],
          0.06,
          0.03
        ),
        dark(),
        [0, -0.02, 0.24]
      );
    },
  },
  kaska: {
    bg: sky,
    spin: -0.5,
    tilt: 0.24,
    build: (g) => {
      helmet(g);
    },
  },
  perchatki: {
    bg: sand,
    spin: 0,
    tilt: 0.1,
    build: (g) =>
      [-1, 1].forEach((s) => {
        const n = glove(g, mat('#ff8a3c', { rough: 0.7 }), [s * 0.62, 0, 0], [0, 0, -s * 0.12], -s);
        add(n, box(0.78, 0.4, 0.34, 0.1), '#2f7de0', [0, -0.48, 0]);
        add(n, box(0.8, 0.08, 0.36, 0.03), '#fff', [0, -0.4, 0]);
      }),
  },
  'ne-trogat': {
    bg: rose,
    spin: -0.12,
    tilt: 0.06,
    build: (g) => {
      add(g, cyl(1.12, 1.12, 0.12, 0.05), white(), [0, 0, -0.06], [PI / 2, 0, 0]);
      glove(g, '#2b2f45', [-0.04, -0.3, 0.06], [0, 0, 0], 1).scale.multiplyScalar(0.92);
      add(g, tor(1.05, 0.15), gloss('#e8323f'), [0, 0, 0.08]);
      add(g, box(0.22, 2.1, 0.14, 0.05), gloss('#e8323f'), [0, 0, 0.32], [0, 0, 0.78]);
    },
  },
  ogon: {
    bg: ['#4b3f78', '#231b45'],
    spin: 0,
    tilt: 0.14,
    build: (g) => {
      const flame = (w, h, c, z, glow) =>
        add(
          g,
          turn([
            [0.001, 0],
            [w * 0.7, 0.08 * h],
            [w, 0.32 * h],
            [w * 0.7, 0.6 * h],
            [w * 0.28, 0.84 * h],
            [0.001, h],
          ]),
          mat(c, { glow, rough: 0.5 }),
          [0, -0.75, z]
        );
      flame(0.78, 2.1, '#ff5a1f', 0, 0.5);
      flame(0.55, 1.45, '#ff9d1f', 0.32, 0.6);
      flame(0.33, 0.9, '#ffe14d', 0.62, 0.7);
      [-1, 1].forEach((s) =>
        add(
          g,
          turn([
            [0.001, 0],
            [0.3, 0.12],
            [0.34, 0.4],
            [0.12, 0.85],
            [0.001, 1.1],
          ]),
          mat('#ff6a1f', { glow: 0.5 }),
          [s * 0.68, -0.75, 0.05],
          [0, 0, -s * 0.14]
        )
      );
      [
        [0.45, 0.2],
        [-0.45, 0.1],
      ].forEach(([r, z]) =>
        add(g, cyl(0.17, 0.17, 2.1, 0.04), '#8a5530', [0, -0.85, z], [0, r, PI / 2])
      );
    },
  },
  pravila: {
    bg: lilac,
    spin: -0.22,
    tilt: 0.08,
    build: (g) => {
      add(g, box(2.1, 2.4, 0.14, 0.08), wood);
      add(g, box(1.85, 2.15, 0.06, 0.03), white(), [0, 0, 0.07]);
      add(g, box(1.85, 0.44, 0.08, 0.03), gloss('#ef4f5f'), [0, 0.85, 0.08]);
      label(g, 'ПРАВИЛА', 1.6, 0.36, { size: 0.85 }, [0, 0.85, 0.13]);
      ['1', '2', '3', '4'].forEach((n, i) => {
        const y = 0.38 - i * 0.4;
        add(g, cyl(0.14, 0.14, 0.05, 0.02), gloss('#3f8cff'), [-0.66, y, 0.12], [PI / 2, 0, 0]);
        label(g, n, 0.24, 0.24, { size: 0.85 }, [-0.66, y, 0.16]);
        lines(g, [[-0.4, y, [1.1, 0.8, 1.0, 0.7][i]]], 0.12);
      });
    },
  },
  'o-sebe': {
    bg: sun,
    person: true,
    build: (g) => {
      person(group(g, [-0.32, -0.28, 0], [0, 0.15, 0], 0.82), { ...NILUFAR, mouth: 'open' });
      arm(g, [0.3, -1.25, 0.25], [-0.2, -0.98, 0.6], '#ef5d87', '#f2b88f');
      const b = group(g, [0.62, 0.68, 0.2]);
      add(b, sph(0.56), white(), [0, 0, 0], [0, 0, 0], [1, 0.95, 0.25]);
      add(
        b,
        poly(
          [
            [-0.4, -0.22],
            [-0.12, -0.42],
            [-0.52, -0.62],
          ],
          0.08,
          0.04
        ),
        white()
      );
      person(group(b, [0, 0.14, 0.2], [0, -0.1, 0], [0.31, 0.31, 0.2]), {
        ...NILUFAR,
        mouth: 'smile',
      });
    },
  },
  vnimatelnyy: P(mint, {
    ...JASUR,
    front: (g) => {
      const m = group(g, [0.24, 0.14, 0.86], [0, 0, 0.5]);
      add(m, tor(0.33, 0.055), gloss('#ff8a3c'));
      add(m, cyl(0.31, 0.31, 0.03, 0.01), glassy(0.3), [0, 0, 0], [PI / 2, 0, 0]);
      add(
        m,
        sph(0.15),
        mat('#241c26', { rough: 0.1, clear: 1 }),
        [0, 0, -0.04],
        [0, 0, 0],
        [0.9, 1.15, 0.3]
      );
      add(m, sph(0.045), mat('#fff', { glow: 0.8 }), [-0.03, 0.07, 0.03]);
      add(m, cap(0.065, 0.5), dark(), [0, -0.66, 0]);
      arm(g, [0.82, -1.1, 0.2], [0.6, -0.46, 0.86], '#1f9d74', '#f2b88f');
      badge(group(g, [-0.76, 0, 0]));
    },
  }),
  sobesedovanie: {
    bg: sky,
    person: true,
    build: (g) => {
      person(group(g, [-0.62, 0.16, -0.25], [0, 0.55, 0], 0.72), {
        ...VIKTOR,
        front: tie('#c8323e'),
      });
      person(group(g, [0.62, 0.12, -0.1], [0, -0.55, 0], 0.72), {
        ...MADINA,
        collar: '#fff',
        mouth: 'smile',
      });
      add(g, box(2.7, 0.14, 0.8, 0.05), wood, [0, -0.72, 0.42], [0.12, 0, 0]);
      add(g, box(2.5, 0.8, 0.1, 0.03), '#a9652f', [0, -1.15, 0.55]);
      const p = group(g, [-0.12, -0.61, 0.5], [-1.0, 0, 0.12]);
      add(p, box(0.46, 0.6, 0.03, 0.02), white());
      add(p, box(0.16, 0.18, 0.03, 0.02), '#4aa3ff', [-0.1, 0.15, 0.015]);
      [0.02, -0.08, -0.18].forEach((y) =>
        add(p, box(0.34, 0.035, 0.03, 0.01), line, [0, y - 0.02, 0.012])
      );
      add(g, cyl(0.1, 0.08, 0.2, 0.03), gloss('#ef4f5f'), [0.6, -0.55, 0.6]);
    },
  },
  uspekh: {
    bg: sky,
    spin: -0.2,
    tilt: 0.12,
    build: (g) => {
      const peak = (x, z, h, w, c) => {
        add(g, new THREE.ConeGeometry(w, h, 6), mat(c, { rough: 0.7, clear: 0 }), [
          x,
          h / 2 - 1.1,
          z,
        ]);
        add(g, new THREE.ConeGeometry(w * 0.36, h * 0.34, 6), mat('#fff', { rough: 0.6 }), [
          x,
          h * 0.84 - 1.1 + 0.02,
          z,
        ]);
      };
      peak(0, 0, 2.0, 1.15, '#6a7fb5');
      peak(-0.85, -0.3, 1.2, 0.75, '#8d9fcd');
      peak(0.9, -0.2, 1.05, 0.7, '#8d9fcd');
      add(g, cyl(0.035, 0.035, 0.85, 0.01), dark(), [0, 1.25, 0]);
      add(
        g,
        poly(
          [
            [0, 0],
            [0.75, -0.22],
            [0, -0.44],
          ],
          0.04,
          0.02
        ),
        gloss('#ef4f5f'),
        [0.04, 1.65, 0]
      );
      star(g, -0.75, 1.1, 0, 0.2);
      star(g, 0.85, 0.75, 0, 0.15);
      star(g, -0.35, 1.55, 0, 0.12);
    },
  },
  master: P(sand, {
    hair: '#4a3328',
    style: 'bald',
    top: '#e9e2d6',
    skin: '#eeb083',
    mustache: true,
    extra: visor('#2f7de0', '#1c4f96'),
    front: (g) => {
      add(g, box(0.95, 0.75, 0.12, 0.08), '#2f7de0', [0, -1.12, 0.5], [-0.12, 0, 0]);
      [-1, 1].forEach((s) =>
        add(
          g,
          tube(
            [
              [s * 0.42, -0.5, -0.05],
              [s * 0.42, -0.62, 0.28],
              [s * 0.4, -0.85, 0.5],
            ],
            0.07
          ),
          '#2f7de0'
        )
      );
      arm(g, [0.82, -1.1, 0.2], [0.82, -0.5, 0.62], '#e9e2d6', '#eeb083');
      wrench(g, [0.84, -0.2, 0.72], [0, 0, -0.12], 0.62);
    },
  }),
  slesar: P(sky, {
    hair: '#6b3a24',
    style: 'bald',
    top: '#ffc52e',
    skin: '#f5c3a0',
    extra: visor('#ef4f5f', '#b8303f'),
    front: (g) => {
      const m = mat('#aeb9ca', { rough: 0.25, metal: 0.5, clear: 0.6 });
      add(
        g,
        tube(
          [
            [-0.72, -0.35, 0.72],
            [-0.7, -0.85, 0.72],
            [-0.3, -1.12, 0.74],
            [0.12, -0.92, 0.72],
            [0.5, -0.82, 0.7],
          ],
          0.12
        ),
        m
      );
      [
        [-0.72, -0.42, 0],
        [0.45, -0.83, PI / 2 - 0.15],
      ].forEach(([x, y, r]) =>
        add(g, cyl(0.18, 0.18, 0.16, 0.04), gold(), [x, y, 0.71], [0, 0, r])
      );
      arm(g, [-0.86, -1.15, 0.2], [-0.72, -0.76, 0.84], '#ffc52e', '#f5c3a0');
      wrench(g, [0.86, -0.3, 0.7], [0, 0, -0.15], 0.6);
      arm(g, [0.84, -1.15, 0.2], [0.82, -0.56, 0.68], '#ffc52e', '#f5c3a0');
      drop(g, [0.68, -0.98, 0.74], 0.7);
    },
  }),
  'kran-techyot': {
    bg: sun,
    spin: -0.15,
    tilt: 0.14,
    build: (g) => {
      faucet(g);
      drop(g, [0.6, -0.46, 0], 1.1);
      drop(g, [0.6, -0.88, 0], 1.25);
      add(
        g,
        cyl(0.62, 0.62, 0.05, 0.02),
        mat('#5fb9ff', { rough: 0.08, clear: 1 }),
        [0.55, -1.2, 0],
        [0, 0, 0],
        [1.2, 1, 0.8]
      );
      [
        [0.15, -1.02],
        [1.05, -1.0],
      ].forEach(([x, y]) => drop(g, [x, y, 0.15], 0.5));
    },
  },
  garantiya: {
    bg: mint,
    spin: -0.2,
    tilt: 0.08,
    build: (g) => {
      const shield = (k) =>
        [
          [0, 1.2],
          [0.5, 1.0],
          [1.0, 0.92],
          [1.0, 0.1],
          [0.82, -0.5],
          [0.45, -0.95],
          [0, -1.25],
          [-0.45, -0.95],
          [-0.82, -0.5],
          [-1.0, 0.1],
          [-1.0, 0.92],
          [-0.5, 1.0],
        ].map(([x, y]) => [x * k, y * k]);
      add(g, poly(shield(1), 0.2, 0.08), gold());
      add(g, poly(shield(0.84), 0.2, 0.05), gloss('#22b573'), [0, 0, 0.08]);
      tick(g, '#fff', [-0.02, 0.22, 0.26], 0.85);
      add(g, box(1.9, 0.4, 0.12, 0.05), white(), [0, -0.5, 0.3]);
      label(g, 'ГАРАНТИЯ', 1.75, 0.34, { fg: '#17824f', size: 0.8 }, [0, -0.5, 0.37]);
    },
  },
  punktualnyy: P(lilac, {
    ...LENA,
    mouth: 'smile',
    front: (g) => {
      const c = group(g, [0.58, -0.62, 0.72], [0, -0.2, 0], 0.42);
      add(c, cyl(1, 1, 0.3, 0.1), gloss('#ef4f5f'), [0, 0, 0], [PI / 2, 0, 0]);
      add(c, cyl(0.82, 0.82, 0.1, 0.04), '#fffaf0', [0, 0, 0.14], [PI / 2, 0, 0]);
      for (let i = 0; i < 12; i++) {
        const a = (i * PI) / 6;
        add(c, sph(i % 3 ? 0.04 : 0.07), INK, [Math.sin(a) * 0.66, Math.cos(a) * 0.66, 0.2]);
      }
      add(c, cap(0.06, 0.45), INK, [0, 0.26, 0.24]);
      add(c, cap(0.06, 0.28), INK, [-0.18, 0, 0.24], [0, 0, PI / 2]);
      arm(g, [0.76, -1.15, 0.25], [0.6, -1.05, 0.86], '#2f7de0', '#fbd0b0');
      done(g, [-0.6, -0.68, 0.66], 0.62);
    },
  }),
};
