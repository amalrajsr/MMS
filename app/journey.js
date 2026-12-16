import {
  views,
  beats,
  waypoints,
  clamp,
  camera,
  ease,
  visibility,
  end,
} from "./timeline.mjs";
export { views, waypoints };
function show(node, visible) {
  if (node.hidden === visible) node.hidden = !visible;
}
function paintText(node, p, span, move) {
  const { alpha, offset } = visibility(p, span);
  show(node, alpha > 0);
  const inert = alpha < 0.35;
  if (node.inert !== inert) node.inert = inert;
  if (alpha === 0) return;
  node.style.opacity = alpha;
  if (move) node.style.transform = "translate3d(0," + offset + "px,0)";
}

export function startJourney(root) {
  const stage = root.querySelector(".stage"),
    header = document.querySelector("header");
  const scene = [...stage.querySelectorAll(".view")];
  const text = [...stage.querySelectorAll(".beat")];
  const loc = [...stage.querySelectorAll(".location")];
  const details = text.map((el) => [
    ...el.querySelectorAll(
      ".facts>div, .moment figure, .moment p, .moment button",
    ),
  ]);
  const [fog, sail, shadow, deep, descend] = [
    ".haze",
    ".sail",
    ".shadow",
    ".deep",
    ".descend",
  ].map((k) => stage.querySelector(k));
  const below = [...document.querySelectorAll(".reveal")];
  const still = matchMedia(
    "(prefers-reduced-motion: reduce), (max-height: 500px), (max-width: 359px) and (max-height: 660px)",
  );
  const fine = matchMedia("(pointer:fine)");
  let travel = 1,
    frame = 0,
    progress = null,
    stamp = 0,
    dirty = true;
  function draw(p) {
    scene.forEach((el, i) => {
      const cam = camera(p, i);
      show(el, !!cam);
      if (!cam) return;
      const { enter, scale } = cam;
      el.firstElementChild.style.transform = "scale(" + scale + ")";
      // The river, wake and waterline enter from below through a feathered mask.
      if (i === 3 || i === 4 || i === 7) {
        el.style.maskPosition = "50% " + enter * 100 + "%";
      } else if (i === 5) {
        // Track the sail's leading edge as it passes over the wheel.
        el.style.maskPosition = enter * 100 + "% 50%";
      } else el.style.opacity = enter;
    });
    const vapor = ease(16, 20, p) * (1 - ease(21, 26, p));
    fog.style.opacity = 0.46 * vapor;
    const sweep = ease(51, 57, p);
    show(sail, sweep > 0 && sweep < 1);
    sail.style.transform =
      "translate3d(" + (116 - sweep * 232) + "vw,0,0) skewX(17deg)";
    sail.style.opacity = ease(0, 0.29, sweep) * (1 - ease(0.71, 1, sweep));
    deep.style.opacity = ease(89.7, end, p);
    text.forEach((el, i) => {
      paintText(el, p, beats[i], true);
      if (el.hidden) return;
      details[i].forEach((child, k) => {
        const a = beats[i][0] + 0.26 + k * 0.22;
        const amount = ease(a, a + 1.45, p);
        child.style.opacity = amount;
        child.style.transform = "translate3d(0," + (1 - amount) * 22 + "px,0)";
        if (child.tagName === "BUTTON") {
          const disabled = amount < 0.52;
          if (child.disabled !== disabled) child.disabled = disabled;
        }
      });
    });
    let density = 0;
    loc.forEach((el, i) => {
      paintText(el, p, waypoints[i].span, false);
      density = Math.max(density, visibility(p, waypoints[i].span).alpha);
    });
    shadow.style.opacity = 0.14 + density * 0.86;
    paintText(descend, p, beats[0], false);
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function paint(time) {
    frame = 0;
    const top = root.getBoundingClientRect().top;
    const target = end * clamp(-top / travel);
    const boxes =
      top > -travel + innerHeight
        ? []
        : below.map((el) => el.getBoundingClientRect().top);
    header.classList.toggle(
      "solid",
      still.matches ? top < -40 : top < -travel + 30,
    );
    if (still.matches) return;
    // Light filtering for discrete mouse-wheel steps. Never round to a chapter.
    const dt = Math.min(40, time - stamp);
    stamp = time;
    const direct =
      !fine.matches ||
      progress === null ||
      Math.abs(target - progress) > 2.85 ||
      dirty;
    const next = direct
      ? target
      : target + (progress - target) * Math.exp(-dt / 42);
    const previous = progress;
    progress = Math.abs(next - target) < 0.004 ? target : next;
    if (previous !== progress || dirty) draw(progress);
    dirty = false;
    below.forEach((el, i) => {
      // Use the outer element for layout reads, translate only its contents.
      const a = boxes.length
        ? ease(innerHeight * 1.04, innerHeight * 0.71, boxes[i])
        : 0;
      if (el.style.getPropertyValue("--reveal") !== String(a))
        el.style.setProperty("--reveal", a);
    });
    if (progress !== target) queue();
  }
  function measure() {
    root.classList.toggle("linear", still.matches);
    root.classList.add("ready");
    if (still.matches) {
      for (const el of [...text, ...details.flat()]) {
        el.hidden = false;
        el.inert = false;
        el.style.removeProperty("transform");
        el.style.removeProperty("opacity");
        if (el.tagName === "BUTTON") el.disabled = false;
      }
      below.forEach((el) => el.style.setProperty("--reveal", 1));
    }
    travel = Math.max(1, root.offsetHeight - stage.offsetHeight);
    progress = null;
    dirty = true;
    queue();
  }
  const events = [
    [window, "resize", measure],
    [window, "scroll", queue],
    [window, "pageshow", measure],
    [still, "change", measure],
  ];
  events.forEach(([el, event, fn]) =>
    el.addEventListener(event, fn, { passive: true }),
  );
  measure();
  return () => {
    cancelAnimationFrame(frame);
    events.forEach(([el, event, fn]) => el.removeEventListener(event, fn));
  };
}
