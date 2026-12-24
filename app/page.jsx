"use client";

import { useEffect, useRef, useState } from "react";
import { trips, base, image } from "./adventures";
import { startJourney, views, waypoints } from "./journey";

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
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.key === "Escape" || e.type === "scroll") setOpen(false);
    };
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
        <nav aria-label="Main" id="navmenu">
          <a href="#trips">Trips</a>
          <a href={base + "/calendar"}>Calendar</a>
          <a href="#story">Our story</a>
          <a className="mobile-plan" href={base + "/contact"}>Plan a trip</a>
        </nav>
        <a className="plan" href={base + "/contact"}>
          Plan a trip
        </a>
        <button
          className="burger"
          aria-expanded={open}
          aria-controls="navmenu"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}

const frames = [
  {
    view: 0,
    title: "Where mountain",
    em: "meets sea.",
    copy: "Small-group treks, sailing voyages and weekend escapes.",
  },
  {
    view: 0,
    title: "Some views",
    em: "have to be earned.",
    copy: "Follow the Modi Khola valley through Gurung villages. At base camp, wake before dawn to watch the first light reach Annapurna.",
  },
  {
    view: 0,
    kicker: "The trek  /  Nepal",
    title: "Annapurna Base Camp",
    photo: "village",
    caption: "Ghandruk",
    copy: "The first night on the trail takes you to Ghandruk, a Gurung village above the valley.",
    button: "Discover Annapurna",
    trip: 0,
  },
  {
    view: 2,
    title: "Follow",
    em: "the roots.",
    copy: "In Padu, the bridge under your feet is alive. Walk across on roots woven together above the stream.",
  },
  {
    view: 2,
    kicker: "Six days in Meghalaya",
    title: "From the forest",
    em: "to the falls.",
    photo: "falls",
    caption: "Waterfall trail",
    copy: "Follow the trail to Phe Phe Falls. Then look down through the trees at Wei Sawdong and count the three tiers of water.",
    button: "Explore Meghalaya",
    trip: 1,
  },
  {
    view: 4,
    title: "Home for",
    em: "four days.",
    copy: "Set out from Phuket with five to eight travellers. Sleep aboard a 40-foot catamaran and wake up at anchor.",
  },
  {
    view: 5,
    title: "Your turn",
    em: "at the helm.",
    copy: "Feel the wind catch the sail. With your skipper beside you, try steering the yacht yourself.",
  },
  {
    view: 5,
    kicker: "Phuket  /  Day three",
    title: "Trade the wheel",
    em: "for a paddle.",
    photo: "kayaking",
    caption: "By kayak",
    copy: "Leave the yacht at anchor. Paddle into a limestone cave and out into a quiet lagoon in Phang Nga Bay.",
    button: "Discover Phuket sailing",
    trip: 2,
  },
  {
    view: 7,
    title: "One breath",
    em: "at a time.",
    copy: "There’s a moment on your first dive when you stop watching the bubbles and notice the fish all around you.",
  },
  {
    view: 7,
    kicker: "Andaman Islands  /  7 days",
    title: "Your first dive",
    photo: "training",
    caption: "Dive training",
    copy: "No diving experience needed. Practise in confined water before heading out to the reef. You’ll need to be able to swim and float.",
    button: "Explore scuba diving",
    trip: 3,
  },
];

