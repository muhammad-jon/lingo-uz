import {
  THREE,
  add,
  group,
  sph,
  box,
  cap,
  tor,
  tube,
  lathe,
  turn,
  cyl,
  ext,
  poly,
  label,
  mat,
  gold,
  steel,
  INK,
} from './kit.js';
import { person, glasses, badge, cat } from './people.js';
const PI = Math.PI;
export const cloud = (g, x, y, s) => {
  const w = mat('#fff', { rough: 0.7, clear: 0 });
  [
    [0, 0, 0.26],
    [-0.26, -0.05, 0.18],
    [0.27, -0.04, 0.2],
    [0.1, 0.13, 0.2],
  ].forEach(([a, b, r]) => add(g, sph(r * s), w, [x + a * s, y + b * s, 0.45]));
};
export const book = (g, c = '#e8413c') => {
  const b = group(g, [0.12, -1.0, 0.72], [-0.12, -0.2, 0.08]);
  add(b, box(0.7, 0.62, 0.16, 0.03), '#fffaf0', [0.02, 0, 0]);
  add(b, box(0.74, 0.68, 0.05, 0.03), c, [0, 0, 0.09]);
  add(b, box(0.42, 0.08, 0.02, 0.02), '#fff', [0, 0.12, 0.12]);
  add(b, sph(0.11), '#f2b88f', [-0.38, -0.12, 0.06]);
};
export const mint = ['#eefaf3', '#a5dcc0'],
  sky = ['#eef8ff', '#a4d3f4'],
  sun = ['#fff8e6', '#ffd892'],
  rose = ['#fff0f3', '#ffbdc9'],
  lilac = ['#f6f1ff', '#cdbcf5'],
  sand = ['#fff6ec', '#f6cfa8'];
export const P = (bg, o) => ({ bg, person: true, build: (g) => person(g, o) });
export const cup = (g, m) =>
  add(
    g,
    turn([
      [0.001, 0],
      [0.34, 0],
      [0.42, 0.06],
      [0.62, 0.3],
      [0.75, 0.66],
      [0.8, 1.0],
      [0.775, 1.05],
      [0.735, 1.0],
      [0.68, 0.7],
      [0.5, 0.3],
      [0.001, 0.2],
    ]),
    m,
    [0, -0.6, 0]
  );
export const glassM = (o = 0.34) => mat('#dff3ff', { opacity: o, rough: 0.06, clear: 1 });
export const tree = (g, x, z, s = 1, c = '#3dba6f') => {
  add(g, cyl(0.08 * s, 0.11 * s, 0.6 * s, 0.02), '#9a6338', [x, 0.3 * s, z]);
  [
    [0, 0.85, 0.42],
    [-0.24, 0.66, 0.3],
    [0.24, 0.68, 0.3],
    [0.02, 1.14, 0.3],
  ].forEach(([a, b, r]) => add(g, sph(r * s), mat(c, { rough: 0.6 }), [x + a * s, b * s, z]));
};
export const house = (g, x, z, w, h, d, c, n = 3) => {
  add(g, box(w, h, d, 0.05), mat(c, { rough: 0.5 }), [x, h / 2, z]);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < 2; j++)
      add(
        g,
        box(w * 0.24, (h / n) * 0.45, 0.03, 0.02),
        mat((i + j) % 3 ? '#fff3c4' : '#9fd4f5', { rough: 0.15 }),
        [x + (j - 0.5) * w * 0.44, h * (0.14 + ((i + 0.35) / n) * 0.92), z + d / 2]
      );
};
export const hill = (g, c) =>
  add(g, sph(1.3), mat(c, { rough: 0.7, clear: 0 }), [0, -1.62, 0], [0, 0, 0], [1.25, 0.75, 0.6]);
export const rays = (g, y, r, from, to, n) => {
  for (let i = 0; i <= n; i++) {
    const a = from + ((to - from) * i) / n;
    add(
      g,
      cap(0.055, 0.2),
      mat('#ffb21c', { glow: 0.25 }),
      [Math.cos(a) * r, y + Math.sin(a) * r, -0.1],
      [0, 0, a - PI / 2]
    );
  }
};
export const star = (g, x, y, z, r, c = '#ffd54a') =>
  add(
    g,
    poly(
      Array.from({ length: 10 }, (_, i) => {
        const a = (i * PI) / 5 + PI / 2,
          q = i % 2 ? r * 0.45 : r;
        return [Math.cos(a) * q, Math.sin(a) * q];
      }),
      r * 0.2,
      r * 0.12
    ),
    mat(c, { glow: 0.3 }),
    [x, y, z]
  );
export const crescent = (r, d = 0.1, b = 0.04) =>
  ext(
    (s) => {
      s.absarc(0, 0, r, PI * 0.28, PI * 1.72, false);
      s.absarc(r * 0.42, 0, r * 0.785, PI * 1.64, PI * 0.36, true);
      s.closePath();
    },
    d,
    b
  );
/** Tayoqdagi hilpirayotgan bayroq */
export const flag = (g, draw) => {
  const c = document.createElement('canvas');
  c.width = 1200;
  c.height = 800;
  draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const q = new THREE.PlaneGeometry(1.8, 1.2, 60, 20),
    p = q.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + 0.9) * 3.6) * 0.1);
  q.computeVertexNormals();
  const m = mat('#fff', { rough: 0.45 });
  m.map = t;
  add(g, q, m, [0.95, 0.55, 0]);
  add(g, cyl(0.055, 0.055, 2.5, 0.03), mat('#f1f3f7', { rough: 0.25, clear: 1 }), [0, 0, 0]);
  add(g, sph(0.1), gold(), [0, 1.3, 0]);
  add(g, cyl(0.3, 0.36, 0.14, 0.05), mat('#e3e7ee'), [0, -1.24, 0]);
};
export const two = (bg, a, b) => ({
  bg,
  person: true,
  build: (g) => {
    person(group(g, [-0.5, -0.34, -0.25], [0, 0.18, 0.03], 0.72), a);
    person(group(g, [0.5, -0.4, 0.1], [0, -0.18, -0.03], 0.72), b);
  },
});
export const JASUR = {
  hair: '#2c201d',
  style: 'short',
  top: '#1f9d74',
  collar: '#ffffff',
  front: badge,
};
export const DIMA = {
  hair: '#c98a3f',
  brow: '#a66f2a',
  skin: '#f9c9a6',
  style: 'swept',
  top: '#f0603a',
  mouth: 'open',
  front: (g) =>
    [-1, 1].forEach((s) =>
      add(
        g,
        tube(
          [
            [s * 0.42, -0.5, -0.1],
            [s * 0.45, -0.62, 0.25],
            [s * 0.46, -0.95, 0.5],
            [s * 0.45, -1.5, 0.6],
          ],
          0.075
        ),
        '#7b4a2b'
      )
    ),
};
export const NILUFAR = {
  gender: 'f',
  hair: '#2a1c1c',
  style: 'long',
  top: '#ef5d87',
  skin: '#f2b88f',
};
export const MADINA = {
  gender: 'f',
  hair: '#3a241c',
  style: 'braids',
  top: '#f5b52b',
  skin: '#eeb083',
  mouth: 'open',
};
export const LENA = {
  gender: 'f',
  hair: '#f0c56a',
  brow: '#c2943c',
  style: 'pony',
  top: '#2f7de0',
  collar: '#fff',
  skin: '#fbd0b0',
  front: badge,
};
export const OLGA = {
  gender: 'f',
  hair: '#c4522a',
  brow: '#97401f',
  style: 'bob',
  top: '#18a5a7',
  skin: '#fbcdae',
};
export const tie = (c) => (g) => {
  add(g, box(0.12, 0.1, 0.07, 0.03), c, [0, -0.64, 0.36]);
  add(
    g,
    poly(
      [
        [-0.05, 0],
        [0.05, 0],
        [0.1, -0.55],
        [0, -0.68],
        [-0.1, -0.55],
      ],
      0.03,
      0.02
    ),
    c,
    [0, -0.68, 0.42],
    [-0.24, 0, 0]
  );
};
export const visor =
  (c, brim = c) =>
  (h) => {
    add(
      h,
      sph(0.74, 0, PI * 2, 0, PI * 0.5),
      mat(c, { rough: 0.5 }),
      [0, 0.16, -0.04],
      [-0.14, 0, 0],
      [1, 0.86, 1]
    );
    add(
      h,
      cyl(0.46, 0.46, 0.05, 0.02),
      mat(brim, { rough: 0.4 }),
      [0, 0.26, 0.6],
      [0.14, 0, 0],
      [1.05, 1, 0.75]
    );
  };
export const coat = (inner) => (g) => {
  add(
    g,
    poly(
      [
        [-0.2, 0.05],
        [0.2, 0.05],
        [0, -0.62],
      ],
      0.03,
      0.02
    ),
    inner,
    [0, -0.6, 0.42],
    [-0.24, 0, 0]
  );
  [-1, 1].forEach((s) =>
    add(
      g,
      poly(
        [
          [0.02, -0.6],
          [0.2, 0.08],
          [0.36, 0.02],
          [0.3, -0.24],
        ],
        0.03,
        0.03
      ),
      '#fff',
      [0, -0.6, 0.45],
      [-0.24, 0, 0],
      [s, 1, 1]
    )
  );
};
export const VIKTOR = {
  hair: '#9a9aa3',
  style: 'bald',
  skin: '#f5c3a0',
  top: '#f7f9fc',
  collar: '#ffffff',
  mustache: true,
  front: tie('#c8323e'),
};
export const ANNA = {
  hair: '#d8d3dc',
  brow: '#a79fae',
  style: 'bun',
  top: '#7a5fc4',
  gender: 'f',
  skin: '#f6c6a5',
  extra: glasses('#4d3b91'),
  front: (g) =>
    [-3, -2, -1, 0, 1, 2, 3].forEach((i) =>
      add(g, sph(0.05), mat('#fff', { rough: 0.15, clear: 1 }), [
        i * 0.095,
        -0.7 + i * i * 0.014,
        0.47 - i * i * 0.012,
      ])
    ),
};

