// One axis for native scrolling, keyboard navigation and the chapter rail.
export const end = 94;
export const views = [
  { name: "annapurna", focus: "84% 54%", origin: "60% 75%", from: 0, to: 22 },
  { name: "mist", focus: "40% 50%", origin: "38% 78%", from: 16, to: 27 },
  { name: "meghalaya", focus: "74% 48%", origin: "64% 83%", from: 22, to: 45 },
  { name: "river", focus: "71% 55%", origin: "68% 83%", from: 39, to: 50 },
  { name: "phuket", focus: "66% 49%", origin: "67% 40%", from: 45, to: 60 },
  { name: "helm", focus: "68% 43%", origin: "33% 82%", from: 54, to: 73 },
  { name: "waterline", focus: "59% 48%", origin: "63% 97%", from: 67, to: 78 },
  { name: "andaman", focus: "77% 46%", origin: "74% 86%", from: 73, to: end },
];

export const beats = [
  [-3, 10],
  [9, 21],
  [22, 44],
  [45, 72],
  [73, end + 3],
];

export const waypoints = [
  {
    view: 0,
    start: 0,
    target: 14,
    name: "Annapurna Base Camp",
    shortName: "Annapurna",
    altitude: "4,130 m",
    title: "Above the",
    em: "clouds.",
    color: "#ffe2a0",
    copy: "Climb through Gurung villages and bamboo forests. Watch the first light reach the peaks from Annapurna Base Camp.",
  },
  {
    view: 2,
    start: 21,
    target: 32,
    name: "Meghalaya",
    altitude: "Forest",
    title: "Follow",
    em: "the roots.",
    color: "#e1f6b2",
    copy: "In Padu, the bridge under your feet is alive. Cross the stream on woven roots, then follow the trail to Phe Phe Falls.",
  },
  {
    view: 4,
    start: 44,
    target: 51,
    name: "Phuket",
    altitude: "Sea level",
    title: "Your turn",
    em: "at the helm.",
    color: "#a4f0de",
    copy: "Wake at anchor off Phuket. With your skipper beside you, feel the wind catch the sail as you take the wheel.",
  },
  {
    view: 7,
    start: 72,
    target: 81,
    name: "Andaman",
    altitude: "Below sea level",
    title: "One breath",
    em: "at a time.",
    color: "#9beafa",
    copy: "Learn to dive in the Andaman Islands. There’s a moment when you stop watching the bubbles and notice the fish all around you.",
  },
];

export const clamp = (x) => Math.min(1, Math.max(0, x));
export const ease = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export function visibility(p, [start, stop]) {
  const enter = ease(start, start + 2.6, p);
  const exit = ease(stop - 2.6, stop, p);
  return { alpha: enter * (1 - exit), offset: (1 - enter - exit) * 24 };
}
export function camera(p, i) {
  const v = views[i];
  if (p < v.from || p > v.to || (p === v.to && i < views.length - 1))
    return null;
  const enter = i ? ease(v.from, views[i - 1].to, p) : 1;
  const exit =
    i < views.length - 1 ? ease(views[i + 1].from, v.to, p) : ease(89, end, p);
  const t = clamp((p - v.from) / (v.to - v.from));
  return { enter, scale: 1 + 0.1 * t + 0.13 * exit };
}
export function chapterAt(p) {
  return waypoints.findLastIndex((w) => w.start <= p);
}
