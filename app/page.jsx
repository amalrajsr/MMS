"use client";

import { useEffect, useRef, useState } from "react";
import { markJourney } from "./metrics";
import { trips, base, image } from "./adventures";
import { startJourney } from "./journey";
import { views, waypoints } from "./timeline.mjs";
import { Finder, Departures, TripDialog } from "./planning";

function Mark() {
  return (
    <a className="brand" href="#summit" aria-label="Mountain Meets Sea home">
      <span className="seal">
        <img src="/images/mark.png" alt="" />
      </span>
      <span>
        Mountain
        <br />
        Meets Sea
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    function close(e) {
      if (e.key === "Escape") {
        toggle.current.focus();
        setOpen(false);
      } else if (e.type === "scroll") setOpen(false);
    }
    window.addEventListener("keydown", close);
    window.addEventListener("scroll", close, { passive: true });
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("scroll", close);
    };
  }, [open]);
  return (
    <header
      data-open={open}
      onClick={(e) => {
        if (e.target.closest("a")) setOpen(false);
      }}
    >
      <div className="nav">
        <Mark />
        <a className="quick" href="#trips">
          Trips
        </a>
        <button
          ref={toggle}
          className="burger"
          aria-expanded={open}
          aria-controls="navmenu"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <i />
          <i />
        </button>
        <nav aria-label="Main" id="navmenu">
          <a href="#trips">Trips</a>
          <a href="#departures">Departures</a>
          <a href="#story">Our story</a>
          <a className="plan" href="#trips">
            Plan a trip <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

const symbols = [
  "M1 19 10 4l9 15H1Zm12-10 3-3 7 13h-4M7 10l3 2 3-2",
  "M12 2 6 10h3l-5 7h16l-5-7h3L12 2Zm0 15v5",
  "M12 2v13H3L12 2Zm3 4 6 9h-6V6ZM2 18h20l-4 3H6l-4-3Z",
  "M2 7q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 17q2.5-3 5 0t5 0 5 0 5 0",
];

function ChapterControls() {
  return (
    <>
      <div className="route" role="group" aria-label="Journey chapters">
        {waypoints.map((w, i) => (
          <button
            key={w.name}
            className="stop"
            data-point={i}
            aria-label={w.name + ", " + w.altitude}
          >
            <span>
              {w.name}
              <small>{w.altitude}</small>
            </span>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d={symbols[i]} />
            </svg>
          </button>
        ))}
      </div>
      <button className="descend" data-point="0">
        Scroll to descend <span aria-hidden="true">↓</span>
      </button>
    </>
  );
}

function Descent({ show }) {
  const root = useRef(null);
  useEffect(() => startJourney(root.current), []);
  return (
    <section id="summit" aria-label="From summit to sea" ref={root}>
      <div className="stage">
        <div className="scenery" aria-hidden="true">
          {views.map(({ name, focus, origin }, i) => (
            <div
              className={`view ${name} ${[3, 4, 6, 7].includes(i) ? "rise" : ""}`}
              key={name}
              style={{ "--focus": focus, "--origin": origin }}
            >
              <img
                src={i === 0 ? image(name) : undefined}
                data-src={image(name)}
                fetchPriority={i === 0 ? "high" : "auto"}
                alt=""
                draggable="false"
              />
            </div>
          ))}
        </div>
        <div
          className="beat intro"
          style={{ "--still": "url(" + image("annapurna") + ")" }}
        >
          <div className="copy">
            <h1>
              Where mountain
              <br />
              <em>meets sea.</em>
            </h1>
            <p>Small-group expeditions and custom journeys for travellers who want real adventure and real nature from Himalayan passes to Andaman tides.</p>
            <a className="pill" href="#trips">
              Explore trips <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        {waypoints.map((w, i) => (
          <div
            className="beat"
            key={w.name}
            style={{
              "--accent": w.color,
              "--still": "url(" + image(views[w.view].name) + ")",
              "--focus": views[w.view].focus,
            }}
          >
            <div className="copy">
              <small>
                {trips[i].area} &nbsp; / &nbsp; {trips[i].days}
              </small>
              <h2>
                {w.title}
                <br />
                <em>{w.em}</em>
              </h2>
              <p>{w.copy}</p>
              <button className="pill" onClick={() => show(trips[i])}>
                Explore {w.shortName ?? w.name} <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        ))}
        <ChapterControls />
      </div>
    </section>
  );
}

function Founders() {
  return (
    <section id="story" className="chapter">
      <div className="bio">
        <small>Our founders</small>
        <h2>
          A yacht skipper
          <br />
          <em>and a mountaineer.</em>
        </h2>
        <p>
          Amrutha was an architect. Nishitha was a civil engineer. Two sisters
          who loved different kinds of adventure decided to build a travel
          company together.
        </p>
        <a className="text-link" href={base + "/about"}>
          Read their story ↗
        </a>
      </div>
      {[
        [
          "amrutha",
          "Amrutha Jayachandran",
          "Yacht skipper",
          "Amrutha has sailed over 4,000 nautical miles. On board, she teaches guests to read the wind and trim the sails.",
        ],
        [
          "nishitha",
          "Nishitha C Poduval",
          "Mountaineer",
          "Nishitha draws on five years of Himalayan trekking to plan routes that give groups time to adjust to altitude.",
        ],
      ].map(([id, name, role, bio]) => (
        <article className="person" key={id}>
          <img alt={name} src={image(id)} loading="lazy" />
          <small>{role} &nbsp; / &nbsp; Co-founder</small>
          <h3>{name}</h3>
          <p>{bio}</p>
        </article>
      ))}
    </section>
  );
}

function Crew() {
  return (
    <section id="why" className="chapter">
      <img
        src={'/images/crew1.jpg'}
        alt="A group sharing tea on deck at sunset"
        loading="lazy"
      />
      <div>
        <small>Why Mountain Meets Sea?</small>
        <h2>
          Part of the <em>crew.</em>
        </h2>
        {[
          [
            "Small groups",
            "In Phuket, five to eight travellers share a catamaran. You’ll know everyone by dinner.",
          ],
          [
            "Women who lead the way",
            "Your trip leader has done the journey herself. Ask what she wishes she’d known on her first trip.",
          ],
          [
            "A skill to take home",
            "Read the wind, trim a sail or learn to dive in the Andamans. You get a turn, too.",
          ],
        ].map(([title, copy]) => (
          <div key={title} className="reason">
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        ))}
        <a className="pill" href={base + "/contact"}>
          Talk to the team ↗
        </a>
      </div>
    </section>
  );
}

export default function Page() {
  const [selection, setSelection] = useState(null);
  const [today, setToday] = useState(null);
  useEffect(() => {
    const refresh = () =>
      setToday(
        new Date().toLocaleDateString("sv-SE", {
          timeZone: "Asia/Kolkata",
        }),
      );
    refresh();
    window.addEventListener("pageshow", refresh);
    return () => window.removeEventListener("pageshow", refresh);
  }, []);
  function show(trip, date) {
    markJourney("trip-open", {
      trip: trip.id,
      source: date ? "departures" : "discovery",
    });
    setSelection({ trip, date });
  }
  return (
    <>
      <a className="skip" href="#trips">
        Skip to trips
      </a>
      <Header />
      <main>
        <Descent show={show} />
        <Finder show={show} dialogOpen={!!selection} />
        <Departures today={today} show={show} />
        <Founders />
        <Crew />
      </main>
      <footer>
        <Mark />
        <a href="#trips">Plan a trip</a>
        <a href="#summit">Back to top ↑</a>
      </footer>
      {selection && (
        <TripDialog
          {...selection}
          today={today}
          close={() => setSelection(null)}
        />
      )}
    </>
  );
}