export const S = {
  dima: P(sun, DIMA),
  nilufar: P(rose, NILUFAR),
  madina: P(sky, MADINA),
  lena: P(sun, LENA),
  olga: P(rose, OLGA),
  viktor: P(sky, VIKTOR),
  rustam: P(sand, {
    hair: '#4a4046',
    style: 'bald',
    skin: '#e3a578',
    top: '#3c5a86',
    collar: '#fff',
    mustache: true,
    beard: false,
    extra: (h) => {
      const b = mat('#23252f', { rough: 0.6 });
      add(h, cyl(0.5, 0.6, 0.36, 0.08), b, [0, 0.52, -0.04], [-0.1, 0, 0]);
      [-0.6, 0, 0.6].forEach((a) => {
        [0, 1, 2].forEach((i) =>
          add(
            h,
            cap(0.018, 0.07),
            '#fff',
            [Math.sin(a) * 0.585 + (i - 1) * 0.055, 0.53, Math.cos(a) * 0.585],
            [0, a, (i - 1) * -0.5]
          )
        );
      });
      add(h, tor(0.6, 0.018), '#fff', [0, 0.37, -0.02], [PI / 2 - 0.1, 0, 0]);
    },
  }),
  svetlana: P(mint, {
    gender: 'f',
    hair: '#6b3a24',
    style: 'bun',
    top: '#d9485f',
    skin: '#fbcdae',
    mouth: 'open',
  }),
  mama: P(rose, {
    gender: 'f',
    hair: '#33211d',
    style: 'pulled',
    top: '#e8708f',
    skin: '#f0b48a',
    extra: (h) => {
      const c = mat('#ff8a3c', { rough: 0.55 });
      add(
        h,
        sph(0.71, 0, PI * 2, 0, PI * 0.56),
        c,
        [0, 0.07, -0.05],
        [-0.5, 0, 0],
        [1.02, 1.02, 1]
      );
      add(h, sph(0.2), c, [0, -0.2, -0.66]);
      [
        [0, 0.76, 0.12],
        [-0.32, 0.66, 0.16],
        [0.32, 0.66, 0.16],
        [-0.56, 0.42, 0.16],
        [0.56, 0.42, 0.16],
      ].forEach(([x, y, z]) => add(h, sph(0.05), '#fff3d6', [x, y, z]));
    },
    front: (g) => {
      const r = mat('#e8283f', { rough: 0.25, clear: 0.8 });
      [-1, 1].forEach((s) =>
        add(g, sph(0.12), r, [s * 0.085, -0.78, 0.5], [0, 0, s * 0.5], [0.95, 1.1, 0.5])
      );
      add(g, sph(0.12), r, [0, -0.86, 0.5], [0, 0, 0], [0.85, 1.15, 0.5]);
    },
  }),
  gost: {
    bg: sun,
    person: true,
    build: (g) => {
      person(group(g, [-0.22, 0, -0.1]), {
        ...OLGA,
        top: '#6a8fe8',
        mouth: 'open',
        extra: (h) => {
          const m = mat('#f3dca4', { rough: 0.7 });
          add(h, cyl(0.92, 0.95, 0.07, 0.03), m, [0, 0.36, -0.04], [-0.14, 0, 0]);
          add(h, cyl(0.5, 0.6, 0.4, 0.12), m, [0, 0.55, -0.07], [-0.14, 0, 0]);
          add(h, cyl(0.605, 0.615, 0.12, 0.02), '#e0524a', [0, 0.43, -0.05], [-0.14, 0, 0]);
        },
      });
      const b = group(g, [0.72, -0.86, 0.62], [0, -0.35, 0]);
      const m = mat('#e8574a', { rough: 0.3, clear: 0.8 });
      add(b, box(0.62, 0.86, 0.32, 0.1), m);
      [-0.16, 0, 0.16].forEach((x) => add(b, box(0.05, 0.78, 0.35, 0.02), '#c9413a', [x, 0, 0]));
      add(
        b,
        tube(
          [
            [-0.14, 0.4, 0],
            [-0.14, 0.68, 0],
            [0.14, 0.68, 0],
            [0.14, 0.4, 0],
          ],
          0.03
        ),
        steel()
      );
    },
  },
  drug: two(mint, JASUR, DIMA),
  podruga: two(rose, NILUFAR, MADINA),
  student: P(sky, {
    hair: '#3b2a22',
    style: 'swept',
    top: '#4b7bec',
    front: (g) => {
      [-1, 1].forEach((s) =>
        add(
          g,
          tube(
            [
              [s * 0.42, -0.5, -0.1],
              [s * 0.45, -0.62, 0.25],
              [s * 0.46, -0.95, 0.5],
              [s * 0.45, -1.5, 0.6],
            ],
            0.075
          ),
          '#f0a020'
        )
      );
      book(g);
    },
  }),
  studentka: P(lilac, {
    gender: 'f',
    hair: '#5a3422',
    style: 'pony',
    top: '#a55eea',
    skin: '#f7c6a4',
    extra: glasses('#33272f'),
    front: (g) => book(g, '#20bf8b'),
  }),
  administrator: P(sun, {
    ...LENA,
    hair: '#6b3f2a',
    brow: '#5a3422',
    style: 'bun',
    top: '#2b3a67',
    front: (g) => {
      badge(g);
      const b = group(g, [-0.42, -1.0, 0.72]);
      add(
        b,
        turn([
          [0.001, 0.26],
          [0.15, 0.23],
          [0.24, 0.12],
          [0.27, 0],
        ]),
        gold()
      );
      add(b, sph(0.05), gold(), [0, 0.29, 0]);
      add(b, cyl(0.31, 0.33, 0.08, 0.03), INK, [0, -0.04, 0]);
    },
  }),
  vrach: P(mint, {
    // Kursda: «Ви́ктор — врач»
    ...VIKTOR,
    collar: undefined,
    front: (g) => {
      coat('#7cc7f2')(g);
      add(
        g,
        tube(
          [
            [-0.3, -0.48, 0.1],
            [-0.34, -0.7, 0.42],
            [-0.2, -0.95, 0.56],
            [0, -1.04, 0.6],
            [0.2, -0.95, 0.56],
            [0.34, -0.7, 0.42],
            [0.3, -0.48, 0.1],
          ],
          0.035
        ),
        '#37404f'
      );
      add(g, cyl(0.11, 0.11, 0.06, 0.02), steel(), [0, -1.12, 0.63], [PI / 2, 0, 0]);
    },
  }),
  uchitel: {
    bg: sand,
    person: true,
    build: (g) => {
      add(g, box(2.5, 1.6, 0.08, 0.05), '#b97842', [0, 0.32, -0.95]);
      add(
        g,
        box(2.32, 1.42, 0.1, 0.02),
        mat('#1f6b52', { rough: 0.85, clear: 0 }),
        [0, 0.32, -0.93]
      );
      label(g, 'АБ', 0.5, 0.36, { size: 0.8 }, [-0.88, 0.72, -0.86]);
      label(g, 'ВГ', 0.5, 0.36, { size: 0.8 }, [0.88, 0.72, -0.86]);
      // Kursda: «А́нна Серге́евна — учи́тель»
      person(group(g, [0, -0.14, 0]), ANNA);
    },
  },
  voditel: P(sky, {
    hair: '#3a2a22',
    style: 'bald',
    top: '#36507a',
    collar: '#fff',
    mustache: false,
    extra: visor('#2b3a55', '#1b2438'),
    front: (g) => {
      add(g, tor(0.44, 0.065), '#2c2a33', [0, -1.02, 0.68], [-0.35, 0, 0]);
      add(g, sph(0.13), steel(), [0, -1.02, 0.68], [0, 0, 0], [1, 1, 0.5]);
      [0, 2.09, 4.19].forEach((a) =>
        add(
          g,
          cap(0.035, 0.3),
          '#2c2a33',
          [Math.sin(a) * -0.24, -1.02 - Math.cos(a) * 0.23, 0.68 - Math.cos(a) * -0.08],
          [-0.35, 0, -a]
        )
      );
      [-1, 1].forEach((s) => add(g, sph(0.12), '#f2b88f', [s * 0.42, -0.93, 0.7]));
    },
  }),
  prodavets: P(rose, {
    gender: 'f',
    hair: '#8a4a28',
    style: 'long',
    top: '#ffffff',
    skin: '#f9c9a6',
    mouth: 'open',
    extra: visor('#e8413c'),
    front: (g) => {
      add(g, box(0.86, 0.9, 0.06, 0.05), '#e8413c', [0, -1.22, 0.5], [-0.1, 0, 0]);
      [-1, 1].forEach((s) =>
        add(
          g,
          tube(
            [
              [s * 0.36, -0.8, 0.5],
              [s * 0.32, -0.62, 0.36],
              [s * 0.26, -0.48, 0.08],
            ],
            0.045
          ),
          '#e8413c'
        )
      );
      const a = mat('#ffc21f', { rough: 0.3 });
      add(
        g,
        tube(
          [
            [-0.18, -0.86, 0.6],
            [-0.08, -1.02, 0.66],
            [0.08, -1.02, 0.66],
            [0.18, -0.86, 0.6],
          ],
          0.06
        ),
        a
      );
    },
  }),
  stroitel: P(sun, {
    hair: '#4a3024',
    style: 'bald',
    top: '#ff8a1f',
    mouth: 'open',
    beard: false,
    extra: (h) => {
      const y = mat('#ffc81f', { rough: 0.2, clear: 1 });
      add(
        h,
        sph(0.68, 0, PI * 2, 0, PI * 0.5),
        y,
        [0, 0.16, -0.02],
        [-0.08, 0, 0],
        [1, 0.92, 1.02]
      );
      add(h, cyl(0.76, 0.78, 0.07, 0.03), y, [0, 0.18, 0.05], [-0.06, 0, 0], [1, 1, 1.08]);
      [-0.2, 0, 0.2].forEach((x) =>
        add(
          h,
          tube(
            [
              [x, 0.28, 0.64],
              [x, 0.62, 0.46],
              [x, 0.8, 0.05],
              [x, 0.64, -0.4],
            ],
            0.045
          ),
          y
        )
      );
    },
    front: (g) => {
      [-1, 1].forEach((s) =>
        add(
          g,
          tube(
            [
              [s * 0.36, -0.5, 0.05],
              [s * 0.4, -0.72, 0.42],
              [s * 0.42, -1.0, 0.54],
              [s * 0.42, -1.5, 0.6],
            ],
            0.06
          ),
          mat('#eef37a', { glow: 0.15 })
        )
      );
    },
  }),
  ofitsiant: P(lilac, {
    hair: '#241a1a',
    style: 'swept',
    top: '#ffffff',
    collar: '#fff',
    front: (g) => {
      {
        add(
          g,
          turn([
            [0.001, 0.62],
            [0.2, 0.61],
            [0.36, 0.56],
            [0.56, 0.46],
            [0.74, 0.3],
            [0.83, 0.08],
            [0.86, -0.2],
            [0.86, -0.8],
          ]),
          '#2b2a3a',
          [0, -1.035, -0.04],
          [0, 0, 0],
          [0.86, 0.99, 0.72]
        );
        add(
          g,
          poly(
            [
              [-0.24, 0.06],
              [0.24, 0.06],
              [0, -0.52],
            ],
            0.05,
            0.02
          ),
          '#fff',
          [0, -0.6, 0.44],
          [-0.24, 0, 0]
        );
        [0, 1].forEach((q) => add(g, sph(0.035), gold(), [0, -1.16 - q * 0.14, 0.62]));
      }
      [-1, 1].forEach((s) =>
        add(g, cyl(0.03, 0.1, 0.16, 0.02), '#d8323e', [s * 0.09, -0.62, 0.42], [0, 0, (s * PI) / 2])
      );
      add(g, sph(0.05), '#b8202c', [0, -0.62, 0.45]);
      const t = group(g, [0.72, -0.62, 0.5]);
      add(t, cyl(0.46, 0.4, 0.06, 0.025), steel());
      add(t, sph(0.12), '#f2b88f', [0, -0.13, 0]);
      cup(group(t, [0, 0.22, 0], [0, 0, 0], 0.3), '#ff7a59');
    },
  }),
  kot: { bg: sky, tilt: 0.12, build: (g) => cat(g, { full: true }) },
  metro: {
    bg: lilac,
    spin: -0.5,
    tilt: 0.16,
    build: (g) => {
      const b = mat('#2f6fd8', { rough: 0.25, clear: 0.9 }),
        w = mat('#eef2f8', { rough: 0.25, clear: 0.9 }),
        gl = mat('#23314d', { rough: 0.06, clear: 1 });
      const z = -0.6;
      add(g, box(1.2, 1.3, 2.5, 0.28), w, [0, 0, z]);
      add(g, box(1.215, 0.42, 2.515, 0.14), b, [0, -0.28, z]);
      add(g, box(0.94, 0.5, 0.1, 0.14), gl, [0, 0.2, 0.62]);
      [-1.35, -0.75, -0.15].forEach((q) => add(g, box(1.23, 0.4, 0.4, 0.08), gl, [0, 0.2, q]));
      [-1, 1].forEach((s) =>
        add(
          g,
          sph(0.1),
          mat('#fff6c8', { glow: 0.5 }),
          [s * 0.38, -0.3, 0.645],
          [0, 0, 0],
          [1, 1, 0.5]
        )
      );
      add(g, box(0.3, 0.3, 0.06, 0.06), '#e8323c', [0, -0.28, 0.65]);
      label(g, 'М', 0.26, 0.26, { size: 0.95 }, [0, -0.28, 0.685]);
      [-0.36, 0.36].forEach((x) => add(g, box(0.08, 0.08, 2.9, 0.03), steel(), [x, -0.78, z]));
      for (let i = 0; i < 7; i++)
        add(g, box(1.2, 0.07, 0.14, 0.02), '#9a6a45', [0, -0.85, 0.7 - i * 0.43]);
    },
  },
  kassa: {
    bg: mint,
    spin: -0.38,
    tilt: 0.34,
    build: (g) => {
      const c = mat('#ff7a4d', { rough: 0.3, clear: 0.7 });
      add(g, box(1.7, 0.42, 1.2, 0.1), c, [0, -0.5, 0]);
      add(g, box(1.46, 0.24, 0.05, 0.03), '#e85f33', [0, -0.5, 0.61]);
      add(g, box(0.4, 0.06, 0.06, 0.03), steel(), [0, -0.48, 0.66]);
      const t = group(g, [0, -0.12, 0.12], [0.42, 0, 0]);
      add(t, box(1.5, 0.3, 0.95, 0.09), c);
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 3; j++)
          add(t, box(0.18, 0.1, 0.17, 0.04), i === 3 ? '#39c27d' : '#fff', [
            -0.46 + i * 0.25,
            0.18,
            -0.26 + j * 0.25,
          ]);
      const d = group(g, [0.18, 0.5, -0.38], [-0.12, 0, 0]);
      add(d, box(1.0, 0.44, 0.16, 0.07), '#3a4256');
      label(d, '250 ₽', 0.84, 0.3, { bg: '#c9f7d9', fg: '#14613c', size: 0.8 }, [0, 0, 0.09]);
      add(g, cyl(0.06, 0.06, 0.4, 0.02), '#3a4256', [0.18, 0.18, -0.4]);
      add(g, box(0.42, 0.7, 0.03, 0.01), '#fff', [-0.58, 0.42, -0.3], [-0.18, 0, 0]);
      [0.18, 0.06, -0.06].forEach((y) =>
        add(
          g,
          box(0.28, 0.03, 0.02, 0.01),
          '#b9c0cc',
          [-0.58, 0.44 + y, -0.27 - y * 0.18],
          [-0.18, 0, 0]
        )
      );
    },
  },
  restoran: {
    bg: rose,
    tilt: 0.62,
    fit: 2.25,
    build: (g) => {
      const w = mat('#fff', { rough: 0.2, clear: 1 });
      add(
        g,
        turn([
          [0.001, 0],
          [0.5, 0],
          [0.75, 0.04],
          [0.98, 0.13],
          [0.99, 0.17],
          [0.94, 0.17],
          [0.7, 0.09],
          [0.45, 0.07],
          [0.001, 0.07],
        ]),
        w,
        [0, -0.2, 0]
      );
      add(
        g,
        turn([
          [0.001, 0.66],
          [0.3, 0.61],
          [0.55, 0.42],
          [0.66, 0.16],
          [0.68, 0],
        ]),
        mat('#d9dee8', { rough: 0.16, metal: 0.5, clear: 1 }),
        [0, -0.1, 0]
      );
      add(g, sph(0.09), gold(), [0, 0.62, 0]);
      const f = group(g, [-1.3, -0.16, 0.05]);
      add(f, cap(0.05, 0.85), steel(), [0, 0, 0.32], [PI / 2, 0, 0]);
      add(f, box(0.3, 0.06, 0.2, 0.03), steel(), [0, 0, -0.2]);
      [-0.11, 0, 0.11].forEach((x) =>
        add(f, cap(0.027, 0.32), steel(), [x, 0, -0.42], [PI / 2, 0, 0])
      );
      const k = group(g, [1.3, -0.16, 0.05]);
      add(k, cap(0.055, 0.5), steel(), [0, 0, 0.45], [PI / 2, 0, 0]);
      add(
        k,
        ext(
          (s) => {
            s.moveTo(-0.08, 0);
            s.lineTo(0.09, 0);
            s.quadraticCurveTo(0.12, 0.6, -0.08, 0.8);
            s.closePath();
          },
          0.02,
          0.02
        ),
        steel(),
        [0, 0, 0.18],
        [-PI / 2, 0, 0]
      );
    },
  },
  teatr: {
    bg: sun,
    tilt: 0.08,
    build: (g) => {
      const r = mat('#d92b3f', { rough: 0.45 }),
        d = mat('#b51d31', { rough: 0.5 });
      add(g, box(2.5, 0.26, 1.0, 0.06), '#b5713c', [0, -0.98, 0.1]);
      add(g, box(2.3, 1.8, 0.06, 0.02), mat('#4a1f3d', { rough: 0.9, clear: 0 }), [0, 0, -0.4]);
      [-1, 1].forEach((s) => {
        [0, 1, 2, 3].forEach((i) =>
          add(
            g,
            cap(0.12, 1.55),
            i % 2 ? d : r,
            [s * (1.1 - i * 0.15), 0, -0.05 - i * 0.03],
            [0, 0, s * i * -0.03]
          )
        );
      });
      [-2, -1, 0, 1, 2].forEach((i) =>
        add(g, sph(0.3), i % 2 ? d : r, [i * 0.48, 0.86, 0], [0, 0, 0], [1, 0.75, 0.5])
      );
      add(g, box(2.55, 0.16, 0.4, 0.06), gold(), [0, 1.06, 0]);
      const mask = (x, y, c, sad, z) => {
        const m = group(g, [x, y, 0.35], [0, 0, z]);
        add(
          m,
          ext(
            (q) => {
              q.moveTo(-0.32, 0.3);
              q.quadraticCurveTo(0, 0.4, 0.32, 0.3);
              q.bezierCurveTo(0.36, -0.2, 0.16, -0.42, 0, -0.44);
              q.bezierCurveTo(-0.16, -0.42, -0.36, -0.2, -0.32, 0.3);
            },
            0.08,
            0.06
          ),
          c
        );
        [-1, 1].forEach((s) =>
          add(
            m,
            cap(0.035, 0.09),
            INK,
            [s * 0.14, 0.09, 0.1],
            [0, 0, PI / 2 + s * (sad ? -0.35 : 0.35)]
          )
        );
        add(
          m,
          tube(
            [
              [-0.14, sad ? -0.24 : -0.12, 0.11],
              [0, sad ? -0.14 : -0.22, 0.12],
              [0.14, sad ? -0.24 : -0.12, 0.11],
            ],
            0.035
          ),
          INK
        );
      };
      mask(-0.28, 0.02, '#fff6dc', false, 0.16);
      mask(0.34, -0.22, '#8fc8f5', true, -0.18);
    },
  },
  sok: {
    bg: sand,
    tilt: 0.16,
    build: (g) => {
      add(g, cyl(0.5, 0.4, 1.15, 0.06), mat('#ff9a1f', { rough: 0.12, clear: 1 }), [0, -0.12, 0]);
      add(
        g,
        turn([
          [0.001, 0],
          [0.4, 0],
          [0.45, 0.05],
          [0.52, 0.8],
          [0.58, 1.5],
          [0.6, 1.52],
          [0.6, 1.5],
          [0.55, 0.8],
        ]),
        glassM(0.32),
        [0, -0.76, 0]
      );
      add(g, cap(0.05, 1.35), '#e8413c', [0.16, 0.5, 0], [0, 0, -0.24]);
      const o = group(g, [-0.5, 0.72, 0.12], [0, 0.35, 0.1]);
      add(o, cyl(0.34, 0.34, 0.1, 0.04), '#ff8a12', [0, 0, 0], [PI / 2, 0, 0]);
      add(o, cyl(0.29, 0.29, 0.12, 0.02), '#ffd08a', [0, 0, 0], [PI / 2, 0, 0]);
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4;
        add(
          o,
          sph(0.09),
          '#ffa733',
          [Math.cos(a) * 0.16, Math.sin(a) * 0.16, 0.055],
          [0, 0, a],
          [1.15, 0.6, 0.2]
        );
      }
      add(g, sph(0.36), mat('#ff9420', { rough: 0.45 }), [0.78, -0.42, 0.25]);
      add(g, sph(0.13), '#3dba6f', [0.84, -0.05, 0.25], [0, 0, 0.5], [1.4, 0.35, 0.8]);
    },
  },
  park: {
    bg: sky,
    tilt: 0.3,
    build: (g) => {
      add(g, cyl(1.5, 1.5, 0.16, 0.07), mat('#8ed66f', { rough: 0.8, clear: 0 }), [0, -0.08, 0]);
      tree(g, -0.85, -0.3, 1.15);
      tree(g, 0.85, -0.45, 1.35, '#2fa862');
      tree(g, 0.02, -0.95, 1.0, '#58c77f');
      const w = mat('#c98246', { rough: 0.5 }),
        b = group(g, [0, 0, 0.45]);
      [0, 1, 2].forEach((i) => add(b, box(1.0, 0.055, 0.11, 0.02), w, [0, 0.3, i * 0.13 - 0.05]));
      [0, 1].forEach((i) =>
        add(b, box(1.0, 0.12, 0.05, 0.02), w, [0, 0.45 + i * 0.16, -0.14 - i * 0.03])
      );
      [-0.4, 0.4].forEach((x) => {
        add(b, box(0.06, 0.32, 0.38, 0.02), '#4a5568', [x, 0.14, 0.06]);
        add(b, box(0.05, 0.45, 0.05, 0.02), '#4a5568', [x, 0.45, -0.19]);
      });
      [
        [-0.9, 0.7],
        [0.95, 0.6],
        [0.75, 0.9],
      ].forEach(([x, z], i) => {
        add(g, sph(0.08), ['#ff6b81', '#ffd32a', '#ff6b81'][i], [x, 0.1, z]);
      });
    },
  },
  apteka: {
    bg: mint,
    spin: -0.3,
    tilt: 0.24,
    build: (g) => {
      const gr = mat('#1fb56f', { rough: 0.3, clear: 0.8 });
      add(g, cyl(0.52, 0.52, 1.1, 0.1), mat('#fff', { rough: 0.25, clear: 0.9 }), [-0.35, -0.1, 0]);
      add(g, cyl(0.44, 0.44, 0.34, 0.07), gr, [-0.35, 0.58, 0]);
      add(g, box(0.17, 0.52, 0.1, 0.03), gr, [-0.2, -0.12, 0.5], [0, 0.3, 0]);
      add(g, box(0.52, 0.17, 0.1, 0.03), gr, [-0.2, -0.12, 0.5], [0, 0.3, 0]);
      const p = (x, y, z, r, a, b) => {
        const c = group(g, [x, y, z], r);
        add(c, cap(0.16, 0.36), mat(b, { rough: 0.15, clear: 1 }));
        add(c, cyl(0.168, 0.168, 0.2, 0.01), mat(a, { rough: 0.15, clear: 1 }), [0, 0.09, 0]);
        add(c, sph(0.168, 0, PI * 2, 0, PI / 2), mat(a, { rough: 0.15, clear: 1 }), [0, 0.18, 0]);
      };
      p(0.62, -0.48, 0.45, [0, 0.4, 1.4], '#ff5d5d', '#fff');
      p(0.7, -0.15, 0.02, [0.3, 0, 0.35], '#ffb52e', '#fff');
      [
        [0.3, 0.75],
        [0.9, 0.85],
      ].forEach(([x, z]) => add(g, cyl(0.17, 0.17, 0.1, 0.04), '#8fc8f5', [x, -0.6, z]));
    },
  },
  hostel: {
    bg: lilac,
    spin: 0.5,
    tilt: 0.24,
    build: (g) => {
      const w = mat('#d08c4e', { rough: 0.45 });
      [
        [-1.05, 0.5],
        [1.05, 0.5],
        [-1.05, -0.5],
        [1.05, -0.5],
      ].forEach(([x, z]) => add(g, box(0.13, 2.0, 0.13, 0.04), w, [x, 0, z]));
      [
        [-0.55, '#2fae7c'],
        [0.35, '#ff8a4d'],
      ].forEach(([y, c]) => {
        add(g, box(2.1, 0.13, 1.05, 0.04), w, [0, y, 0]);
        add(g, box(1.95, 0.18, 0.95, 0.08), '#fff', [0, y + 0.14, 0]);
        add(g, box(1.3, 0.16, 1.0, 0.07), c, [0.32, y + 0.2, 0]);
        add(g, box(0.42, 0.16, 0.7, 0.08), '#fdfdff', [-0.7, y + 0.28, 0], [0, 0, 0.12]);
      });
      add(g, box(2.1, 0.09, 0.07, 0.03), w, [0, 0.82, -0.5]);
      [0.5, 0.86].forEach((x) => add(g, box(0.07, 1.7, 0.07, 0.02), w, [x, -0.1, 0.6]));
      [-0.7, -0.35, 0, 0.35].forEach((y) => add(g, box(0.4, 0.06, 0.08, 0.02), w, [0.68, y, 0.6]));
    },
  },
  voda: {
    bg: sky,
    tilt: 0.16,
    build: (g) => {
      add(
        g,
        turn([
          [0.001, 0],
          [0.38, 0],
          [0.44, 0.06],
          [0.44, 0.5],
          [0.4, 0.62],
          [0.44, 0.74],
          [0.44, 1.15],
          [0.36, 1.35],
          [0.17, 1.5],
          [0.16, 1.62],
        ]),
        mat('#6cc4f7', { rough: 0.06, clear: 1, opacity: 0.78 }),
        [-0.42, -0.85, 0]
      );
      add(g, cyl(0.2, 0.2, 0.2, 0.05), '#1f6fd6', [-0.42, 0.83, 0]);
      add(g, cyl(0.455, 0.455, 0.42, 0.02), '#fff', [-0.42, 0.1, 0]);
      add(g, sph(0.12), '#3fa7f0', [-0.42, 0.06, 0.45], [0, 0, 0], [1, 1.05, 0.25]);
      add(g, cyl(0.02, 0.1, 0.18, 0.01), '#3fa7f0', [-0.42, 0.2, 0.455], [0, 0, 0], [1, 1, 0.25]);
      add(
        g,
        cyl(0.33, 0.28, 0.6, 0.04),
        mat('#5fbcf5', { rough: 0.06, clear: 1, opacity: 0.85 }),
        [0.52, -0.5, 0.28]
      );
      add(
        g,
        turn([
          [0.001, 0],
          [0.28, 0],
          [0.33, 0.04],
          [0.37, 0.5],
          [0.4, 0.95],
          [0.41, 0.96],
          [0.41, 0.95],
        ]),
        glassM(0.34),
        [0.52, -0.84, 0.28]
      );
    },
  },
  rabota: {
    bg: sand,
    spin: -0.35,
    tilt: 0.2,
    build: (g) => {
      const b = mat('#a8642f', { rough: 0.4, clear: 0.6 });
      add(g, box(1.9, 1.2, 0.5, 0.16), b);
      add(g, box(1.94, 0.5, 0.54, 0.16), '#8b4d20', [0, 0.36, 0]);
      [-0.55, 0.55].forEach((x) => {
        add(g, box(0.16, 0.5, 0.57, 0.03), '#7a4018', [x, 0.1, 0]);
        add(g, box(0.2, 0.17, 0.06, 0.03), gold(), [x, -0.04, 0.29]);
      });
      add(
        g,
        tube(
          [
            [-0.32, 0.58, 0],
            [-0.3, 0.88, 0],
            [0, 0.95, 0],
            [0.3, 0.88, 0],
            [0.32, 0.58, 0],
          ],
          0.065
        ),
        '#7a4018'
      );
      add(g, box(0.3, 0.2, 0.06, 0.04), gold(), [0, 0.12, 0.28]);
    },
  },
  magazin: {
    bg: sun,
    spin: -0.36,
    tilt: 0.18,
    build: (g) => {
      add(g, box(2.0, 1.5, 1.1, 0.08), mat('#fff1df', { rough: 0.6 }), [0, 0, 0]);
      add(g, box(2.1, 0.1, 1.3, 0.03), '#cfc6bf', [0, -0.78, 0.04]);
      add(
        g,
        box(0.95, 0.72, 0.05, 0.04),
        mat('#8fd3f7', { rough: 0.08, clear: 1 }),
        [-0.42, -0.2, 0.55]
      );
      add(g, box(0.5, 1.0, 0.06, 0.04), '#1f9d74', [0.6, -0.26, 0.55]);
      add(g, box(0.34, 0.5, 0.05, 0.03), mat('#bfe8fb', { rough: 0.08 }), [0.6, -0.08, 0.58]);
      add(g, sph(0.04), gold(), [0.42, -0.36, 0.61]);
      for (let i = 0; i < 8; i++) {
        const m = mat(i % 2 ? '#fff' : '#ef4b4b', { rough: 0.4 });
        add(g, box(0.268, 0.05, 0.55, 0.02), m, [-0.94 + i * 0.268, 0.38, 0.76], [0.55, 0, 0]);
        add(g, cyl(0.134, 0.134, 0.05, 0.02), m, [-0.94 + i * 0.268, 0.24, 0.99], [PI / 2, 0, 0]);
      }
      add(g, box(1.5, 0.36, 0.12, 0.06), '#1f9d74', [0, 0.84, 0.45]);
      label(g, 'МАГАЗИН', 1.4, 0.3, { size: 0.75 }, [0, 0.84, 0.52]);
      [
        [-0.65, '#ff9420'],
        [-0.42, '#e8413c'],
        [-0.19, '#7ed957'],
      ].forEach(([x, c]) => add(g, sph(0.11), c, [x, -0.46, 0.6]));
    },
  },
  kofe: {
    bg: sand,
    tilt: 0.2,
    build: (g) => {
      add(g, cyl(0.56, 0.42, 1.35, 0.05), mat('#fffaf3', { rough: 0.45 }), [-0.1, -0.05, 0]);
      add(
        g,
        cyl(0.56, 0.485, 0.55, 0.03),
        mat('#a8683a', { rough: 0.7, clear: 0 }),
        [-0.1, -0.06, 0],
        [0, 0, 0],
        [1.02, 1, 1.02]
      );
      add(g, cyl(0.6, 0.62, 0.12, 0.04), '#4a2b1d', [-0.1, 0.66, 0]);
      add(g, cyl(0.48, 0.54, 0.16, 0.05), '#4a2b1d', [-0.1, 0.78, 0]);
      [
        [0.72, -0.6, 0.35, 0.3],
        [0.95, -0.6, -0.02, 1.2],
        [0.42, -0.62, 0.72, -0.5],
      ].forEach(([x, y, z, a]) => {
        const b = group(g, [x, y, z], [0.5, a, 0.1]);
        add(
          b,
          sph(0.18),
          mat('#5c3420', { rough: 0.25, clear: 0.8 }),
          [0, 0, 0],
          [0, 0, 0],
          [0.8, 0.65, 1.15]
        );
        add(
          b,
          tube(
            [
              [0.02, 0.112, -0.17],
              [-0.03, 0.12, 0],
              [0.02, 0.112, 0.17],
            ],
            0.018
          ),
          '#2e180e'
        );
      });
      label(g, 'КОФЕ', 0.6, 0.24, { size: 0.85 }, [-0.1, -0.06, 0.55]);
    },
  },
  telefon: {
    bg: lilac,
    spin: -0.35,
    tilt: 0.1,
    build: (g) => {
      const t = group(g, [0, 0, 0], [-0.08, 0, -0.1]);
      add(t, box(1.12, 2.1, 0.18, 0.18), mat('#2b2f45', { rough: 0.2, clear: 1 }));
      add(t, box(1.0, 1.96, 0.03, 0.12), mat('#5b8cff', { rough: 0.15, clear: 1 }), [0, 0, 0.09]);
      add(t, box(0.28, 0.07, 0.02, 0.03), INK, [0, 0.87, 0.11]);
      add(t, box(0.7, 0.28, 0.05, 0.1), '#fff', [-0.08, 0.44, 0.12]);
      add(t, box(0.7, 0.28, 0.05, 0.1), '#8ff0b5', [0.08, 0.07, 0.12]);
      [0, 1, 2].forEach((i) => add(t, sph(0.035), '#7c879c', [-0.2 + i * 0.12, 0.44, 0.15]));
      add(t, cyl(0.17, 0.17, 0.06, 0.02), '#2ecc71', [0, -0.62, 0.12], [PI / 2, 0, 0]);
      add(
        t,
        tube(
          [
            [-0.075, 0.05, 0],
            [-0.06, -0.04, 0],
            [0.04, -0.07, 0],
            [0.075, -0.03, 0],
          ],
          0.026
        ),
        '#fff',
        [0, -0.62, 0.17]
      );
    },
  },
  tsentr: {
    bg: mint,
    tilt: 0.42,
    build: (g) => {
      add(g, box(2.4, 0.14, 1.8, 0.07), '#e9efe2', [0, 0, 0]);
      add(g, box(2.42, 0.15, 0.22, 0.01), '#fff', [0, 0.004, 0.28]);
      add(g, box(0.22, 0.152, 1.82, 0.01), '#fff', [0.35, 0.004, 0]);
      [
        [-0.75, -0.4, 0.5, '#8fc8f5'],
        [-0.2, -0.45, 0.36, '#ffc978'],
        [0.85, -0.4, 0.42, '#cdbcf5'],
        [-0.6, 0.68, 0.2, '#8ed66f'],
        [0.85, 0.68, 0.22, '#ffbdc9'],
      ].forEach(([x, z, h, c]) => add(g, box(0.42, h, 0.4, 0.05), c, [x, h / 2 + 0.05, z]));
      const p = group(g, [0.35, 0.12, 0.28]);
      add(
        p,
        turn([
          [0.001, 0],
          [0.06, 0.12],
          [0.2, 0.4],
          [0.38, 0.72],
          [0.42, 0.95],
          [0.34, 1.2],
          [0.18, 1.33],
          [0.001, 1.37],
        ]),
        mat('#ef3d4c', { rough: 0.18, clear: 1 })
      );
      add(p, sph(0.2), '#fff', [0, 0.95, 0.3], [0, 0, 0], [1, 1, 0.75]);
    },
  },
  utro: {
    bg: ['#fff3d6', '#ffb79a'],
    person: true,
    build: (g) => {
      add(g, sph(0.62), mat('#ffc93a', { glow: 0.3, rough: 0.35 }), [0, -0.42, -0.2]);
      rays(g, -0.42, 0.92, 0.2, PI - 0.2, 6);
      hill(g, '#7fd08a');
      add(
        g,
        sph(0.7),
        mat('#5fbf78', { rough: 0.7 }),
        [0.95, -1.28, 0.3],
        [0, 0, 0],
        [1.2, 0.8, 0.6]
      );
      cloud(g, -0.75, 0.55, 0.62);
    },
  },
  den: {
    bg: ['#d9f1ff', '#6fbdf5'],
    person: true,
    build: (g) => {
      add(g, sph(0.52), mat('#ffcf33', { glow: 0.35, rough: 0.35 }), [0, 0.32, -0.1]);
      rays(g, 0.32, 0.8, 0, PI * 2 - PI / 5, 9);
      hill(g, '#7fd08a');
      cloud(g, 0.72, -0.28, 0.8);
      cloud(g, -0.85, -0.05, 0.55);
    },
  },
  vecher: {
    bg: ['#6d6bc4', '#2c2b66'],
    person: true,
    build: (g) => {
      add(
        g,
        crescent(0.52, 0.14, 0.08),
        mat('#ffe08a', { glow: 0.35 }),
        [0.12, 0.35, 0],
        [0, 0, 0.35]
      );
      [
        [-0.75, 0.75, 0.13],
        [0.85, 0.85, 0.09],
        [-0.6, 0.02, 0.08],
        [0.86, 0.05, 0.12],
      ].forEach(([x, y, r]) => star(g, x, y, 0, r));
      hill(g, '#3f5fa8');
      const h = group(g, [-0.15, -0.86, 0.45]);
      add(h, box(0.5, 0.42, 0.4, 0.04), '#f2c08a', [0, 0.2, 0]);
      add(
        h,
        poly(
          [
            [-0.36, 0],
            [0.36, 0],
            [0, 0.34],
          ],
          0.42,
          0.04
        ),
        '#c9485b',
        [0, 0.42, 0]
      );
      [-0.11, 0.11].forEach((x) =>
        add(h, box(0.13, 0.15, 0.03, 0.02), mat('#ffe36b', { glow: 0.8 }), [x, 0.22, 0.2])
      );
    },
  },
  gorod: {
    bg: sky,
    tilt: 0.24,
    spin: -0.3,
    build: (g) => {
      add(g, box(2.7, 0.12, 1.7, 0.06), '#b9d98f', [0, -0.06, 0]);
      add(g, box(2.72, 0.125, 0.4, 0.01), '#7d8594', [0, -0.055, 0.5]);
      for (let i = 0; i < 6; i++)
        add(g, box(0.2, 0.13, 0.04, 0.01), '#fff', [-1.1 + i * 0.44, -0.052, 0.5]);
      house(g, -0.95, -0.25, 0.55, 1.1, 0.5, '#ff9f7a', 3);
      house(g, -0.3, -0.35, 0.6, 1.8, 0.5, '#7aa8f0', 5);
      house(g, 0.37, -0.25, 0.55, 1.35, 0.5, '#ffd27a', 4);
      house(g, 1.0, -0.35, 0.52, 0.95, 0.5, '#b79cf0', 3);
      tree(g, 0.7, 0.12, 0.38);
      tree(g, -0.62, 0.12, 0.38);
      add(g, box(0.46, 0.17, 0.22, 0.06), '#e8413c', [0.2, 0.13, 0.5]);
      add(g, box(0.26, 0.14, 0.2, 0.05), '#bfe6fb', [0.18, 0.25, 0.5]);
      [-0.13, 0.13].forEach((x) =>
        add(g, cyl(0.055, 0.055, 0.25, 0.02), INK, [0.2 + x, 0.06, 0.5], [PI / 2, 0, 0])
      );
    },
  },
  rossiya: {
    bg: sky,
    tilt: 0.1,
    build: (g) =>
      flag(g, (x) =>
        ['#ffffff', '#0039a6', '#d52b1e'].forEach((c, i) => {
          x.fillStyle = c;
          x.fillRect(0, (i * 800) / 3, 1200, 270);
        })
      ),
  },
  uzbekistan: {
    bg: mint,
    tilt: 0.1,
    build: (g) =>
      flag(g, (x) => {
        x.fillStyle = '#fff';
        x.fillRect(0, 0, 1200, 800);
        x.fillStyle = '#0099b5';
        x.fillRect(0, 0, 1200, 256);
        x.fillStyle = '#1eb53a';
        x.fillRect(0, 544, 1200, 256);
        x.fillStyle = '#ce1126';
        x.fillRect(0, 256, 1200, 16);
        x.fillRect(0, 528, 1200, 16);
        x.fillStyle = '#fff';
        x.beginPath();
        x.arc(168, 128, 88, 0, 7);
        x.fill();
        x.fillStyle = '#0099b5';
        x.beginPath();
        x.arc(198, 128, 88, 0, 7);
        x.fill();
        x.fillStyle = '#fff';
        [3, 4, 5].forEach((n, r) => {
          for (let i = 0; i < n; i++) {
            const cx = 480 - i * 56,
              cy = 60 + r * 68;
            x.beginPath();
            for (let k = 0; k < 10; k++) {
              const a = (k * PI) / 5 - PI / 2,
                q = k % 2 ? 9 : 23;
              x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q);
            }
            x.fill();
          }
        });
      }),
  },
  nomer: {
    bg: sand,
    spin: -0.3,
    tilt: 0.1,
    build: (g) => {
      add(g, box(1.4, 2.3, 0.2, 0.05), '#f6ead9', [0, 0, -0.05]);
      add(
        g,
        box(1.12, 2.08, 0.2, 0.05),
        mat('#2f8f83', { rough: 0.35, clear: 0.7 }),
        [0, -0.05, 0.04]
      );
      [
        [0.42, 0.75],
        [-0.62, 0.72],
      ].forEach(([y, h]) => {
        if (y < 0) add(g, box(0.8, h, 0.05, 0.05), '#267a70', [0, y, 0.14]);
      });
      add(g, cyl(0.33, 0.33, 0.08, 0.03), gold(), [0, 0.44, 0.17], [PI / 2, 0, 0]);
      label(g, '7', 0.5, 0.5, { fg: '#5a3510', size: 0.95 }, [0, 0.44, 0.215]);
      add(g, sph(0.085), gold(), [0.42, -0.12, 0.24]);
      add(g, box(0.12, 0.3, 0.04, 0.03), gold(), [0.42, -0.14, 0.15]);
    },
  },
  pasport: {
    bg: rose,
    spin: -0.3,
    tilt: 0.12,
    build: (g) => {
      const t = group(g, [0, 0, 0], [-0.1, 0, 0.1]);
      add(t, box(1.4, 1.95, 0.16, 0.05), '#fffaf0', [0.03, 0, -0.02]);
      add(t, box(1.48, 2.05, 0.06, 0.09), mat('#a3212e', { rough: 0.4 }), [0, 0, 0.1]);
      add(t, box(1.48, 2.05, 0.06, 0.09), mat('#a3212e', { rough: 0.4 }), [0, 0, -0.12]);
      add(t, box(0.1, 2.05, 0.28, 0.05), '#8b1a26', [-0.71, 0, -0.01]);
      label(t, 'ПАСПОРТ', 1.1, 0.26, { fg: '#ffd36b', size: 0.85 }, [0.02, 0.68, 0.135]);
      const y = gold();
      add(t, tor(0.36, 0.03), y, [0.02, 0.02, 0.14]);
      add(t, tor(0.36, 0.022), y, [0.02, 0.02, 0.14], [0, 0, 0], [0.45, 1, 1]);
      add(t, cap(0.02, 0.66), y, [0.02, 0.02, 0.14], [0, 0, PI / 2]);
      add(t, cap(0.02, 0.66), y, [0.02, 0.02, 0.14]);
      [0.5, 0.32].forEach((w, i) =>
        add(t, box(w, 0.05, 0.02, 0.02), y, [0.02, -0.6 - i * 0.13, 0.135])
      );
    },
  },
  jasur: P(mint, JASUR),
  anna: P(lilac, ANNA),
  'barsik-bayram': {
    bg: sun,
    person: true,
    build: (g) => cat(group(g, [0, -0.16, 0], [0, 0, 0], 0.88), { party: true }),
  },
  olov: {
    bg: ['#fff4d6', '#ffc38a'],
    tilt: 0.06,
    build: (g) => {
      const flame = (w, h) => (s) => {
        s.moveTo(0, 0);
        s.bezierCurveTo(-0.75 * w, 0, -0.95 * w, 0.62 * h, -0.55 * w, 1.05 * h);
        s.bezierCurveTo(-0.45 * w, 0.92 * h, -0.4 * w, 0.85 * h, -0.3 * w, 0.8 * h);
        s.bezierCurveTo(-0.32 * w, 1.3 * h, -0.05 * w, 1.65 * h, 0.2 * w, 1.85 * h);
        s.bezierCurveTo(0.2 * w, 1.4 * h, 0.85 * w, 1.15 * h, 0.8 * w, 0.6 * h);
        s.bezierCurveTo(0.78 * w, 0.2 * h, 0.45 * w, 0, 0, 0);
      };
      add(g, ext(flame(1, 1), 0.2, 0.16), mat('#ff6a1f', { rough: 0.25, clear: 0.9, glow: 0.12 }));
      add(
        g,
        ext(flame(0.56, 0.58), 0.12, 0.1),
        mat('#ffd034', { rough: 0.25, clear: 0.9, glow: 0.25 }),
        [0, 0.06, 0.24]
      );
    },
  },
  barsik: { bg: sky, person: true, build: (g) => cat(g) },
  klyuch: {
    bg: sun,
    spin: -0.25,
    tilt: 0.1,
    build: (g) => {
      const k = group(g, [0, 0, 0], [0, 0, 0.72]);
      add(k, tor(0.42, 0.17), gold(), [-0.75, 0, 0]);
      add(k, cap(0.13, 1.35), gold(), [0.45, 0, 0], [0, 0, PI / 2]);
      add(k, box(0.2, 0.36, 0.2, 0.06), gold(), [0.78, -0.24, 0]);
      add(k, box(0.2, 0.46, 0.2, 0.06), gold(), [1.08, -0.28, 0]);
    },
  },
  chay: {
    bg: mint,
    tilt: 0.36,
    build: (g) => {
      const b = mat('#2f7de0', { rough: 0.2, clear: 0.9 }),
        w = mat('#ffffff', { rough: 0.25, clear: 0.8 });
      add(
        g,
        lathe([
          [0.001, 0],
          [0.5, 0],
          [0.95, 0.1],
          [1.12, 0.2],
          [1.1, 0.25],
          [0.9, 0.17],
          [0.5, 0.08],
          [0.001, 0.08],
        ]),
        w,
        [0, -0.72, 0]
      );
      cup(g, b);
      add(g, cyl(0.7, 0.68, 0.06, 0.02), mat('#b4560f', { rough: 0.08, clear: 1 }), [0, 0.27, 0]);
      add(g, tor(0.27, 0.085, PI * 1.25), b, [0.82, -0.02, 0], [0, 0, -PI * 0.62]);
      [
        [-0.2, 0],
        [0.2, 0.1],
      ].forEach(([x, z]) =>
        add(
          g,
          tube(
            [
              [x, 0.5, z],
              [x + 0.1, 0.68, z],
              [x - 0.06, 0.88, z],
              [x + 0.06, 1.1, z],
            ],
            0.05
          ),
          mat('#fff', { opacity: 0.6, rough: 0.9, clear: 0 })
        )
      );
    },
  },
  taksi: {
    bg: sky,
    spin: -0.62,
    tilt: 0.26,
    build: (g) => {
      const y = mat('#ffc21f', { rough: 0.2, clear: 1 }),
        gl = mat('#bfe6fb', { rough: 0.08, clear: 1 });
      add(g, box(2.3, 0.52, 1.1, 0.22), y, [0, 0, 0]);
      add(g, box(1.3, 0.56, 0.96, 0.22), y, [-0.08, 0.42, 0]);
      add(g, box(1.12, 0.3, 1.0, 0.1), gl, [-0.08, 0.44, 0]);
      add(g, box(1.36, 0.3, 0.76, 0.1), gl, [-0.08, 0.44, 0]);
      add(g, box(0.09, 0.4, 1.01, 0.03), y, [-0.08, 0.42, 0]);
      for (let i = 0; i < 12; i++)
        for (let j = 0; j < 2; j++)
          add(g, box(0.085, 0.075, 0.02, 0.005), (i + j) % 2 ? '#fff' : INK, [
            -0.5 + i * 0.085,
            0.09 - j * 0.075,
            0.555,
          ]);
      add(g, box(0.56, 0.2, 0.24, 0.06), mat('#fff', { rough: 0.3 }), [-0.08, 0.8, 0]);
      label(g, 'ТАКСИ', 0.5, 0.17, { fg: INK, size: 0.8 }, [-0.08, 0.8, 0.125]);
      [-0.7, 0.7].forEach((x) =>
        [-1, 1].forEach((s) => {
          add(
            g,
            cyl(0.29, 0.29, 0.2, 0.07),
            mat('#2c2a33', { rough: 0.7 }),
            [x, -0.26, s * 0.5],
            [PI / 2, 0, 0]
          );
          add(g, cyl(0.15, 0.15, 0.04, 0.02), steel(), [x, -0.26, s * 0.61], [PI / 2, 0, 0]);
        })
      );
      [-1, 1].forEach((s) => {
        add(
          g,
          sph(0.11),
          mat('#fffbe0', { glow: 0.35, rough: 0.1 }),
          [1.13, 0.04, s * 0.36],
          [0, 0, 0],
          [0.4, 1, 1]
        );
        add(g, box(0.05, 0.12, 0.18, 0.02), '#e8413c', [-1.14, 0.04, s * 0.36]);
      });
      add(g, box(0.1, 0.1, 0.95, 0.04), steel(), [1.14, -0.17, 0]);
    },
  },
  tort: {
    bg: rose,
    tilt: 0.3,
    build: (g) => {
      const c = mat('#fff7f2', { rough: 0.35 }),
        s = mat('#f6c98a', { rough: 0.7, clear: 0 });
      add(g, cyl(1.15, 1.05, 0.09, 0.04), mat('#fff', { rough: 0.2, clear: 1 }), [0, -0.62, 0]);
      add(g, cyl(0.9, 0.9, 0.36, 0.06), s, [0, -0.4, 0]);
      add(g, cyl(0.92, 0.92, 0.14, 0.06), '#f0527c', [0, -0.18, 0]);
      add(g, cyl(0.9, 0.9, 0.3, 0.06), s, [0, 0.02, 0]);
      add(g, cyl(0.96, 0.96, 0.2, 0.09), c, [0, 0.23, 0]);
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * PI * 2;
        add(g, cap(0.1, 0.1 + ((i * 7) % 5) * 0.05), c, [
          Math.sin(a) * 0.89,
          0.13 - ((i * 7) % 5) * 0.025,
          Math.cos(a) * 0.89,
        ]);
      }
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * PI * 2 + 0.2;
        add(
          g,
          sph(0.14),
          c,
          [Math.sin(a) * 0.68, 0.36, Math.cos(a) * 0.68],
          [0, 0, 0],
          [1, 0.7, 1]
        );
        add(g, sph(0.125), mat('#e3203f', { rough: 0.12, clear: 1 }), [
          Math.sin(a) * 0.68,
          0.5,
          Math.cos(a) * 0.68,
        ]);
      }
      add(g, cyl(0.055, 0.055, 0.5, 0.02), '#46a7ef', [0, 0.57, 0]);
      add(g, sph(0.09), mat('#ffb020', { glow: 0.9 }), [0, 0.95, 0], [0, 0, 0], [0.8, 1.5, 0.8]);
    },
  },
  povar: P(sand, {
    hair: '#5a3422',
    style: 'short',
    top: '#ffffff',
    mustache: true,
    mouth: 'smile',
    extra: (h) => {
      const w = mat('#fff', { rough: 0.6, clear: 0.1 });
      add(h, cyl(0.6, 0.58, 0.3, 0.06), w, [0, 0.52, -0.02], [-0.12, 0, 0]);
      [
        [-0.33, 0],
        [0.33, 0],
        [0, 0.2],
        [0, -0.2],
        [-0.2, 0.18],
        [0.2, 0.18],
      ].forEach(([x, z]) => add(h, sph(0.34), w, [x, 0.8, z - 0.05], [0, 0, 0], [1, 0.72, 1]));
    },
    front: (g) => {
      add(g, tor(0.25, 0.075), '#e8413c', [0, -0.52, 0], [PI / 2 + 0.2, 0, 0]);
      [0, 1].forEach((i) =>
        [-1, 1].forEach((s) => add(g, sph(0.045), INK, [s * 0.14, -0.85 - i * 0.2, 0.56]))
      );
    },
  }),
};

