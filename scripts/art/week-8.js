import { person } from './people.js';
import {
  THREE,
  add,
  group,
  sph,
  box,
  cap,
  tor,
  tube,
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
  tick,
  mint,
  rose,
  star,
  rays,
  DIMA,
  sand,
  lilac,
  white,
  JASUR,
  NILUFAR,
  MADINA,
  crescent,
} from './scenes.js';

const PI = Math.PI;
const dark = () => mat('#2b2f3a', { rough: 0.35, clear: 0.7 });

/** Yirtma kalendar varag'i: hafta kunining qisqartmasi. Dam kunlari qizil. */
const dayPage = (text, i) => {
  const c = i > 4 ? '#ef4f5f' : '#3f8cff';
  return {
    bg: i > 4 ? rose : sky,
    spin: -0.22,
    tilt: 0.1,
    build: (g) => {
      add(g, box(1.9, 2.1, 0.12, 0.08), '#dfe6f0', [0.05, -0.06, -0.12], [0, 0, -0.03]);
      add(g, box(1.9, 2.1, 0.14, 0.1), white());
      add(g, box(1.92, 0.42, 0.2, 0.08), c, [0, 0.86, 0]);
      [-0.5, 0.5].forEach((x) => add(g, tor(0.12, 0.04), steel(), [x, 1.08, 0], [0, PI / 2, 0]));
      label(g, text, 1.7, 1.1, { fg: c, size: 0.86 }, [0, 0.08, 0.08]);
      for (let k = 0; k < 7; k++)
        add(
          g,
          sph(k === i ? 0.11 : 0.07),
          k === i ? c : '#cfd8e6',
          [-0.69 + k * 0.23, -0.74, 0.09],
          [0, 0, 0],
          [1, 1, 0.5]
        );
    },
  };
};

/** Soat: `h` va `m` millari, `draw` — qo'shimcha */
const dial = (g, h, m, c, draw) => {
  add(g, cyl(1.1, 1.1, 0.22, 0.08), c, [0, 0, 0], [PI / 2, 0, 0]);
  add(g, cyl(0.94, 0.94, 0.1, 0.04), white(), [0, 0, 0.09], [PI / 2, 0, 0]);
  draw?.(g);
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6;
    add(
      g,
      box(0.05, i % 3 ? 0.09 : 0.17, 0.04, 0.02),
      INK,
      [Math.sin(a) * 0.79, Math.cos(a) * 0.79, 0.16],
      [0, 0, -a]
    );
  }
  const hand = (a, l, r) =>
    add(
      g,
      cap(r, l),
      INK,
      [Math.sin(a) * (l / 2 + 0.02), Math.cos(a) * (l / 2 + 0.02), 0.22],
      [0, 0, -a]
    );
  hand(((h % 12) + m / 60) * (PI / 6), 0.36, 0.055);
  hand((m * PI) / 30, 0.58, 0.042);
  add(g, sph(0.09), c, [0, 0, 0.23]);
};
const alarm = (g, h, m, c) => {
  dial(g, h, m, c);
  [-1, 1].forEach((s) => {
    add(g, sph(0.33), gold(), [s * 0.72, 0.98, 0], [0, 0, 0], [1, 0.8, 0.7]);
    add(g, cap(0.08, 0.3), dark(), [s * 0.66, -1.08, 0], [0, 0, s * 0.5]);
  });
  add(g, cap(0.05, 0.2), dark(), [0, 1.2, 0]);
};
const arrow = (g, c, p, r, s = 1) =>
  add(
    g,
    poly(
      [
        [-0.5, 0.12],
        [0.02, 0.12],
        [0.02, 0.36],
        [0.5, 0],
        [0.02, -0.36],
        [0.02, -0.12],
        [-0.5, -0.12],
      ],
      0.12,
      0.04
    ),
    c,
    p,
    r,
    s
  );
