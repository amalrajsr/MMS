import { markJourney } from "./metrics";
import {
  views,
  beats,
  waypoints,
  clamp,
  camera,
  ease,
  visibility,
  end,
  chapterAt,
} from "./timeline.mjs";

export function startJourney(root) {
  const stage = root.querySelector(".stage");
  const header = document.querySelector("header");
  const scenes = [...stage.querySelectorAll(".view")];
  const text = [...stage.querySelectorAll(".beat")];
  const stops = [...stage.querySelectorAll(".stop")];
  const hint = stage.querySelector(".descend");
  const route = stage.querySelector(".route");
  const still = matchMedia(
    "(prefers-reduced-motion: reduce), (max-height: 500px), (max-width: 359px) and (max-height: 660px)",
  );
  const fine = matchMedia("(pointer:fine)");
  let travel,
    frame = 0,
    progress,
    stamp = 0,
    active = 0,
    linear,
    repaint = true;

  const mist = stage.querySelector(".mist");
  const reef = stage.querySelector(".andaman");
  function load(i) {
    const img = scenes[i].firstElementChild;
    if (!img.hasAttribute("src")) img.src = img.dataset.src;
    return img;
  }

  function paintScene(p) {
    // Start the next transition before it enters the viewport. Keep the
    // last painted scene while a fast jump waits for its destination.
    let ready = false;
    for (const [i, view] of views.entries()) {
      if (view.from > p + 13 || view.to < p - 5) continue;
      const img = load(i);
      if (camera(p, i)?.enter === 1 && img.naturalWidth) ready = true;
    }
    if (!ready) return;
    scenes.forEach((el, i) => {
      const cam = camera(p, i);
      const img = el.firstElementChild;
      el.hidden = !cam || !img.naturalWidth;
      if (el.hidden) return;
      const { enter, scale } = cam;
      img.style.transform = "scale(" + scale + ")";
      if (el.classList.contains("rise")) {
        el.style.maskPosition = "50% " + enter * 100 + "%";
      } else {
        el.style.opacity = enter;
      }
    });
  }

  function draw(p) {
    paintScene(p);
    const current = chapterAt(p);
    if (current !== active || repaint) {
      active = current;
      stage.style.setProperty("--accent", waypoints[active].color);
      stops.forEach((el, i) => {
        if (i === active) el.setAttribute("aria-current", "step");
        else el.removeAttribute("aria-current");
      });
    }
    const start = waypoints[active].start;
    const finish = waypoints[active + 1]?.start ?? end;
    route.style.setProperty(
      "--progress",
      (active + (p - start) / (finish - start)) / waypoints.length,
    );
    mist.style.setProperty("--drift", ease(16, 27, p));
    reef.style.setProperty("--light", ease(73, end, p));
    text.forEach((el, i) => {
      const { alpha, offset } = visibility(p, beats[i]);
      el.hidden = alpha === 0;
      el.inert = alpha < 0.35;
      if (alpha === 0) return;
      el.style.opacity = alpha;
      el.style.transform = "translate3d(0," + offset + "px,0)";
    });
    hint.hidden = p > 8;
  }

  function queue() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function invalidate() {
    repaint = true;
    queue();
  }
  function paint(time) {
    frame = 0;
    const top = root.getBoundingClientRect().top;
    header.classList.toggle("solid", linear ? top < -40 : top < -travel + 30);
    if (linear) return;
    const target = end * clamp(-top / travel);
    if (!repaint && progress === target) return;
    const dt = Math.min(40, time - stamp);
    stamp = time;
    const direct =
      !fine.matches || progress == null || Math.abs(target - progress) > 5;
    const next = direct
      ? target
      : target + (progress - target) * Math.exp(-dt / 40);
    progress = Math.abs(next - target) < 0.004 ? target : next;
    draw(progress);
    repaint = false;
    if (progress !== target) queue();
  }
  function measure() {
    linear = still.matches;
    root.classList.toggle("linear", linear);
    root.classList.add("ready");
    if (linear) {
      text.forEach((el) => {
        el.hidden = el.inert = false;
        el.style.removeProperty("transform");
        el.style.removeProperty("opacity");
      });
    }
    travel = Math.max(1, root.offsetHeight - stage.offsetHeight);
    progress = null;
    invalidate();
  }
  function navigate(e) {
    const btn = e.target.closest("button[data-point]");
    if (!btn) return;
    const { view, target, name } = waypoints[Number(btn.dataset.point)];
    load(view);
    markJourney("chapter-select", { chapter: name });
    const y =
      root.getBoundingClientRect().top + scrollY + (target / end) * travel;
    // Avoid playing intervening chapters when someone chooses a distant stop.
    const jump = Math.abs(y - scrollY) > innerHeight * 1.5;
    window.scrollTo({ top: y, behavior: jump ? "instant" : "smooth" });
    if (jump)
      stage
        .querySelector(".scenery")
        .animate([{ opacity: 0.48 }, { opacity: 1 }], 320);
  }
  const events = [
    [window, "resize", measure],
    [window, "scroll", queue],
    [window, "pageshow", measure],
    [still, "change", measure],
    [stage, "click", navigate],
    ...scenes.map((el) => [el.firstElementChild, "load", invalidate]),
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