// ---------------------------------------------------------------------- 3-hafta: oila va narsalar

export const HEART = (g, y = -0.8) => {
  const r = mat('#e8283f', { rough: 0.25, clear: 0.8 });
  [-1, 1].forEach((s) =>
    add(g, sph(0.12), r, [s * 0.085, y, 0.5], [0, 0, s * 0.5], [0.95, 1.1, 0.5])
  );
  add(g, sph(0.12), r, [0, y - 0.08, 0.5], [0, 0, 0], [0.85, 1.15, 0.5]);
};
export const FATHER = {
  hair: '#2b1f1c',
  style: 'short',
  top: '#3f6fd8',
  skin: '#eeb083',
  mustache: true,
};
export const MOTHER = {
  gender: 'f',
  hair: '#3a241c',
  style: 'long',
  top: '#e8708f',
  skin: '#f0b48a',
};
export const BOY = {
  hair: '#33231f',
  style: 'short',
  top: '#ffb52e',
  skin: '#f2b88f',
  mouth: 'open',
};
export const GIRL = {
  gender: 'f',
  hair: '#3a241c',
  style: 'braids',
  top: '#9b6bf0',
  skin: '#f2b88f',
  mouth: 'open',
};
/** Kattasi orqada, kichigi oldinda */
export const duo = (bg, big, small) => ({
  bg,
  person: true,
  build: (g) => {
    person(group(g, [-0.36, 0.08, -0.2], [0, 0.1, 0], 0.86), big);
    person(group(g, [0.52, -0.5, 0.35], [0, -0.16, 0], 0.62), small);
  },
});

