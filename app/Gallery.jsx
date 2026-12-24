import { useEffect, useRef, useState } from "react";
import { image } from "./adventures";

const SPEED = 32; // CSS pixels per second

function useDrift(strip, paused, dragged) {
  const suspended = useRef(paused);
  const update = useRef(null);
  useEffect(() => {
    suspended.current = paused;
    update.current?.();
  }, [paused]);

  useEffect(() => {
    const viewport = strip.current;
    const track = viewport.firstElementChild;
    const original = track.firstElementChild;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const supportsHover = matchMedia("(any-hover: hover)");
    let width,
      limit,
      lead,
      cycle,
      cards,
      moving,
      visible = false,
      hovered = false,
      keyboard = false;
    let position = 0,
      velocity = 0,
      frame = 0,
      previous = 0,
      drag = null;

    function paint() {
      // Leave the initial gutter behind once the first set has passed.
      // Rebase at identical card positions to keep the loop seamless.
      if (moving) {
        if (position >= cycle + lead || position < 0)
          position = lead + ((((position - lead) % cycle) + cycle) % cycle);
      } else {
        position = Math.max(0, Math.min(position, limit));
      }
      track.style.transform = "translate3d(" + -position + "px,0,0)";
      for (const { img, center, size } of cards) {
        const offset = center - position - width / 2;
        if (Math.abs(offset) > (width + size) / 2 + 2) continue;
        const shift = reduced.matches ? 0 : (-12 * offset) / (width + size);
        img.style.transform = "translate3d(" + shift + "%,0,0)";
      }
    }

    function tick(now) {
      frame = 0;
      const seconds = Math.min(0.05, (now - previous) / 1000);
      previous = now;
      if (suspended.current || keyboard || hovered) return;
      const speed = velocity || SPEED;
      position += speed * seconds;
      velocity *= Math.exp(-seconds * 5);
      if (Math.abs(velocity) < 12) velocity = 0;
      paint();
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (!moving || !visible || document.hidden || drag) return;
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function measure() {
      width = viewport.clientWidth;
      cycle = original.getBoundingClientRect().width;
      const overflow = cycle > width;
      viewport.dataset.scrollable = overflow;
      moving = overflow && !reduced.matches;
      viewport.dataset.loop = moving;
      viewport.parentElement.dataset.scrollable = overflow;
      if (!overflow) position = 0;
      const origin = viewport.getBoundingClientRect().left;
      track.style.transform = "none";
      lead = original.getBoundingClientRect().left - origin;
      limit = overflow ? cycle + lead * 2 - width : 0;
      cards = [...track.querySelectorAll("img")].map((img) => {
        const rect = img.parentElement.getBoundingClientRect();
        return {
          img,
          center: rect.left - origin + rect.width / 2,
          size: rect.width,
        };
      });
      paint();
      sync();
    }

    function hover(e) {
      if (e.pointerType !== "mouse" || !supportsHover.matches) return;
      hovered = e.type === "pointerenter";
      if (hovered) velocity = 0;
      sync();
    }
    function down(e) {
      if (!e.isPrimary || e.button !== 0 || !limit) return;
      dragged.current = false;
      velocity = 0;
      drag = { x: e.clientX, time: e.timeStamp };
      sync();
    }
    function move(e) {
      if (!drag || !e.isPrimary) return;
      const dx = drag.x - e.clientX;
      if (!dragged.current && Math.abs(dx) < 6) return;
      if (!dragged.current) viewport.setPointerCapture(e.pointerId);
      dragged.current = true;
      position += dx;
      velocity = Math.max(
        -1800,
        Math.min(1800, (dx * 1000) / Math.max(8, e.timeStamp - drag.time)),
      );
      drag = { x: e.clientX, time: e.timeStamp };
      paint();
    }
    function end(e) {
      if (!drag || !e.isPrimary) return;
      if (e.type === "pointercancel" || e.timeStamp - drag.time > 90 || hovered)
        velocity = 0;
      drag = null;
      sync();
    }
    function wheel(e) {
      if (!limit || Math.abs(e.deltaX) <= Math.abs(e.deltaY) || e.ctrlKey)
        return;
      e.preventDefault();
      position += e.deltaX;
      paint();
    }
    function focus(e) {
      keyboard = e.type === "focusin" && e.target.matches(":focus-visible");
      if (keyboard) {
        velocity = 0;
        const card = e.target.getBoundingClientRect();
        const bounds = viewport.getBoundingClientRect();
        if (card.left < bounds.left || card.right > bounds.right) {
          position = Math.max(
            0,
            position + card.left - bounds.left - (width - card.width) / 2,
          );
          paint();
        }
      }
      sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const size = new ResizeObserver(measure);
    observer.observe(viewport);
    size.observe(viewport);
    size.observe(original);
    const events = [
      [viewport, "pointerenter", hover],
      [viewport, "pointerleave", hover],
      [viewport, "pointerdown", down],
      [viewport, "pointermove", move],
      [window, "pointerup", end],
      [window, "pointercancel", end],
      [viewport, "wheel", wheel],
      [viewport, "focusin", focus],
      [viewport, "focusout", focus],
      [reduced, "change", measure],
      [document, "visibilitychange", sync],
    ];
    events.forEach(([el, name, fn]) => el.addEventListener(name, fn));
    update.current = sync;
    measure();
    return () => {
      update.current = null;
      observer.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      events.forEach(([el, name, fn]) => el.removeEventListener(name, fn));
    };
  }, [strip, dragged]);
}

export default function Gallery({ results, show, dialogOpen }) {
  const strip = useRef(null);
  const dragged = useRef(false);
  const [paused, setPaused] = useState(false);
  useDrift(strip, paused || dialogOpen, dragged);
  return (
    <div className="trip-gallery">
      <div
        className="strip"
        ref={strip}
        role="group"
        aria-label="Explore destinations"
      >
        <div className="gallery-track">
          {[false, true].map((copy) => (
            <div
              key={String(copy)}
              className="trip-set"
              aria-hidden={copy || undefined}
            >
              {results.map((trip) => (
                <button
                  key={trip.id}
                  className="destination"
                  tabIndex={copy ? -1 : 0}
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    if (!dragged.current || e.detail === 0) show(trip);
                  }}
                >
                  <img
                    draggable="false"
                    loading="lazy"
                    alt=""
                    src={image(trip.id)}
                  />
                  <span className="place">{trip.area}</span>
                  <span className="caption">
                    <small>
                      {trip.days} &nbsp; / &nbsp; Level {trip.level}
                    </small>
                    <span className="name">{trip.name}</span>
                    <span className="rate">
                      From {trip.price}
                      <span aria-hidden="true">↗</span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="glide-hint">
        <span>Drag to explore</span>
        <span>Swipe to explore</span>
        <i />
        <button
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play gallery" : "Pause gallery"}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16">
            <path
              d={paused ? "M4 2L14 8 4 14Z" : "M4 2h2.5v12H4zM10 2h2.5v12H10z"}
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