function Descent({ show }) {
  const root = useRef(null);
  useEffect(() => startJourney(root.current), []);
  return (
    <section id="summit" aria-label="From summit to sea" ref={root}>
      <div className="stage">
        <div className="scenery" aria-hidden="true">
          {views.map(({ name, focus }, i) => (
            <div
              className={"view " + name}
              key={name}
              style={{ "--focus": focus, "--origin": views[i].origin }}
            >
              <img
                src={image(name)}
                fetchPriority={i === 0 ? "high" : "low"}
                alt=""
                draggable="false"
              />
            </div>
          ))}
          <div className="haze" />
          <div className="sail" />
          <div className="shadow" />
          <div className="deep" />
        </div>
        {frames.map((f, i) => {
          const Title = i === 0 ? "h1" : "h2";
          return (
            <div
              key={f.title}
              className={
                "beat " + (f.photo ? "detail" : "") + (i === 0 ? " intro" : "")
              }
              style={{
                "--accent": views[f.view].color,
                "--still": "url(" + image(views[f.view].name) + ")",
                "--focus": views[f.view].focus,
              }}
            >
              <div className="copy">
                {f.kicker && <small>{f.kicker}</small>}
                <Title>
                  {f.title}
                  {f.em && (
                    <>
                      <br />
                      <em>{f.em}</em>
                    </>
                  )}
                </Title>
                {i === 2 && (
                  <dl className="facts">
                    {[
                      ["Base camp", "4,130 m"],
                      ["Trip length", "10 days"],
                      ["Country", "Nepal"],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {i === 9 && <strong>PADI Open Water Diver course</strong>}
                {f.photo ? (
                  <div className="moment">
                    <figure>
                      <img src={image(f.photo)} alt="" fetchPriority="low" />
                      <figcaption>{f.caption}</figcaption>
                    </figure>
                    <p>{f.copy}</p>
                    <button
                      className="pill"
                      onClick={() => show(trips[f.trip])}
                    >
                      {f.button}
                    </button>
                  </div>
                ) : (
                  <p>{f.copy}</p>
                )}
                {i === 0 && (
                  <a className="pill" href="#trips">
                    Explore trips
                  </a>
                )}
              </div>
            </div>
          );
        })}
        {waypoints.map(({ label, info, view }) => (
          <div
            key={label}
            className="location"
            style={{ "--accent": views[view].color }}
          >
            {label}
            <span>{info}</span>
          </div>
        ))}
        <a className="descend" aria-label="Scroll to descend" href="#trail">
          Scroll to descend
          <span />
        </a>
      </div>
      <div id="trail" aria-hidden="true" />
    </section>
  );
}
function Why() {
  return (
    <section id="why" className="chapter">
      <div className="crew">
        <img
          src={image("crew")}
          alt="A group sharing tea on deck at sunset"
          loading="lazy"
        />
      </div>
      <div className="reveal">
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
            "Read the wind and trim a sail, or learn to dive in the Andamans. You get a turn, too.",
          ],
        ].map(([title, copy]) => (
          <div key={title} className="reason">
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Finder({ show }) {
  const [filter, setFilter] = useState("All"),
    [current, setCurrent] = useState(trips[2]),
    [expanded, setExpanded] = useState(false);
  const selection =
    filter === "All"
      ? expanded
        ? trips
        : trips.slice(0, 5)
      : trips.filter((t) => t.category === filter);
  function choose(s) {
    setFilter(s);
    setCurrent(s === "All" ? trips[2] : trips.find((t) => t.category === s));
  }
  return (
    <section id="trips" className="chapter" tabIndex={-1}>
      <div className="finder-head reveal">
        <h2>Where to next?</h2>
        <div className="filters" role="group" aria-label="Trip type">
          {["All", "Land", "Sea", "Weekend"].map((s) => (
            <button
              key={s}
              aria-pressed={filter === s}
              onClick={() => choose(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="finder reveal">
        <button
          className="preview"
          aria-label={"View " + current.name}
          onClick={() => show(current)}
        >
          {trips.map((t) => (
            <img
              key={t.id}
              src={image(t.id)}
              alt=""
              data-active={t === current}
              loading="lazy"
            />
          ))}
          <span className="legend">
            <small>
              {current.area} / {current.days}
            </small>
            {current.name}
          </span>
        </button>
        <div className="list">
          <div id="results">
            {selection.map((t) => (
              <button
                key={t.id}
                className={"row " + (t === current ? "selected" : "")}
                aria-haspopup="dialog"
                onMouseEnter={() => setCurrent(t)}
                onFocus={() => setCurrent(t)}
                onClick={() => {
                  setCurrent(t);
                  show(t);
                }}
              >
                <span>{t.name}</span>
                <small>{t.category}</small>
                <span>{t.days}</span>
                <i aria-hidden="true">+</i>
              </button>
            ))}
          </div>
          <div className="all-links">
            <button
              aria-controls="results"
              aria-expanded={expanded && filter === "All"}
              onClick={() => {
                if (expanded && filter === "All") {
                  setExpanded(false);
                  setCurrent(trips[2]);
                } else {
                  setExpanded(true);
                  choose("All");
                }
              }}
            >
              {expanded && filter === "All"
                ? "Featured adventures"
                : "All adventures"}
            </button>
            <a href={base + "/calendar"}>Departure calendar</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Founders() {
  return (
    <section id="story" className="chapter">
      <div className="founders">
        <div className="bio reveal">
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
          <a className="pill" href={base + "/about"}>
            Read their story
          </a>
        </div>
        {[
          [
            "amrutha",
            "Amrutha Jayachandran",
            "Yacht Skipper",
            "Amrutha has sailed over 4,000 nautical miles. On board, she teaches guests to read the wind and trim the sails.",
          ],
          [
            "nishitha",
            "Nishitha C Poduval",
            "Mountaineer",
            "Nishitha draws on five years of Himalayan trekking to plan routes that give groups time to adjust to altitude.",
          ],
        ].map(([id, n, r, b]) => (
          <article className="person reveal" key={id}>
            <div>
              <img alt={n} src={image(id)} loading="lazy" />
            </div>
            <h3>{n}</h3>
            <strong>
              {r} <span>/</span> Co-Founder
            </strong>
            <p>{b}</p>
          </article>
        ))}
      </div>
      <footer>
        <Mark />
        <span>Independent concept · Illustrative AI travel imagery</span>
        <a href={base + "/contact"}>Plan a trip</a>
        <a href="#summit">Back to top</a>
      </footer>
    </section>
  );
}

export default function Page() {
  const [trip, setTrip] = useState(null),
    dialog = useRef(null);
  const show = (t) => {
    setTrip(t);
    if (!dialog.current.open) dialog.current.showModal();
  };
  return (
    <>
      <a className="skip" href="#trips">
        Skip to trips
      </a>
      <Header />
      <main>
        <Descent show={show} />
        <Why />
        <Finder show={show} />
        <Founders />
      </main>
      <dialog
        ref={dialog}
        aria-labelledby="trip-name"
        onClose={() => setTrip(null)}
        onClick={(e) => {
          if (e.target === dialog.current) e.currentTarget.close();
        }}
      >
        <article>
          <button
            className="close"
            aria-label="Close trip"
            onClick={() => dialog.current.close()}
          >
            ×
          </button>
          {trip && (
            <>
              <img src={image(trip.id)} alt="" />
              <div>
                <small>
                  {trip.area} · {trip.days}
                </small>
                <h2 id="trip-name">{trip.name}</h2>
                <p>{trip.description}</p>
                <a className="pill" href={base + "/trip/" + trip.path}>
                  Itinerary, dates &amp; prices
                </a>
              </div>
            </>
          )}
        </article>
      </dialog>
    </>
  );
}