export const table = (g, c = '#c98247') => {
  add(g, box(2.3, 0.14, 1.3, 0.06), c, [0, 0.55, 0]);
  add(g, box(2.0, 0.2, 1.05, 0.04), '#a9652f', [0, 0.42, 0]);
  [-1, 1].forEach((x) =>
    [-1, 1].forEach((z) => add(g, cyl(0.09, 0.065, 1.2, 0.03), c, [x * 0.98, -0.2, z * 0.5]))
  );
};
export const bag = (g) => {
  const m = mat('#2f7de0', { rough: 0.5 });
  add(g, box(2.1, 1.15, 0.95, 0.34), m);
  add(g, box(1.1, 0.6, 0.16, 0.08), '#2465bd', [0, -0.18, 0.47]);
  add(g, box(0.9, 0.05, 0.05, 0.02), '#ffd23f', [0, 0.05, 0.57]);
  add(g, box(1.7, 0.06, 0.08, 0.03), '#ffd23f', [0, 0.57, 0]);
  [-1, 1].forEach((s) => {
    add(g, box(0.16, 1.17, 0.98, 0.05), '#1c4f96', [s * 0.72, 0, 0]);
    add(
      g,
      tube(
        [
          [-0.72, 0.35, s * 0.46],
          [-0.5, 1.0, s * 0.3],
          [0, 1.18, s * 0.22],
          [0.5, 1.0, s * 0.3],
          [0.72, 0.35, s * 0.46],
        ],
        0.06
      ),
      '#1c4f96'
    );
  });
};
export const tome = (g) => {
  add(g, box(1.35, 1.8, 0.34, 0.03), '#fffaf0', [0.05, 0, 0]);
  [-1, 1].forEach((s) => add(g, box(1.5, 1.95, 0.07, 0.03), '#e8413c', [0, 0, s * 0.2]));
  add(g, box(0.09, 1.95, 0.46, 0.04), '#c22f2b', [-0.73, 0, 0]);
  add(g, box(0.9, 0.34, 0.03, 0.02), '#ffd23f', [0.02, 0.45, 0.24]);
  add(g, box(0.6, 0.07, 0.03, 0.02), '#fff', [0.02, 0.08, 0.24]);
};
export const pen = (g) => {
  add(g, cyl(0.15, 0.15, 1.7, 0.03), mat('#2f6be0', { rough: 0.25, clear: 0.9 }));
  add(g, cyl(0.155, 0.155, 0.12, 0.03), gold(), [0, -0.75, 0]);
  add(g, cyl(0.14, 0.03, 0.36, 0.01), steel(), [0, -1.0, 0]);
  add(g, sph(0.035), INK, [0, -1.18, 0]);
  add(g, cyl(0.09, 0.09, 0.22, 0.04), gold(), [0, 0.94, 0]);
  add(g, box(0.07, 0.75, 0.05, 0.02), gold(), [0, 0.42, 0.19]);
};