/** Do'koncha: chirog'i yoniq yoki pardasi tushirilgan */
const kiosk = (open) => (g) => {
  add(g, box(2.2, 1.7, 0.9, 0.08), open ? '#ffd9a0' : '#8d93b8');
  add(g, box(2.4, 0.16, 1.1, 0.05), open ? '#c98247' : '#5a6088', [0, 0.9, 0]);
  for (let i = 0; i < 6; i++)
    add(
      g,
      box(0.39, 0.1, 0.62, 0.04),
      i % 2 ? '#fff' : open ? '#22b573' : '#ef4f5f',
      [-0.975 + i * 0.39, 0.62, 0.68],
      [0.45, 0, 0]
    );
  if (open) {
    add(g, box(0.95, 0.8, 0.06, 0.03), mat('#fff3b8', { glow: 0.55 }), [-0.45, -0.02, 0.45]);
    add(g, box(1.05, 0.08, 0.3, 0.03), '#c98247', [-0.45, -0.45, 0.52]);
    [
      [-0.7, '#ef4438'],
      [-0.45, '#ffb52e'],
      [-0.2, '#5fbf4a'],
    ].forEach(([x, c]) => add(g, sph(0.12), c, [x, -0.3, 0.55]));
    add(g, box(0.62, 1.2, 0.05, 0.03), mat('#fff3b8', { glow: 0.55 }), [0.6, -0.24, 0.44]);
    add(g, box(0.62, 1.2, 0.07, 0.03), '#2fa36b', [0.98, -0.24, 0.7], [0, -1.15, 0]);
  } else {
    for (let i = 0; i < 6; i++)
      add(g, box(0.95, 0.12, 0.06, 0.03), '#c3cad6', [-0.45, 0.32 - i * 0.14, 0.47]);
    add(g, box(0.62, 1.2, 0.06, 0.03), '#5a6088', [0.6, -0.24, 0.45]);
    add(g, box(0.3, 0.26, 0.12, 0.05), gold(), [0.6, -0.3, 0.53]);
    add(g, tor(0.1, 0.032, PI), steel(), [0.6, -0.17, 0.53]);
    add(
      g,
      crescent(0.26, 0.08, 0.04),
      mat('#ffe08a', { glow: 0.4 }),
      [0.85, 1.35, 0],
      [0, 0, 0.35]
    );
    [
      [-0.7, 1.35, 0.09],
      [0.2, 1.5, 0.07],
    ].forEach(([x, y, r]) => star(g, x, y, 0, r));
  }
};
/** Eshik: strelka ichkariga yoki tashqariga */
const gate = (g, c, inside) => {
  add(g, box(1.5, 2.1, 0.12, 0.05), '#fff', [0, 0, -0.1]);
  add(
    g,
    box(1.2, 1.85, 0.08, 0.03),
    inside ? mat('#ffe9a8', { glow: 0.4 }) : mat('#9ad4ff', { glow: 0.25 }),
    [0, -0.08, -0.03]
  );
  add(g, box(1.15, 1.85, 0.1, 0.04), c, [-0.88, -0.08, 0.42], [0, 1.05, 0]);
  add(g, sph(0.08), gold(), [-1.05, -0.1, 0.9]);
  add(g, box(2.6, 0.1, 1.5, 0.04), '#dfe6f0', [0, -1.08, 0.35]);
};
const tag = (g, c, draw) => {
  const t = group(g, [0, 0, 0], [0, 0, 0.25]);
  add(
    t,
    poly(
      [
        [-0.75, -0.95],
        [0.75, -0.95],
        [0.75, 0.55],
        [0.35, 1.05],
        [-0.35, 1.05],
        [-0.75, 0.55],
      ],
      0.14,
      0.08
    ),
    c
  );
  add(t, tor(0.14, 0.05), gold(), [0, 0.76, 0.12]);
  add(
    t,
    tube(
      [
        [0, 0.78, 0.14],
        [0.15, 1.15, 0.1],
        [-0.1, 1.4, 0],
        [0.2, 1.55, -0.1],
      ],
      0.025
    ),
    '#fff'
  );
  draw(t);
};

