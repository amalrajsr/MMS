// All ranges are positions on a single scroll axis. No timer advances it.
export const end = 94;
export const views = [
  {
    name: "annapurna",
    focus: "84% 54%",
    color: "#f7e0aa",
    from: 0,
    to: 21,
    origin: "52% 79%",
    z: [1, 1.04, 1.1, 1.29],
  },
  {
    name: "mist",
    focus: "40% 50%",
    from: 16,
    to: 27,
    origin: "38% 78%",
    z: [1, 1.04, 1.12, 1.18],
  },
  {
    name: "meghalaya",
    focus: "74% 48%",
    color: "#d4eba8",
    from: 21,
    to: 44,
    origin: "64% 83%",
    z: [1, 1.04, 1.1, 1.48],
  },
  {
    name: "river",
    focus: "71% 55%",
    from: 39,
    to: 50,
    origin: "68% 83%",
    z: [1.02, 1.065, 1.16, 1.47],
  },
  {
    name: "phuket",
    focus: "66% 49%",
    color: "#91e7da",
    from: 44,
    to: 57,
    origin: "67% 40%",
    z: [1, 1.02, 1.08, 2.08],
  },
  {
    name: "helm",
    focus: "68% 43%",
    color: "#b3e4f2",
    from: 51,
    to: 72,
    origin: "33% 82%",
    z: [1, 1.045, 1.12, 1.24],
  },
  {
    name: "waterline",
    focus: "59% 48%",
    from: 67,
    to: 79,
    origin: "63% 97%",
    z: [1, 1.04, 1.1, 2.17],
  },
  {
    name: "andaman",
    focus: "77% 46%",
    color: "#85e5f1",
    from: 72,
    to: end,
    origin: "74% 86%",
    z: [1, 1.04, 1.13, 1.31],
  },
];
// Text appears only in the quieter stretches. The labels persist across story changes.
export const beats = [
  [-3, 5.3],
  [4.45, 11.55],
  [10.7, 18.6],
  [23.6, 32.5],
  [31.65, 40.1],
  [46.7, 53.7],
  [54.7, 61.5],
  [60.65, 68.5],
  [75.4, 83.4],
  [82.55, 91.4],
];
export const waypoints = [
  {
    view: 0,
    span: [-3, 18.6],
    label: "Annapurna Base Camp  /  Nepal",
    info: "28.5° N   83.9° E   /   4,130 m",
  },
  {
    view: 2,
    span: [23.6, 40.1],
    label: "Padu  /  Meghalaya",
    info: "Living root bridge  /  6 days",
  },
  {
    view: 4,
    span: [46.7, 68.5],
    label: "Phuket  /  Thailand",
    info: "7.9° N   98.3° E   /   Sea level",
  },
  {
    view: 7,
    span: [75.4, 91.4],
    label: "Havelock  /  Andaman Islands",
    info: "12.0° N   93.0° E   /   Open water diving",
  },
];
export const clamp = (x) => Math.min(1, Math.max(0, x));
export const ease = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export function visibility(p, [start, stop]) {
  const enter = ease(start, start + 2.1, p),
    exit = ease(stop - 2.15, stop, p);
  return { alpha: enter * (1 - exit), offset: (1 - enter - exit) * 48 };
}
export function camera(p, i) {
  const v = views[i];
  if (p < v.from || p > v.to || (p === v.to && i < views.length - 1)) return null;
  const enter = i ? ease(v.from, views[i - 1].to, p) : 1;
  const exit =
    i < views.length - 1 ? ease(views[i + 1].from, v.to, p) : ease(89, 94, p);
  const t = clamp((p - v.from) / (v.to - v.from)),
    [a, b, c, d] = v.z;
  const scale = a + (b - a) * enter + (c - b) * t + (d - c) * exit;
  return { enter, exit, scale };
}