Object.assign(S, {
  semya: {
    bg: sun,
    person: true,
    build: (g) => {
      person(group(g, [-0.5, 0.3, -0.3], [0, 0.1, 0], 0.66), FATHER);
      person(group(g, [0.5, 0.24, -0.3], [0, -0.1, 0], 0.64), MOTHER);
      person(group(g, [-0.42, -0.62, 0.35], [0, 0.1, 0], 0.5), BOY);
      person(group(g, [0.42, -0.64, 0.35], [0, -0.1, 0], 0.49), GIRL);
    },
  },
  papa: P(sky, { ...FATHER, front: (g) => HEART(g) }),
  brat: duo(mint, { ...BOY, mouth: 'smile', top: '#22a06b' }, { ...BOY, top: '#22a06b' }),
  sestra: duo(
    rose,
    { ...GIRL, style: 'long', mouth: 'smile', top: '#ef5d87' },
    { ...GIRL, top: '#ef5d87' }
  ),
  syn: duo(sky, FATHER, BOY),
  doch: duo(lilac, MOTHER, GIRL),
  muzh: P(sand, {
    ...FATHER,
    mustache: false,
    top: '#26324d',
    front: (g) => {
      add(
        g,
        poly(
          [
            [-0.24, 0.3],
            [0.24, 0.3],
            [0, -0.75],
          ],
          0.04,
          0.02
        ),
        '#fff',
        [0, -0.88, 0.5],
        [-0.12, 0, 0]
      );
      [-1, 1].forEach((s) =>
        add(g, sph(0.13), '#d8283f', [s * 0.12, -0.66, 0.52], [0, 0, 0], [1, 0.75, 0.5])
      );
      add(g, sph(0.06), '#a81d30', [0, -0.66, 0.57]);
      add(g, sph(0.12), '#fff', [0.5, -0.85, 0.46]);
      add(g, sph(0.07), '#ffd23f', [0.5, -0.84, 0.56]);
    },
  }),
  zhena: P(rose, {
    ...MOTHER,
    top: '#ffffff',
    extra: (h) => {
      const veil = mat('#ffffff', { rough: 0.7, clear: 0, opacity: 0.72 });
      add(h, sph(0.82, 0, PI * 2, 0, PI * 0.55), veil, [0, 0.05, -0.14], [-0.6, 0, 0]);
      [-1, 1].forEach((s) =>
        add(h, cap(0.24, 0.9), veil, [s * 0.72, -0.5, -0.22], [0, 0, s * 0.14])
      );
      [-0.4, -0.2, 0, 0.2, 0.4].forEach((x) =>
        add(h, sph(0.085), x ? '#ff9db5' : '#ff6f91', [x, 0.66 - x * x * 0.6, 0.3])
      );
    },
    front: (g) => {
      ['#ff6f91', '#ffd23f', '#ff9db5', '#fff', '#ff6f91'].forEach((c, i) =>
        add(g, sph(0.15), c, [Math.cos(i * 1.26) * 0.19, -0.93 + Math.sin(i * 1.26) * 0.15, 0.62])
      );
      add(g, sph(0.14), '#2fae6b', [0, -1.12, 0.56]);
    },
  }),
  babushka: P(sand, {
    gender: 'f',
    hair: '#d9d6dc',
    brow: '#a9a4ae',
    style: 'pulled',
    top: '#2f8f7a',
    skin: '#f0bd98',
    extra: (h) => {
      const c = mat('#e0405a', { rough: 0.6 });
      add(
        h,
        sph(0.72, 0, PI * 2, 0, PI * 0.58),
        c,
        [0, 0.09, -0.07],
        [-0.62, 0, 0],
        [1.03, 1.02, 1]
      );
      [-1, 1].forEach((s) => add(h, cap(0.09, 0.5), c, [s * 0.5, -0.42, 0.12], [0, 0, s * 0.62]));
      add(h, sph(0.11), c, [0, -0.66, 0.34]);
      [
        [0, 0.8, 0.02],
        [-0.36, 0.68, 0.06],
        [0.36, 0.68, 0.06],
        [-0.62, 0.38, 0.02],
        [0.62, 0.38, 0.02],
      ].forEach(([x, y, z]) => add(h, sph(0.055), '#fff3d6', [x, y, z]));
      glasses('#6b5a4a')(h);
    },
  }),
  dedushka: P(mint, {
    hair: '#f1eff2',
    brow: '#cfcbd2',
    style: 'bald',
    top: '#7a5a3a',
    skin: '#eeb48c',
    beard: true,
    mustache: true,
    extra: (h) => {
      add(h, cyl(0.5, 0.56, 0.36, 0.08), '#1f2a44', [0, 0.56, -0.04], [-0.1, 0, 0]);
      [-0.3, 0, 0.3].forEach((x) =>
        add(h, sph(0.07), '#fff', [x, 0.56, 0.5 - x * x * 0.9], [0, 0, 0.4], [0.7, 1.5, 0.4])
      );
    },
  }),
  rebyonok: P(sky, {
    hair: '#6b4630',
    style: null,
    top: '#8fd0ff',
    skin: '#fbd0b0',
    mouth: null,
    extra: (h) => {
      add(h, tor(0.11, 0.035, PI * 1.5), '#6b4630', [0.02, 0.68, 0.12], [0, 0, 0.6]);
      add(h, cyl(0.17, 0.17, 0.07, 0.03), '#ff8fab', [0, -0.27, 0.58], [PI / 2 + 0.3, 0, 0]);
      add(h, tor(0.085, 0.026), '#ffd23f', [0, -0.32, 0.66], [0.3, 0, 0]);
    },
    front: (g) => {
      add(g, sph(0.34), '#fff', [0, -0.74, 0.27], [0, 0, 0], [1.05, 0.85, 0.75]);
      add(g, sph(0.08), '#ffd23f', [0, -0.78, 0.52]);
    },
  }),
  deti: {
    bg: mint,
    person: true,
    build: (g) => {
      person(group(g, [-0.5, -0.34, 0.1], [0, 0.14, 0], 0.68), BOY);
      person(group(g, [0.5, -0.38, 0.1], [0, -0.14, 0], 0.66), GIRL);
      [
        [-0.18, 0.78, '#ff5d7a'],
        [0.2, 0.86, '#3f8cff'],
      ].forEach(([x, y, c]) => {
        add(
          g,
          sph(0.23),
          mat(c, { rough: 0.2, clear: 1 }),
          [x, y, -0.3],
          [0, 0, 0],
          [0.9, 1.1, 0.9]
        );
        add(
          g,
          tube(
            [
              [x, y - 0.24, -0.3],
              [x * 0.5, y - 0.7, -0.3],
              [0, -1.0, -0.3],
            ],
            0.01
          ),
          '#7c8794'
        );
      });
    },
  },
  okno: {
    bg: sky,
    tilt: 0.12,
    build: (g) => {
      add(g, box(2.1, 2.2, 0.12, 0.04), mat('#9fdcff', { rough: 0.1, clear: 1 }));
      cloud(g, -0.45, 0.55, 0.8);
      [-1, 0, 1].forEach((x) => add(g, box(0.15, 2.35, 0.28, 0.05), '#fff', [x * 1.05, 0, 0.05]));
      [-1, 0.25, 1].forEach((y) => add(g, box(2.25, 0.15, 0.28, 0.05), '#fff', [0, y * 1.1, 0.05]));
      add(g, box(2.7, 0.14, 0.6, 0.05), '#d9a066', [0, -1.22, 0.2]);
      add(g, cyl(0.24, 0.17, 0.34, 0.04), '#e2743b', [0.62, -0.97, 0.3]);
      [
        [0.5, -0.6],
        [0.62, -0.5],
        [0.76, -0.6],
      ].forEach(([x, y]) => {
        add(g, sph(0.13), '#2fae6b', [x, y - 0.1, 0.3]);
        add(g, sph(0.085), '#ff5d7a', [x, y, 0.38]);
      });
    },
  },
  komnata: {
    bg: sand,
    spin: 0.72,
    tilt: 0.42,
    build: (g) => {
      add(g, box(2.6, 0.12, 2.6, 0.03), '#d9a066', [0, -1, 0]);
      add(g, box(2.6, 1.9, 0.1, 0.03), '#bfe3d2', [0, 0, -1.25]);
      add(g, box(0.1, 1.9, 2.6, 0.03), '#a8d8c2', [1.25, 0, 0]);
      add(g, box(0.8, 0.8, 0.06, 0.02), '#fff', [-0.35, 0.3, -1.18]);
      add(g, box(0.66, 0.66, 0.06, 0.02), '#8fd0ff', [-0.35, 0.3, -1.15]);
      add(g, box(0.95, 0.34, 1.9, 0.08), '#a9652f', [0.7, -0.75, -0.2]);
      add(g, box(0.9, 0.2, 1.8, 0.09), '#fff', [0.7, -0.53, -0.2]);
      add(g, box(0.94, 0.16, 1.15, 0.07), '#ef5d6f', [0.7, -0.44, 0.16]);
      add(g, box(0.66, 0.2, 0.4, 0.1), '#fff', [0.7, -0.38, -0.83]);
      add(g, cyl(0.75, 0.75, 0.04, 0.01), '#7a8ff0', [-0.45, -0.92, 0.25]);
      add(g, box(0.5, 0.5, 0.45, 0.05), '#c98247', [-0.3, -0.7, -0.95]);
      add(g, cyl(0.03, 0.03, 0.3, 0.01), gold(), [-0.3, -0.32, -0.95]);
      add(g, cyl(0.12, 0.22, 0.24, 0.02), mat('#ffd23f', { glow: 0.3 }), [-0.3, -0.12, -0.95]);
    },
  },
  stol: { bg: mint, spin: -0.4, tilt: 0.3, build: (g) => table(g) },
  sumka: { bg: sun, spin: -0.35, build: bag },
  dengi: {
    bg: mint,
    spin: -0.35,
    tilt: 0.42,
    build: (g) => {
      [0, 1, 2, 3].forEach((i) => {
        const b = group(g, [0, i * 0.13, 0], [0, (i % 2 ? 1 : -1) * 0.05, 0]);
        add(b, box(2.1, 0.11, 1.05, 0.03), i % 2 ? '#7fd3a4' : '#5dbd88');
      });
      add(g, box(0.4, 0.55, 1.12, 0.03), '#fff3d6', [0, 0.2, 0]);
      add(g, cyl(0.2, 0.2, 0.03, 0.01), '#2f8f5b', [-0.65, 0.46, 0]);
      add(g, cyl(0.2, 0.2, 0.03, 0.01), '#2f8f5b', [0.65, 0.46, 0]);
      [0, 1, 2].forEach((i) =>
        add(g, cyl(0.33, 0.33, 0.12, 0.04), gold(), [0.75 + i * 0.02, i * 0.13, 0.95])
      );
      add(g, cyl(0.33, 0.33, 0.12, 0.04), gold(), [-0.1, 0.25, 0.85], [1.15, 0, 0.2]);
    },
  },
  mashina: {
    bg: sky,
    spin: -0.55,
    build: (g) => {
      const red = mat('#ee4438', { rough: 0.22, clear: 1 });
      const glass = mat('#a9dcff', { rough: 0.1, clear: 1 });
      add(g, box(2.5, 0.55, 1.15, 0.22), red);
      add(g, box(1.35, 0.6, 1.02, 0.24), red, [-0.12, 0.44, 0]);
      add(g, box(1.12, 0.36, 1.05, 0.12), glass, [-0.12, 0.46, 0]);
      add(g, box(1.38, 0.34, 0.86, 0.12), glass, [-0.12, 0.45, 0]);
      add(g, box(0.09, 0.5, 1.07, 0.03), red, [-0.12, 0.45, 0]);
      [-1, 1].forEach((x) =>
        [-1, 1].forEach((z) => {
          add(
            g,
            cyl(0.31, 0.31, 0.24, 0.07),
            '#2b2f3a',
            [x * 0.76, -0.27, z * 0.5],
            [PI / 2, 0, 0]
          );
          add(g, cyl(0.16, 0.16, 0.26, 0.03), steel(), [x * 0.76, -0.27, z * 0.51], [PI / 2, 0, 0]);
        })
      );
      [-1, 1].forEach((z) => {
        add(
          g,
          sph(0.13),
          mat('#fff3b8', { glow: 0.5 }),
          [1.2, 0.04, z * 0.36],
          [0, 0, 0],
          [0.5, 1, 1]
        );
        add(g, box(0.06, 0.13, 0.26, 0.03), '#ffb52e', [-1.23, 0.06, z * 0.36]);
      });
      add(g, box(0.08, 0.12, 1.0, 0.04), steel(), [1.24, -0.18, 0]);
    },
  },
  ruchka: { bg: sun, tilt: 0.1, build: (g) => pen(group(g, [0, 0, 0], [0, 0, -0.7])) },
  kniga: { bg: lilac, spin: -0.45, tilt: 0.14, build: tome },
  dokument: {
    bg: sky,
    spin: -0.25,
    tilt: 0.1,
    build: (g) => {
      add(g, box(1.6, 2.1, 0.06, 0.03), '#e3e9f2', [0.12, -0.06, -0.1], [0, 0, -0.07]);
      add(g, box(1.6, 2.1, 0.07, 0.03), '#ffffff');
      add(g, box(0.9, 0.14, 0.03, 0.02), '#2f55c8', [-0.15, 0.78, 0.05]);
      add(g, box(0.42, 0.5, 0.03, 0.03), '#a9dcff', [-0.48, 0.32, 0.05]);
      add(g, sph(0.1), '#5b7bb5', [-0.48, 0.4, 0.07], [0, 0, 0], [1, 1, 0.3]);
      add(g, sph(0.17), '#5b7bb5', [-0.48, 0.19, 0.07], [0, 0, 0], [1, 0.6, 0.2]);
      [0.48, 0.32, 0.16].forEach((y) =>
        add(g, box(0.75, 0.07, 0.03, 0.02), '#aab6c8', [0.25, y, 0.05])
      );
      [-0.12, -0.28, -0.44].forEach((y) =>
        add(g, box(1.2, 0.07, 0.03, 0.02), '#aab6c8', [0, y, 0.05])
      );
      add(g, tor(0.21, 0.04), '#e0405a', [0.42, -0.72, 0.06]);
      add(g, cyl(0.12, 0.12, 0.04, 0.01), '#e0405a', [0.42, -0.72, 0.05], [PI / 2, 0, 0]);
    },
  },
  veshchi: {
    bg: sand,
    spin: -0.2,
    build: (g) => {
      bag(group(g, [-0.35, 0, -0.5]));
      tome(group(g, [0.95, -0.12, 0.35], [0, -0.4, 0], 0.5));
      S.telefon.build(group(g, [-0.75, -0.12, 0.55], [-0.15, 0.2, 0], 0.42));
      S.klyuch.build(group(g, [0.15, -0.38, 0.75], [0, 0, 0], 0.32));
    },
  },
  zaryadka: {
    bg: mint,
    tilt: 0.16,
    build: (g) => {
      const w = mat('#ffffff', { rough: 0.3, clear: 0.7 });
      add(g, box(0.85, 0.95, 0.62, 0.16), w, [-0.65, 0.45, 0]);
      [-1, 1].forEach((s) => add(g, cap(0.06, 0.3), steel(), [-0.65 + s * 0.2, 1.08, 0]));
      const bolt = [
        [0.06, 0.24],
        [-0.16, -0.03],
        [-0.02, -0.03],
        [-0.06, -0.24],
        [0.16, 0.04],
        [0.02, 0.04],
      ];
      add(g, poly(bolt, 0.03, 0.015), '#22b573', [-0.65, 0.45, 0.33]);
      add(
        g,
        tube(
          [
            [-0.65, 0, 0],
            [-0.65, -0.6, 0.05],
            [-0.1, -0.95, 0.15],
            [0.45, -0.6, 0.1],
            [0.2, -0.1, 0],
            [0.55, 0.25, 0],
            [0.8, 0.45, 0],
          ],
          0.055
        ),
        '#e4e9ef'
      );
      const end = group(g, [0.95, 0.58, 0], [0, 0, -0.85]);
      add(end, box(0.24, 0.42, 0.16, 0.06), w);
      add(end, box(0.15, 0.2, 0.08, 0.03), steel(), [0, 0.28, 0]);
    },
  },
  vopros: {
    bg: lilac,
    spin: -0.25,
    tilt: 0.1,
    build: (g) => {
      const m = mat('#7a5fe0', { rough: 0.22, clear: 1 });
      const path = [
        [-0.55, 0.6, 0],
        [-0.42, 1.0, 0],
        [0, 1.16, 0],
        [0.45, 0.98, 0],
        [0.55, 0.6, 0],
        [0.35, 0.25, 0],
        [0.06, 0.02, 0],
        [0, -0.35, 0],
      ];
      add(g, tube(path, 0.2), m);
      add(g, sph(0.2), m, path[0]);
      add(g, sph(0.2), m, path[7]);
      add(g, sph(0.26), mat('#ffb52e', { rough: 0.22, clear: 1 }), [0, -0.92, 0]);
    },
  },
});