export const WEEK_8 = {
  ...Object.fromEntries(
    [
      'ponedelnik ПН',
      'vtornik ВТ',
      'sreda СР',
      'chetverg ЧТ',
      'pyatnitsa ПТ',
      'subbota СБ',
      'voskresene ВС',
    ].map((x, i) => {
      const [name, text] = x.split(' ');
      return [name, dayPage(text, i)];
    })
  ),
  chas: { bg: sand, spin: -0.2, tilt: 0.05, build: (g) => dial(g, 1, 0, '#3f8cff') },
  minuta: {
    bg: mint,
    spin: -0.2,
    tilt: 0.05,
    build: (g) => {
      add(g, cyl(1, 1, 0.26, 0.1), '#ef8a3c', [0, 0, 0], [PI / 2, 0, 0]);
      add(g, cyl(0.84, 0.84, 0.1, 0.04), white(), [0, 0, 0.12], [PI / 2, 0, 0]);
      add(
        g,
        new THREE.CylinderGeometry(0.7, 0.7, 0.04, 32, 1, false, 0, PI / 3),
        '#ffc79a',
        [0, 0, 0.18],
        [PI / 2, PI, 0],
        [-1, 1, 1]
      );
      for (let i = 0; i < 12; i++)
        add(g, sph(i % 3 ? 0.035 : 0.06), INK, [
          Math.sin((i * PI) / 6) * 0.72,
          Math.cos((i * PI) / 6) * 0.72,
          0.2,
        ]);
      add(g, cap(0.045, 0.56), '#ef4f5f', [0, 0.27, 0.25]);
      add(g, sph(0.09), dark(), [0, 0, 0.25]);
      add(g, cyl(0.13, 0.13, 0.26, 0.03), steel(), [0, 1.1, 0]);
      add(g, cyl(0.21, 0.21, 0.16, 0.05), dark(), [0, 1.28, 0]);
      add(g, cyl(0.1, 0.1, 0.24, 0.03), dark(), [0.76, 0.84, 0], [0, 0, -0.75]);
    },
  },
  polchasa: {
    bg: lilac,
    spin: -0.2,
    tilt: 0.05,
    build: (g) =>
      dial(g, 12, 30, '#7a5fe0', (n) =>
        add(
          n,
          new THREE.CylinderGeometry(0.9, 0.9, 0.03, 48, 1, false, 0, PI),
          '#cdbcf5',
          [0, 0, 0.145],
          [PI / 2, 0, 0]
        )
      ),
  },
  rano: {
    bg: ['#fff3d6', '#ffb79a'],
    spin: 0.35,
    tilt: 0.12,
    build: (g) => {
      const red = mat('#ef4438', { rough: 0.3, clear: 0.8 });
      add(g, sph(0.72), white(), [0, -0.25, 0], [0, 0, 0.25], [1.15, 0.95, 0.9]);
      add(g, sph(0.42), white(), [0.58, 0.62, 0]);
      add(g, cap(0.33, 0.45), white(), [0.42, 0.25, 0], [0, 0, -0.35]);
      [
        [0.42, 1.03, 0.14],
        [0.62, 1.12, 0.17],
        [0.82, 1.02, 0.13],
      ].forEach(([x, y, r]) => add(g, sph(r), red, [x, y, 0], [0, 0, 0], [1, 1.1, 0.6]));
      add(g, new THREE.ConeGeometry(0.14, 0.32, 24), '#ffb01f', [1.08, 0.6, 0], [0, 0, -PI / 2]);
      add(g, sph(0.13), red, [0.92, 0.32, 0], [0, 0, 0], [0.8, 1.3, 0.7]);
      [-1, 1].forEach((s) => add(g, sph(0.06), INK, [0.82, 0.72, s * 0.31]));
      [
        ['#1f9d74', 0.5],
        ['#3f8cff', 0.85],
        ['#ef8a3c', 1.2],
      ].forEach(([c, a]) =>
        add(
          g,
          cap(0.13, 0.65),
          c,
          [-0.75 - Math.sin(a) * 0.25, 0.05 + Math.cos(a) * 0.45, 0],
          [0, 0, a]
        )
      );
      [-1, 1].forEach((s) => {
        add(g, sph(0.36), '#f1e3cf', [-0.05, -0.2, s * 0.52], [0, 0, 0.3], [1.2, 0.8, 0.4]);
        add(g, cyl(0.05, 0.05, 0.5, 0.02), '#ffb01f', [0.05, -1.05, s * 0.22]);
        add(g, box(0.34, 0.07, 0.24, 0.03), '#ffb01f', [0.14, -1.3, s * 0.22]);
      });
      add(g, sph(0.45), mat('#ffc93a', { glow: 0.35 }), [-0.95, 0.95, -1.1]);
    },
  },
  nachalo: {
    bg: mint,
    spin: -0.25,
    tilt: 0.08,
    build: (g) => {
      add(
        g,
        cyl(1.1, 1.1, 0.26, 0.1),
        mat('#22b573', { rough: 0.25, clear: 0.9 }),
        [0, 0, 0],
        [PI / 2, 0, 0]
      );
      add(
        g,
        poly(
          [
            [-0.34, 0.52],
            [0.56, 0],
            [-0.34, -0.52],
          ],
          0.14,
          0.07
        ),
        '#fff',
        [0, 0, 0.17]
      );
    },
  },
  konets: {
    bg: sun,
    spin: -0.25,
    tilt: 0.12,
    build: (g) => {
      add(g, cyl(0.06, 0.06, 2.6, 0.03), steel(), [-0.95, 0, 0]);
      add(g, sph(0.11), gold(), [-0.95, 1.35, 0]);
      add(g, cyl(0.34, 0.4, 0.14, 0.05), dark(), [-0.95, -1.3, 0]);
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 4; j++)
          add(
            g,
            box(0.325, 0.325, 0.07, 0.015),
            (i + j) % 2 ? '#fff' : '#2b2f3a',
            [-0.72 + i * 0.31, 1.05 - j * 0.31, Math.sin(i * 0.9) * 0.1],
            [0, -Math.cos(i * 0.9) * 0.28, 0]
          );
    },
  },
  otkryto: { bg: sky, spin: -0.3, tilt: 0.16, build: kiosk(true) },
  zakryto: { bg: ['#8583d6', '#3f3d86'], spin: -0.3, tilt: 0.16, build: kiosk(false) },
  raspisanie: {
    bg: lilac,
    spin: -0.22,
    tilt: 0.08,
    build: (g) => {
      add(g, box(2.4, 2.0, 0.14, 0.08), '#c98247');
      add(g, box(2.2, 1.8, 0.1, 0.04), '#fffaf0', [0, 0, 0.06]);
      add(g, box(2.2, 0.32, 0.08, 0.03), '#7a5fe0', [0, 0.74, 0.1]);
      const colors = ['#22b573', '#3f8cff', '#ffb52e', '#ef5d87'];
      for (let r = 0; r < 4; r++) {
        add(g, sph(0.09), '#b9c3d3', [-0.88, 0.34 - r * 0.36, 0.13], [0, 0, 0], [1, 1, 0.5]);
        const w = [0.9, 0.55, 0.8, 0.6][r];
        const x = [-0.2, 0.55, 0.1, -0.35][r];
        add(g, box(w, 0.22, 0.07, 0.05), colors[r], [x, 0.34 - r * 0.36, 0.13]);
      }
    },
  },
  opazdyvat: {
    bg: rose,
    person: true,
    build: (g) => {
      const c = group(g, [0.72, 0.68, -0.5], [0, -0.2, -0.15], 0.46);
      alarm(c, 9, 20, '#ef4f5f');
      person(group(g, [-0.22, -0.25, 0.1], [0, 0.35, -0.13], 0.88), {
        ...JASUR,
        mouth: 'open',
        extra: (h) =>
          [
            [0.66, 0.45],
            [0.8, 0.22],
          ].forEach(([x, y]) =>
            add(h, sph(0.08), '#7cc8ff', [-x, y, 0.25], [0, 0, 0.6], [0.8, 1.4, 0.8])
          ),
      });
      [-0.1, -0.45, -0.8].forEach((y, i) =>
        add(g, cap(0.03, 0.3 - i * 0.04), '#fff', [-1.12, y, 0.2], [0, 0, PI / 2])
      );
    },
  },
  vovremya: {
    bg: mint,
    spin: -0.2,
    tilt: 0.05,
    build: (g) => {
      alarm(g, 9, 0, '#22b573');
      add(g, cyl(0.46, 0.46, 0.18, 0.07), '#ffb52e', [0.92, -0.72, 0.42], [PI / 2, 0, 0]);
      tick(g, '#fff', [0.91, -0.74, 0.54], 0.5);
    },
  },
  vstrecha: {
    bg: sand,
    person: true,
    build: (g) => {
      person(group(g, [-0.56, -0.22, -0.2], [0, 0.5, 0], 0.66), { ...DIMA, mouth: 'open' });
      person(group(g, [0.56, -0.26, -0.2], [0, -0.5, 0], 0.66), NILUFAR);
      const t = group(g, [0, -1.15, 0.55]);
      add(t, cyl(0.95, 0.95, 0.12, 0.05), '#c98247', [0, 0.08, 0]);
      [-0.32, 0.32].forEach((x) => {
        add(t, cyl(0.15, 0.11, 0.22, 0.04), white(), [x, 0.26, 0.1]);
        add(t, cyl(0.13, 0.13, 0.03, 0.01), '#7a4a2b', [x, 0.36, 0.1]);
      });
    },
  },
  otpusk: {
    bg: sky,
    spin: -0.2,
    tilt: 0.2,
    build: (g) => {
      add(g, cyl(1.6, 1.7, 0.2, 0.09), mat('#ffe0a0', { rough: 0.9, clear: 0 }), [0, -1.0, 0]);
      add(g, cyl(0.05, 0.05, 2.0, 0.02), '#fff', [0.35, -0.05, 0], [0, 0, -0.12]);
      for (let i = 0; i < 8; i++)
        add(
          g,
          new THREE.SphereGeometry(1.1, 16, 24, (i * PI) / 4, PI / 4, 0, PI * 0.42),
          mat(i % 2 ? '#fff' : '#ef4f5f', { rough: 0.4 }),
          [0.47, 0.35, 0],
          [0, 0, -0.12],
          [1, 0.62, 1]
        );
      add(g, sph(0.07), gold(), [0.56, 1.07, 0]);
      const c = group(g, [-0.75, -0.55, 0.5], [0, 0.35, 0]);
      add(c, box(0.85, 0.65, 0.34, 0.1), '#3f8cff');
      [-0.25, 0.25].forEach((x) => add(c, box(0.08, 0.67, 0.36, 0.03), '#2f6fd6', [x, 0, 0]));
      add(c, tor(0.15, 0.04, PI), dark(), [0, 0.32, 0]);
      add(g, sph(0.27), '#fff', [0.75, -0.65, 0.75]);
      add(g, sph(0.273, 0, PI), '#ffb52e', [0.75, -0.65, 0.75], [0, 0, 0.5]);
    },
  },
  prazdnik: {
    bg: lilac,
    spin: -0.2,
    tilt: 0.14,
    build: (g) => {
      add(g, box(1.1, 0.8, 0.9, 0.06), '#ef5d87', [0, -0.85, 0]);
      add(g, box(1.2, 0.2, 1.0, 0.05), '#ff86a8', [0, -0.42, 0]);
      add(g, box(0.2, 1.0, 1.03, 0.03), gold(), [0, -0.82, 0]);
      [-1, 1].forEach((s) =>
        add(g, tor(0.15, 0.055), gold(), [s * 0.17, -0.22, 0], [0, 0.4 * s, 0])
      );
      [
        [-0.75, 0.75, '#3f8cff', 0.44],
        [0.05, 1.15, '#ffb52e', 0.48],
        [0.8, 0.7, '#22b573', 0.44],
      ].forEach(([x, y, c, r]) => {
        add(g, sph(r), mat(c, { rough: 0.15, clear: 1 }), [x, y, -0.1], [0, 0, 0], [1, 1.15, 1]);
        add(
          g,
          tube(
            [
              [x, y - r * 1.15, -0.1],
              [x * 0.7, 0.1, 0],
              [0, -0.3, 0],
            ],
            0.018
          ),
          '#fff'
        );
      });
    },
  },
  zanyat: P(sand, {
    ...DIMA,
    front: (g) => {
      [-1, 1].forEach((s) => {
        const n = group(g, [s * 0.6, -1.0, 0.6]);
        for (let i = 0; i < 5 - (s > 0 ? 1 : 0); i++)
          add(
            n,
            box(0.6, 0.1, 0.42, 0.02),
            ['#fffaf0', '#cfe3ff', '#ffe3a8', '#fffaf0', '#ffc9d6'][i],
            [i % 2 ? 0.03 : -0.02, i * 0.12 - 0.15, 0],
            [0, i % 2 ? 0.12 : -0.08, 0]
          );
      });
    },
  }),
  vmeste: {
    bg: mint,
    person: true,
    build: (g) => {
      person(group(g, [0, 0.02, -0.55], [0, 0, 0], 0.62), { ...DIMA, mouth: 'open' });
      person(group(g, [-0.62, -0.42, 0], [0, 0.2, 0.06], 0.62), { ...MADINA, mouth: 'open' });
      person(group(g, [0.62, -0.42, 0], [0, -0.2, -0.06], 0.62), { ...JASUR, mouth: 'open' });
    },
  },
  obyavlenie: {
    bg: sand,
    spin: -0.2,
    tilt: 0.06,
    build: (g) => {
      add(g, box(2.4, 2.1, 0.14, 0.08), '#a9652f');
      add(g, box(2.2, 1.9, 0.08, 0.03), mat('#e2b075', { rough: 0.9, clear: 0 }), [0, 0, 0.06]);
      const p = group(g, [0, -0.02, 0.14], [0, 0, -0.05]);
      add(p, box(1.25, 1.5, 0.04, 0.02), '#fffdf6');
      add(p, box(0.95, 0.22, 0.03, 0.02), '#ef4f5f', [0, 0.45, 0.03]);
      [0.12, -0.08, -0.28, -0.48].forEach((y, i) =>
        add(p, box(i === 3 ? 0.6 : 0.95, 0.07, 0.02, 0.01), '#a8b2c2', [
          i === 3 ? -0.17 : 0,
          y,
          0.03,
        ])
      );
      add(p, sph(0.11), '#3f8cff', [0, 0.7, 0.1]);
      add(g, box(0.4, 0.4, 0.03, 0.01), '#ffe36b', [-0.85, 0.5, 0.13], [0, 0, 0.15]);
      add(g, box(0.4, 0.4, 0.03, 0.01), '#a8e6c3', [0.87, -0.5, 0.13], [0, 0, -0.12]);
    },
  },
  vnimanie: {
    bg: sun,
    spin: -0.2,
    tilt: 0.05,
    build: (g) => {
      add(
        g,
        poly(
          [
            [-1.05, -0.8],
            [1.05, -0.8],
            [0, 1.0],
          ],
          0.2,
          0.16
        ),
        '#2b2f3a'
      );
      add(
        g,
        poly(
          [
            [-0.88, -0.7],
            [0.88, -0.7],
            [0, 0.8],
          ],
          0.2,
          0.1
        ),
        mat('#ffc62e', { rough: 0.25, clear: 0.9 }),
        [0, 0, 0.1]
      );
      add(g, cap(0.115, 0.46), '#2b2f3a', [0, 0.02, 0.32], [0, 0, 0], [1, 1, 0.5]);
      add(g, sph(0.13), '#2b2f3a', [0, -0.5, 0.32], [0, 0, 0], [1, 1, 0.5]);
    },
  },
  vkhod: {
    bg: mint,
    spin: -0.35,
    tilt: 0.14,
    build: (g) => {
      gate(g, '#22a06b', true);
      arrow(g, '#22b573', [0.55, -0.35, 0.75], [0, 2.75, 0], 1.45);
    },
  },
  vykhod: {
    bg: sky,
    spin: -0.35,
    tilt: 0.14,
    build: (g) => {
      gate(g, '#3f8cff', false);
      arrow(g, '#ef4f5f', [0.55, -0.35, 0.75], [0, 2.75 - PI, 0], 1.45);
    },
  },
  ostorozhno: {
    bg: sky,
    tilt: 0.16,
    build: (g) => {
      const o = mat('#ff7a2b', { rough: 0.3, clear: 0.8 });
      add(g, box(1.7, 0.16, 1.7, 0.07), o, [0, -1.0, 0]);
      const at = (y) => 0.62 - ((y + 0.92) / 1.9) * 0.5;
      [
        [-0.92, -0.35, 0],
        [-0.35, 0, 1],
        [0, 0.4, 0],
        [0.4, 0.68, 1],
        [0.68, 0.98, 0],
      ].forEach(([a, b, w]) =>
        add(g, cyl(at(b), at(a), b - a, 0.01), w ? '#fff' : o, [0, (a + b) / 2, 0])
      );
      add(g, sph(at(0.98)), o, [0, 0.98, 0], [0, 0, 0], [1, 0.5, 1]);
    },
  },
  besplatno: {
    bg: mint,
    spin: -0.2,
    tilt: 0.06,
    build: (g) =>
      tag(g, mat('#22b573', { rough: 0.3, clear: 0.8 }), (t) =>
        label(t, '0', 1.3, 1.2, { size: 0.95 }, [0, -0.18, 0.16])
      ),
  },
  platno: {
    bg: sun,
    spin: -0.2,
    tilt: 0.06,
    build: (g) => {
      tag(g, mat('#ef8a3c', { rough: 0.3, clear: 0.8 }), (t) => {
        add(t, cyl(0.46, 0.46, 0.12, 0.05), gold(), [0, -0.2, 0.2], [PI / 2, 0, 0]);
        add(t, tor(0.36, 0.035), '#d98a12', [0, -0.2, 0.28]);
        label(t, '$', 0.6, 0.6, { fg: '#b46a08', size: 0.9 }, [0, -0.2, 0.29]);
      });
      [0, 1, 2].forEach((i) =>
        add(g, cyl(0.3, 0.3, 0.12, 0.04), gold(), [0.95, -0.98 + i * 0.13, 0.45])
      );
    },
  },
  zapreshcheno: {
    bg: rose,
    spin: -0.2,
    tilt: 0.05,
    build: (g) => {
      const r = mat('#e8283f', { rough: 0.25, clear: 0.9 });
      add(g, cyl(1.0, 1.0, 0.2, 0.06), white(), [0, 0, 0], [PI / 2, 0, 0]);
      add(g, box(0.95, 0.2, 0.1, 0.04), '#fff6ea', [0.1, -0.12, 0.14]);
      add(g, box(0.3, 0.21, 0.11, 0.04), '#ef9a3c', [-0.45, -0.12, 0.14]);
      add(
        g,
        sph(0.11),
        mat('#ff6a2b', { glow: 0.6 }),
        [0.6, -0.12, 0.14],
        [0, 0, 0],
        [0.6, 1, 0.6]
      );
      add(
        g,
        tube(
          [
            [0.6, 0.05, 0.14],
            [0.68, 0.2, 0.14],
            [0.52, 0.36, 0.14],
            [0.62, 0.55, 0.14],
          ],
          0.035
        ),
        '#a8b2c2'
      );
      add(g, tor(0.98, 0.17), r);
      add(g, box(0.2, 1.9, 0.14, 0.06), r, [0, 0, 0.24], [0, 0, PI / 4]);
    },
  },
  kruglosutochno: {
    bg: ['#ffe7a8', '#4b4aa0'],
    spin: -0.15,
    tilt: 0.05,
    build: (g) => {
      add(g, cyl(0.95, 0.95, 0.18, 0.07), '#2f3a7a', [0, 0, 0], [PI / 2, 0, 0]);
      label(g, '24', 1.4, 1.0, { size: 0.9 }, [0, 0, 0.11]);
      add(g, tor(1.12, 0.09, PI * 0.8), gold(), [0, 0, 0], [0, 0, PI * 0.1]);
      add(g, tor(1.12, 0.09, PI * 0.8), '#8f8fe0', [0, 0, 0], [0, 0, PI * 1.1]);
      const n = group(g, [-1.12, 0.05, 0.1], [0, 0, 0], 0.42);
      add(n, sph(0.52), mat('#ffcf33', { glow: 0.4 }));
      rays(n, 0, 0.8, 0, PI * 2 - PI / 5, 9);
      add(
        g,
        crescent(0.3, 0.1, 0.05),
        mat('#fff0b8', { glow: 0.35 }),
        [1.12, 0, 0.12],
        [0, 0, 0.35]
      );
    },
  },
  parikmakherskaya: {
    bg: lilac,
    spin: -0.15,
    tilt: 0.1,
    build: (g) => {
      [-1, 1].forEach((s) => {
        const b = group(g, [-0.3, 0.1, s * 0.04], [0, 0, s * 0.28]);
        add(
          b,
          poly(
            [
              [-0.1, 0],
              [0.1, 0],
              [s * -0.03, 1.25],
            ],
            0.05,
            0.025
          ),
          steel()
        );
        add(b, cap(0.06, 0.35), '#ef5d87', [0, -0.25, 0]);
        add(b, tor(0.24, 0.08), '#ef5d87', [s * 0.06, -0.72, 0]);
      });
      add(g, sph(0.09), gold(), [-0.3, 0.12, 0.1]);
      const c = group(g, [0.85, 0.05, 0], [0, 0, -0.12]);
      add(c, box(0.2, 2.0, 0.14, 0.06), '#3f8cff');
      for (let i = 0; i < 14; i++)
        add(c, box(0.36, 0.07, 0.08, 0.03), '#3f8cff', [-0.24, -0.88 + i * 0.135, 0]);
    },
  },
};