// ---------------------------------------------------------------------- 4-hafta: fe'llar, vaqt va ish

export const white = () => mat('#ffffff', { rough: 0.35, clear: 0.6 });
/** Qahramon yonidagi pufak: gap yoki o'y */
export const bubble = (g, draw, thought) => {
  const b = group(g, [0.62, 0.72, 0.1]);
  add(b, sph(0.44), white(), [0, 0, 0], [0, 0, 0], [1.15, 0.85, 0.3]);
  if (thought) {
    add(b, sph(0.1), white(), [-0.42, -0.42, 0.1], [0, 0, 0], [1, 1, 0.5]);
    add(b, sph(0.06), white(), [-0.56, -0.56, 0.12], [0, 0, 0], [1, 1, 0.5]);
  } else
    add(
      b,
      poly(
        [
          [-0.3, -0.2],
          [-0.08, -0.3],
          [-0.48, -0.55],
        ],
        0.08,
        0.04
      ),
      white()
    );
  draw(b);
};
export const plate = (g, r = 1.15) => {
  add(g, cyl(r, r * 0.72, 0.14, 0.06), white());
  add(g, tor(r * 0.93, 0.05), '#8fd0ff', [0, 0.07, 0], [PI / 2, 0, 0]);
};
export const fork = (g, p, r) => {
  const n = group(g, p, r);
  add(n, box(0.07, 0.05, 1.0, 0.02), steel(), [0, 0, 0.3]);
  add(n, box(0.26, 0.05, 0.12, 0.02), steel(), [0, 0, -0.24]);
  [-0.095, 0, 0.095].forEach((x) => add(n, box(0.045, 0.05, 0.36, 0.02), steel(), [x, 0, -0.44]));
};
export const apple = (g, p, s = 1) => {
  const n = group(g, p, [0, 0, 0], s);
  add(
    n,
    sph(0.36),
    mat('#ee4438', { rough: 0.22, clear: 1 }),
    [0, 0, 0],
    [0, 0, 0],
    [1.05, 0.94, 1.05]
  );
  add(n, cap(0.025, 0.14), '#7b4a2b', [0.02, 0.4, 0], [0, 0, -0.2]);
  add(n, sph(0.1), '#3dba6f', [0.13, 0.43, 0], [0, 0, 0.5], [1.4, 0.4, 0.7]);
};
export const calendar = (g, draw) => {
  add(g, box(2.1, 2.0, 0.22, 0.12), white());
  add(g, box(2.12, 0.5, 0.26, 0.1), '#ef4f5f', [0, 0.78, 0]);
  [-0.6, 0.6].forEach((x) => add(g, tor(0.13, 0.045), steel(), [x, 1.04, 0], [0, PI / 2, 0]));
  for (let i = 0; i < 7; i++) draw(g, i, [-0.78 + (i % 4) * 0.52, i < 4 ? 0.2 : -0.45, 0.13]);
};
export const tick = (g, c, p, s) =>
  add(
    g,
    poly(
      [
        [-0.5, 0.02],
        [-0.3, 0.2],
        [-0.1, 0],
        [0.38, 0.48],
        [0.56, 0.28],
        [-0.1, -0.38],
      ],
      0.12,
      0.05
    ),
    c,
    p,
    [0, 0, 0],
    s
  );

export const SVETA = {
  gender: 'f',
  hair: '#6b3a24',
  style: 'bun',
  top: '#d9485f',
  skin: '#fbcdae',
  mouth: 'open',
};

Object.assign(S, {
  rabotat: P(mint, {
    ...JASUR,
    front: (g) => {
      const l = group(g, [0, -0.98, 0.68], [-0.14, 0, 0]);
      add(l, box(1.15, 0.74, 0.07, 0.06), '#4a5568');
      add(l, sph(0.09), '#e8edf5', [0, 0.02, 0.045], [0, 0, 0], [1, 1, 0.3]);
      [-1, 1].forEach((s) => add(g, sph(0.13), '#f2b88f', [s * 0.6, -1.06, 0.7]));
    },
  }),
  chitat: P(sky, {
    ...VIKTOR,
    extra: glasses('#4a5568'),
    front: (g) => {
      const b = group(g, [0, -0.92, 0.7], [-0.35, 0, 0]);
      [-1, 1].forEach((s) => {
        add(b, box(0.62, 0.66, 0.05, 0.03), '#2f7de0', [s * 0.3, 0, 0], [0, s * -0.28, 0]);
        add(b, box(0.56, 0.6, 0.06, 0.03), '#fffaf0', [s * 0.29, 0.02, 0.04], [0, s * -0.28, 0]);
        add(g, sph(0.12), '#f5c3a0', [s * 0.64, -0.98, 0.72]);
      });
    },
  }),
  slushat: P(lilac, {
    ...OLGA,
    extra: (h) => {
      const m = mat('#3a4256', { rough: 0.3, clear: 0.8 });
      add(h, tor(0.76, 0.06, PI), m, [0, 0.02, -0.02]);
      [-1, 1].forEach((s) =>
        add(h, cyl(0.22, 0.22, 0.16, 0.06), m, [s * 0.76, -0.05, 0.02], [0, 0, PI / 2])
      );
    },
    front: (g) => {
      const note = (x, y, c, r) => {
        const n = group(g, [x, y, 0.3], [0, 0, r]);
        add(n, sph(0.09), c, [0, 0, 0], [0, 0, 0.3], [1.25, 0.9, 0.6]);
        add(n, cap(0.02, 0.32), c, [0.09, 0.18, 0]);
        add(n, cap(0.028, 0.12), c, [0.15, 0.32, 0], [0, 0, 1]);
      };
      note(-0.92, 0.45, '#7a5fe0', 0.15);
      note(0.88, 0.62, '#ef5d87', -0.15);
    },
  }),
  smotret: {
    bg: sky,
    spin: -0.3,
    tilt: 0.12,
    build: (g) => {
      add(g, box(2.5, 1.55, 0.16, 0.08), '#2b2f3a');
      add(
        g,
        box(2.32, 1.36, 0.05, 0.03),
        mat('#6cc4ff', { rough: 0.15, clear: 1, glow: 0.12 }),
        [0, 0, 0.08]
      );
      add(g, sph(0.28), mat('#ffd23f', { glow: 0.3 }), [0.7, 0.3, 0.1], [0, 0, 0], [1, 1, 0.15]);
      [
        [-0.48, 0.52],
        [0.45, 0.46],
      ].forEach(([x, r]) =>
        add(
          g,
          sph(r, 0, PI * 2, 0, PI / 2),
          '#4fbf7a',
          [x, -0.68, 0.1],
          [0, 0, 0],
          [1.2, 0.8, 0.08]
        )
      );
      add(g, box(2.34, 0.12, 0.1, 0.03), '#2b2f3a', [0, -0.73, 0.1]);
      add(g, box(0.3, 0.3, 0.12, 0.03), '#2b2f3a', [0, -0.9, 0]);
      add(g, box(1.2, 0.09, 0.5, 0.04), '#2b2f3a', [0, -1.06, 0]);
    },
  },
  otdykhat: P(['#8f8fe0', '#4b4aa0'], {
    ...SVETA,
    mouth: 'smile',
    tilt: 0.16,
    extra: (h) => {
      add(
        h,
        sph(0.665, 0, PI * 2, PI * 0.4, PI * 0.2),
        '#ff9db5',
        [0, 0, 0.015],
        [0, 0, 0],
        [1, 1.03, 0.96]
      );
      [-1, 1].forEach((s) =>
        add(h, tor(0.1, 0.018, PI), '#7a2f4a', [s * 0.23, 0.03, 0.635], [0, s * 0.35, PI])
      );
    },
    front: (g) => {
      add(g, box(2.0, 1.15, 0.4, 0.2), white(), [0.05, 0.1, -0.75], [0, 0, 0.1]);
      [
        [0.72, 0.62, 0.2],
        [0.93, 0.86, 0.15],
      ].forEach(([x, y, w]) =>
        add(
          g,
          tube(
            [
              [x, y + w, 0.2],
              [x + w, y + w, 0.2],
              [x, y, 0.2],
              [x + w, y, 0.2],
            ],
            0.024
          ),
          '#ffe08a'
        )
      );
    },
  }),
  zavtrakat: {
    bg: sun,
    tilt: 0.75,
    fit: 2.75,
    build: (g) => {
      plate(g);
      [
        [-0.3, 0.15],
        [0.3, -0.25],
      ].forEach(([x, z]) => {
        add(g, sph(0.42), white(), [x, 0.09, z], [0, 0, 0], [1.1, 0.13, 0.95]);
        add(
          g,
          sph(0.17),
          mat('#ffb01f', { rough: 0.2, clear: 1 }),
          [x, 0.15, z],
          [0, 0, 0],
          [1, 0.7, 1]
        );
      });
      add(g, cap(0.12, 0.5), '#d2553f', [0.42, 0.17, 0.42], [0, 0.5, PI / 2]);
      add(g, sph(0.14), '#e8283f', [-0.45, 0.16, -0.5]);
      cup(
        group(g, [1.65, -0.05, -0.55], [0, 0, 0], 0.62),
        mat('#3f8cff', { rough: 0.25, clear: 0.9 })
      );
      add(g, cyl(0.43, 0.43, 0.04, 0.01), '#7a4a2b', [1.65, 0.12, -0.55]);
      fork(g, [-1.5, 0, 0]);
    },
  },
  obedat: {
    bg: mint,
    tilt: 0.75,
    fit: 2.75,
    build: (g) => {
      plate(g, 1.3);
      add(
        g,
        turn([
          [0.001, 0],
          [0.45, 0.02],
          [0.8, 0.22],
          [0.98, 0.55],
          [0.93, 0.57],
          [0.75, 0.3],
          [0.001, 0.12],
        ]),
        '#ef8a3c',
        [0, 0.06, 0]
      );
      add(g, cyl(0.86, 0.86, 0.05, 0.02), '#d8392f', [0, 0.5, 0]);
      add(g, sph(0.2), '#fff', [0.05, 0.53, 0.05], [0, 0, 0], [1.2, 0.4, 1]);
      [
        [-0.4, 0.2],
        [0.35, -0.35],
        [-0.2, -0.45],
        [0.45, 0.3],
        [-0.05, 0.55],
      ].forEach(([x, z]) =>
        add(g, sph(0.06), '#2fae6b', [x, 0.54, z], [0, x * 4, 0], [1.4, 0.5, 0.7])
      );
      add(g, box(0.75, 0.2, 0.5, 0.09), '#c98247', [-1.65, 0.05, 0.4], [0, 0.4, 0]);
      add(g, box(0.62, 0.05, 0.4, 0.02), '#f6dcb0', [-1.65, 0.15, 0.4], [0, 0.4, 0]);
      add(g, box(0.09, 0.06, 1.0, 0.03), steel(), [1.62, 0, 0.35]);
      add(g, sph(0.2), steel(), [1.62, 0.02, -0.3], [0, 0, 0], [0.8, 0.3, 1.2]);
    },
  },
  uzhinat: {
    bg: ['#8583d6', '#3f3d86'],
    tilt: 0.75,
    fit: 2.75,
    build: (g) => {
      plate(g, 1.3);
      add(g, sph(0.92), '#f0a63a', [0, 0.05, 0], [0, 0, 0], [1, 0.42, 1]);
      for (let i = 0; i < 26; i++) {
        const a = i * 2.4;
        const r = 0.14 + (i % 9) * 0.085;
        add(
          g,
          cap(0.03, 0.12),
          i % 3 ? '#ffd88a' : '#ef7a2a',
          [Math.cos(a) * r, 0.44 - r * r * 0.42, Math.sin(a) * r],
          [i, a, 1.2]
        );
      }
      [
        [-0.25, 0.1],
        [0.22, 0.2],
        [0, -0.22],
      ].forEach(([x, z]) =>
        add(g, box(0.3, 0.2, 0.26, 0.08), '#8a4a2c', [x, 0.52, z], [0, x * 5, 0])
      );
      fork(g, [-1.65, 0, 0]);
      add(g, cyl(0.3, 0.34, 0.12, 0.04), gold(), [1.65, 0, -0.7]);
      add(g, cyl(0.12, 0.12, 0.8, 0.03), '#fff3d6', [1.65, 0.45, -0.7]);
      add(
        g,
        sph(0.11),
        mat('#ffb52e', { glow: 0.9 }),
        [1.65, 1.0, -0.7],
        [0, 0, 0],
        [0.75, 1.5, 0.75]
      );
    },
  },
  dumat: P(sun, {
    ...JASUR,
    tilt: 0.12,
    front: (g) => {
      add(g, sph(0.15), '#f2b88f', [-0.2, -0.56, 0.55]);
      add(g, cap(0.05, 0.16), '#f2b88f', [-0.14, -0.42, 0.6], [0, 0, -0.3]);
      add(g, cap(0.14, 0.5), '#1f9d74', [-0.42, -0.95, 0.5], [0, 0, -0.5]);
      bubble(
        g,
        (b) => {
          add(b, sph(0.17), mat('#ffd23f', { glow: 0.3 }), [0, 0.06, 0.14]);
          add(b, cyl(0.08, 0.08, 0.13, 0.02), steel(), [0, -0.15, 0.14]);
        },
        true
      );
    },
  }),
  gulyat: {
    bg: sky,
    person: true,
    build: (g) => {
      const t = group(g, [0, -1.1, -0.9]);
      tree(t, -1.05, 0, 1.5);
      tree(t, 1.05, 0, 1.7, '#2fa862');
      add(g, sph(0.24), mat('#ffcf33', { glow: 0.35 }), [0.1, 1.02, -0.9]);
      person(group(g, [0, -0.22, 0], [0, 0.22, 0.04], 0.86), {
        ...MADINA,
        extra: (h) => {
          add(h, sph(0.7, 0, PI * 2, 0, PI * 0.45), '#3f8cff', [0, 0.12, -0.03], [-0.15, 0, 0]);
          add(h, cyl(0.44, 0.44, 0.06, 0.02), '#2f6fd6', [0, 0.3, 0.55], [0.12, 0, 0], [1, 1, 0.8]);
        },
      });
    },
  },
  igrat: {
    bg: mint,
    tilt: 0.12,
    build: (g) => {
      cat(g, { full: true });
      const b = group(g, [-1.0, -0.98, 0.75], [0.3, 0.4, 0]);
      add(b, sph(0.42), white());
      new THREE.IcosahedronGeometry(0.4)
        .getAttribute('position')
        .array.reduce((list, _, i, all) => {
          if (i % 3) return list;
          const p = [all[i], all[i + 1], all[i + 2]];
          if (!list.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 0.1)) {
            list.push(p);
            add(
              b,
              sph(0.13),
              '#2b2f3a',
              p.map((v) => v * 0.86)
            );
          }
          return list;
        }, []);
    },
  },
  govorit: P(rose, {
    ...SVETA,
    front: (g) =>
      bubble(g, (b) =>
        [-0.24, 0, 0.24].forEach((x) => add(b, sph(0.075), '#ef5d87', [x, 0, 0.13]))
      ),
  }),
  bystro: {
    bg: sky,
    tilt: 0.05,
    build: (g) => {
      const r = group(g, [0, 0, 0], [0, 0, -0.7]);
      add(
        r,
        turn([
          [0.001, -0.8],
          [0.3, -0.78],
          [0.46, -0.3],
          [0.46, 0.25],
          [0.28, 0.85],
          [0.001, 1.2],
        ]),
        white()
      );
      add(
        r,
        turn([
          [0.001, 1.24],
          [0.14, 1.05],
          [0.31, 0.78],
          [0.001, 0.78],
        ]),
        '#ef4f5f'
      );
      add(r, tor(0.17, 0.05), '#ef4f5f', [0, 0.28, 0.43]);
      add(r, sph(0.16), '#8fd0ff', [0, 0.28, 0.42], [0, 0, 0], [1, 1, 0.4]);
      [-1, 1].forEach((s) =>
        add(
          r,
          poly(
            [
              [0, 0.25],
              [0.45, -0.35],
              [0.4, -0.65],
              [0, -0.35],
            ],
            0.08,
            0.04
          ),
          '#ef4f5f',
          [s * 0.38, -0.3, 0],
          [0, 0, 0],
          [s, 1, 1]
        )
      );
      [
        [0, -1.05, 0.26, '#ff8a2b'],
        [0, -1.32, 0.17, '#ffd23f'],
      ].forEach(([x, y, k, c]) =>
        add(r, sph(k), mat(c, { glow: 0.5 }), [x, y, 0], [0, 0, 0], [0.9, 1.5, 0.9])
      );
      [
        [-1.25, -0.2],
        [-0.5, -1.2],
        [-1.2, -1.0],
      ].forEach(([x, y]) => add(g, cap(0.035, 0.4), '#fff', [x, y, -0.2], [0, 0, -0.85]));
    },
  },
  medlenno: {
    bg: mint,
    spin: -0.45,
    tilt: 0.18,
    build: (g) => {
      const skin = mat('#8fd06a', { rough: 0.5 });
      add(
        g,
        sph(1, 0, PI * 2, 0, PI / 2),
        mat('#2f9d62', { rough: 0.35, clear: 0.8 }),
        [0, 0, 0],
        [0, 0, 0],
        [1.1, 0.9, 0.9]
      );
      add(g, tor(0.98, 0.12), '#c9a24d', [0, 0.02, 0], [PI / 2, 0, 0], [1.1, 0.9, 1]);
      [
        [0, 0.86, 0.1],
        [-0.5, 0.62, 0.42],
        [0.5, 0.62, 0.42],
        [0, 0.55, 0.66],
        [-0.78, 0.35, 0.35],
        [0.78, 0.35, 0.35],
      ].forEach(([x, y, z]) => add(g, sph(0.19), '#5cc486', [x, y, z], [0, 0, 0], [1, 0.75, 1]));
      [
        [-0.65, 0.55],
        [0.65, 0.55],
        [-0.65, -0.5],
        [0.65, -0.5],
      ].forEach(([x, z]) => add(g, cap(0.17, 0.16), skin, [x, -0.22, z]));
      add(g, cap(0.18, 0.4), skin, [1.15, 0.2, 0], [0, 0, -0.75]);
      const h = group(g, [1.45, 0.5, 0], [0, 0.55, 0]);
      add(h, sph(0.37), skin);
      [-1, 1].forEach((s) =>
        add(h, sph(0.075), INK, [s * 0.15, 0.08, 0.32], [0, 0, 0], [0.9, 1.2, 0.6])
      );
      add(h, tor(0.12, 0.02, PI), '#2f6b3d', [0, -0.05, 0.345], [0.25, 0, PI]);
      add(g, sph(0.13), skin, [-1.15, -0.02, 0], [0, 0, 0], [1.7, 0.7, 0.8]);
    },
  },
  noch: {
    bg: ['#3a3f86', '#14163f'],
    person: true,
    build: (g) => {
      add(g, sph(0.5), mat('#fff0b8', { glow: 0.35, rough: 0.6 }), [0.3, 0.45, -0.1]);
      [
        [0.12, 0.6, 0.1],
        [0.42, 0.3, 0.13],
        [0.48, 0.66, 0.07],
      ].forEach(([x, y, r]) =>
        add(g, sph(r), mat('#e8d28c', { glow: 0.25 }), [x, y, 0.33], [0, 0, 0], [1, 1, 0.3])
      );
      [
        [-0.8, 0.85, 0.12],
        [-0.45, 0.35, 0.08],
        [-0.95, 0.15, 0.1],
        [0.98, 0.95, 0.08],
        [-0.2, 0.98, 0.07],
        [0.98, -0.05, 0.1],
      ].forEach(([x, y, r]) => star(g, x, y, 0, r));
      [
        [-0.95, 0.8],
        [-0.55, 1.15],
        [-0.12, 0.65],
        [0.32, 1.0],
        [0.8, 0.75],
      ].forEach(([x, h], i) => {
        add(g, box(0.4, h, 0.4, 0.03), i % 2 ? '#2b3170' : '#343b82', [x, -1.3 + h / 2, 0.3]);
        if (i === 1)
          add(g, box(0.1, 0.12, 0.03, 0.01), mat('#ffe36b', { glow: 0.9 }), [
            x + 0.06,
            -0.42,
            0.51,
          ]);
      });
    },
  },
  kollega: two(sky, LENA, JASUR),
  smena: {
    bg: ['#fff1c9', '#8f8fe0'],
    tilt: 0.05,
    build: (g) => {
      add(g, cyl(1.1, 1.1, 0.2, 0.08), white(), [0, 0, 0], [PI / 2, 0, 0]);
      add(g, tor(1.1, 0.12), '#3f6fd8');
      for (let i = 0; i < 12; i++) {
        const a = (i * PI) / 6;
        add(
          g,
          box(0.05, i % 3 ? 0.1 : 0.18, 0.04, 0.02),
          INK,
          [Math.sin(a) * 0.86, Math.cos(a) * 0.86, 0.12],
          [0, 0, -a]
        );
      }
      add(g, sph(0.2), mat('#ffb52e', { glow: 0.4 }), [-0.45, 0.02, 0.12], [0, 0, 0], [1, 1, 0.4]);
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4;
        add(
          g,
          cap(0.025, 0.05),
          '#ffb52e',
          [-0.45 + Math.cos(a) * 0.29, 0.02 + Math.sin(a) * 0.29, 0.12],
          [0, 0, a - PI / 2]
        );
      }
      add(g, crescent(0.22, 0.05, 0.03), '#5b57c9', [0.46, 0.02, 0.13]);
      add(g, cap(0.045, 0.6), INK, [0, 0.3, 0.2]);
      add(g, cap(0.055, 0.34), INK, [0.12, -0.16, 0.22], [0, 0, 0.62]);
      add(g, sph(0.1), '#ef4f5f', [0, 0, 0.22]);
    },
  },
  pereryv: {
    bg: sand,
    spin: -0.2,
    tilt: 0.3,
    build: (g) => {
      const m = mat('#ef8a3c', { rough: 0.25, clear: 0.9 });
      cup(group(g, [-0.35, -0.5, 0], [0, 0, 0], 1), m);
      add(g, cyl(0.7, 0.7, 0.04, 0.01), '#7a4a2b', [-0.35, -0.26, 0]);
      add(g, tor(0.27, 0.075), m, [0.48, 0.1, 0]);
      [-0.55, -0.15].forEach((x) =>
        add(
          g,
          tube(
            [
              [x, 0.62, 0],
              [x + 0.1, 0.82, 0],
              [x - 0.08, 1.02, 0],
              [x + 0.06, 1.24, 0],
            ],
            0.035
          ),
          mat('#fff', { opacity: 0.85 })
        )
      );
      const p = group(g, [1.15, -0.05, 0.5]);
      add(p, cyl(0.46, 0.46, 0.16, 0.06), '#3f8cff', [0, 0, 0], [PI / 2, 0, 0]);
      [-0.13, 0.13].forEach((x) => add(p, box(0.12, 0.44, 0.08, 0.03), '#fff', [x, 0, 0.1]));
    },
  },
  vykhodnoy: {
    bg: sky,
    spin: -0.25,
    tilt: 0.1,
    build: (g) =>
      calendar(g, (n, i, p) => {
        add(
          n,
          box(0.36, 0.36, 0.05, 0.05),
          i === 6 ? '#ef4f5f' : '#dfe6f0',
          p,
          [0, 0, 0],
          i === 6 ? 1.45 : 1
        );
        if (i === 6) add(n, sph(0.11), '#fff', [p[0], p[1], p[2] + 0.05], [0, 0, 0], [1, 1, 0.3]);
      }),
  },
  'kazhdyy-den': {
    bg: mint,
    spin: -0.25,
    tilt: 0.1,
    build: (g) => calendar(g, (n, i, p) => tick(n, '#22b573', [p[0], p[1], p[2]], 0.36)),
  },
  zarplata: {
    bg: mint,
    spin: -0.25,
    tilt: 0.16,
    build: (g) => {
      [-0.32, 0, 0.32].forEach((x, i) => {
        const n = group(g, [x, 0.55, -0.02 * i], [0, 0, x * -0.5]);
        add(n, box(0.85, 1.4, 0.05, 0.02), i % 2 ? '#7fd3a4' : '#5dbd88');
        add(n, cyl(0.19, 0.19, 0.04, 0.01), '#2f8f5b', [0, 0.35, 0.02], [PI / 2, 0, 0]);
      });
      add(g, box(2.2, 1.35, 0.2, 0.06), '#fff3d6', [0, -0.3, 0.12]);
      add(
        g,
        poly(
          [
            [-1.05, 0.33],
            [1.05, 0.33],
            [0, -0.42],
          ],
          0.04,
          0.03
        ),
        '#f3dba0',
        [0, 0, 0.23]
      );
      add(g, cyl(0.2, 0.2, 0.08, 0.03), '#e0405a', [0, -0.36, 0.29], [PI / 2, 0, 0]);
      [0, 1].forEach((i) =>
        add(g, cyl(0.28, 0.28, 0.11, 0.04), gold(), [1.15, -0.92 + i * 0.12, 0.6])
      );
    },
  },
  mozhno: {
    bg: mint,
    spin: -0.2,
    tilt: 0.05,
    build: (g) => {
      add(
        g,
        cyl(1.1, 1.1, 0.26, 0.1),
        mat('#22b573', { rough: 0.25, clear: 0.9 }),
        [0, 0, 0],
        [PI / 2, 0, 0]
      );
      tick(g, '#fff', [0, -0.05, 0.16], 1.15);
    },
  },
  nelzya: {
    bg: rose,
    spin: -0.2,
    tilt: 0.05,
    build: (g) => {
      add(g, cyl(1.0, 1.0, 0.2, 0.06), white(), [0, 0, 0], [PI / 2, 0, 0]);
      const r = mat('#e8283f', { rough: 0.25, clear: 0.9 });
      add(g, tor(0.98, 0.17), r);
      add(g, box(0.26, 1.9, 0.18, 0.08), r, [0, 0, 0.08], [0, 0, PI / 4]);
    },
  },
  mnogo: {
    bg: sun,
    tilt: 0.24,
    build: (g) => {
      const rows = [[-1.05, -0.35, 0.35, 1.05], [-0.7, 0, 0.7], [-0.35, 0.35], [0]];
      rows.forEach((row, i) =>
        row.forEach((x, j) => apple(g, [x, i * 0.6, (j % 2) * 0.08 - i * 0.06]))
      );
      [-0.7, 0, 0.7].forEach((x) => apple(g, [x, 0, 0.62]));
    },
  },
  malo: {
    bg: sun,
    tilt: 0.4,
    fit: 1.9,
    build: (g) => {
      plate(g, 1.2);
      apple(g, [0, 0.36, 0], 0.85);
    },
  },
});

// ---------------------------------------------------------------------- Haftalik nishonlar

export const heart = (s) => {
  s.moveTo(0, -0.8);
  s.bezierCurveTo(-1.5, 0.1, -0.9, 1.15, 0, 0.45);
  s.bezierCurveTo(0.9, 1.15, 1.5, 0.1, 0, -0.8);
};

export const letters = (g) => {
  [
    ['А', '#ef4f5f', -0.62, 0.12],
    ['Я', '#3f8cff', 0.62, -0.12],
  ].forEach(([text, color, x, turnZ]) => {
    const b = group(g, [x, x > 0 ? -0.12 : 0.12, 0], [0, 0, turnZ]);
    add(b, box(1.12, 1.12, 0.5, 0.16), color);
    label(b, text, 0.9, 0.9, { size: 0.95 }, [0, 0, 0.26]);
  });
};
export const speech = (g) => {
  const bubble = (p, color, side) => {
    const b = group(g, p);
    add(b, box(1.5, 0.95, 0.3, 0.3), color);
    add(
      b,
      poly(
        [
          [side * 0.2, -0.3],
          [side * 0.6, -0.3],
          [side * 0.62, -0.75],
        ],
        0.16,
        0.05
      ),
      color
    );
    return b;
  };
  const a = bubble([-0.3, 0.45, 0], '#ffffff', -1);
  [-0.36, 0, 0.36].forEach((x) => add(a, sph(0.11), '#3f8cff', [x, 0, 0.17]));
  const b = bubble([0.35, -0.4, 0.3], '#22b573', 1);
  [-0.36, 0, 0.36].forEach((x) => add(b, sph(0.11), '#fff', [x, 0, 0.17]));
};
export const family = (g) => {
  add(g, ext(heart, 0.3, 0.16), mat('#ff4d67', { rough: 0.25, clear: 0.9 }));
  add(
    g,
    ext(heart, 0.2, 0.12),
    mat('#ffc2cc', { rough: 0.25, clear: 0.9 }),
    [0, 0.03, 0.28],
    [0, 0, 0],
    0.45
  );
};
export const clock = (g) => {
  add(g, cyl(1, 1, 0.3, 0.1), '#ef4f5f', [0, 0, 0], [PI / 2, 0, 0]);
  add(g, cyl(0.8, 0.8, 0.1, 0.04), '#fffaf0', [0, 0, 0.14], [PI / 2, 0, 0]);
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6;
    add(g, sph(i % 3 ? 0.035 : 0.065), INK, [Math.sin(a) * 0.65, Math.cos(a) * 0.65, 0.2]);
  }
  add(g, cap(0.055, 0.3), INK, [-0.13, 0.13, 0.24], [0, 0, PI / 4]);
  add(g, cap(0.045, 0.45), INK, [0.17, 0.17, 0.27], [0, 0, -PI / 4]);
  add(g, sph(0.09), gold(), [0, 0, 0.27]);
  [-1, 1].forEach((s) => add(g, sph(0.3), gold(), [s * 0.72, 0.88, 0], [0, 0, 0], [1, 0.8, 0.7]));
};
export const pot = (g) => {
  add(
    g,
    turn([
      [0.001, -0.7],
      [0.55, -0.68],
      [0.85, -0.4],
      [0.9, 0],
      [0.86, 0.35],
      [0.8, 0.4],
    ]),
    '#3f8cff'
  );
  add(g, tor(0.84, 0.08), '#2f6fd6', [0, 0.38, 0], [PI / 2, 0, 0]);
  add(g, sph(0.82, 0, PI * 2, 0, PI / 2), '#7db4ff', [0, 0.42, 0], [0, 0, 0], [1, 0.4, 1]);
  add(g, sph(0.13), gold(), [0, 0.84, 0]);
  [-1, 1].forEach((s) => add(g, tor(0.2, 0.07), '#2f6fd6', [s * 0.98, 0.1, 0]));
};
export const bell = (g) => {
  add(g, cyl(1, 1.05, 0.22, 0.08), '#7a4a2b', [0, -0.55, 0]);
  add(g, sph(0.88, 0, PI * 2, 0, PI / 2), gold(), [0, -0.42, 0], [0, 0, 0], [1, 1.05, 1]);
  add(g, tor(0.88, 0.07), gold(), [0, -0.4, 0], [PI / 2, 0, 0]);
  add(g, cyl(0.12, 0.12, 0.24, 0.04), '#c3cad6', [0, 0.58, 0]);
  add(g, sph(0.17), '#ef4f5f', [0, 0.74, 0], [0, 0, 0], [1, 0.7, 1]);
};
export const weather = (g) => {
  add(g, sph(0.62), mat('#ffc62e', { rough: 0.3, clear: 0.7, glow: 0.15 }), [0.3, 0.32, 0]);
  for (let i = 0; i < 10; i++) {
    const a = (i * PI) / 5;
    add(
      g,
      cap(0.07, 0.16),
      '#ffb020',
      [0.3 + Math.cos(a) * 0.9, 0.32 + Math.sin(a) * 0.9, 0],
      [0, 0, a - PI / 2]
    );
  }
  const w = mat('#fff', { rough: 0.6, clear: 0.1 });
  [
    [-0.75, -0.45, 0.35],
    [-0.3, -0.25, 0.48],
    [0.22, -0.4, 0.4],
    [0.6, -0.52, 0.28],
  ].forEach(([x, y, r]) => add(g, sph(r), w, [x, y, 0.5]));
};
export const trophy = (g) => {
  add(
    g,
    turn([
      [0.001, -0.35],
      [0.2, -0.33],
      [0.55, 0],
      [0.7, 0.5],
      [0.74, 0.95],
      [0.66, 0.95],
      [0.001, 0.8],
    ]),
    gold()
  );
  [-1, 1].forEach((s) => add(g, tor(0.32, 0.075), gold(), [s * 0.76, 0.48, 0]));
  add(g, cyl(0.12, 0.2, 0.4, 0.04), gold(), [0, -0.5, 0]);
  add(g, cyl(0.45, 0.52, 0.28, 0.06), '#7a4a2b', [0, -0.8, 0]);
  star(g, 0, 0.42, 0.74, 0.3, '#ef4f5f');
};
export const scene = (name) => (g) => {
  S[name].build(group(g, [0, 0, 0], [S[name].tilt ?? 0.24, S[name].spin ?? 0, 0]));
};

/** Medal: lentasi, oltin gardishi va o'rtasida haftaning belgisi */
export const medal = (color, ribbon, emblem) => ({
  bg: sun,
  tilt: 0.05,
  fit: 2.3,
  build: (g) => {
    [-1, 1].forEach((s) =>
      add(
        g,
        poly(
          [
            [-0.3, 0],
            [0.3, 0],
            [0.3, -1.15],
            [0, -0.92],
            [-0.3, -1.15],
          ],
          0.06,
          0.03
        ),
        ribbon,
        [s * 0.4, -0.72, -0.2],
        [0, 0, s * 0.3]
      )
    );
    for (let i = 0; i < 16; i++) {
      const a = (i * PI) / 8;
      add(
        g,
        sph(0.24),
        gold(),
        [Math.cos(a) * 1.13, Math.sin(a) * 1.13, 0],
        [0, 0, 0],
        [1, 1, 0.5]
      );
    }
    add(g, cyl(1.18, 1.18, 0.3, 0.1), gold(), [0, 0, 0], [PI / 2, 0, 0]);
    add(
      g,
      cyl(1, 1, 0.1, 0.04),
      mat(color, { rough: 0.3, clear: 0.8 }),
      [0, 0, 0.14],
      [PI / 2, 0, 0]
    );
    // Belgi har xil o'lchamda chizilgan: bir xil joyga sig'diriladi, qalinligi kamaytiriladi
    const inner = new THREE.Group();
    emblem(inner);
    const bounds = new THREE.Box3().setFromObject(inner, true);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const k = 1.95 / Math.hypot(size.x, size.y);
    const depth = Math.min(k, 0.5 / size.z);
    inner.position.set(-center.x * k, -center.y * k, 0.2 - bounds.min.z * depth);
    inner.scale.set(k, k, depth);
    g.add(inner);
  },
});

[
  ['#ffe9a8', '#ef4f5f', letters],
  ['#8fd0ff', '#2f7de0', speech],
  ['#ffe3e8', '#ef4f5f', family],
  ['#bfe8d2', '#18a566', scene('rabota')],
  ['#a9dcff', '#7a5fc4', scene('gorod')],
  ['#6f8cf0', '#2f55c8', scene('klyuch')],
  ['#ffd9a0', '#18a566', scene('magazin')],
  ['#bfe3ff', '#ef8a1f', clock],
  ['#ffe0b0', '#2f7de0', pot],
  ['#9adbb8', '#ef4f5f', scene('taksi')],
  ['#cfe6ff', '#c8323e', scene('pasport')],
  ['#ffd0dc', '#7a5fc4', scene('telefon')],
  ['#9fd8f5', '#18a566', scene('apteka')],
  ['#d3c4f7', '#7a5fc4', bell],
  ['#6fb4f5', '#ef8a1f', weather],
  ['#c8323e', '#c8323e', trophy],
].forEach(([color, ribbon, emblem], index) => {
  S[`nishon-${index + 1}`] = medal(color, ribbon, emblem);
});
