import { useEffect, useRef, useState } from "react";
import Dropdown from "./Dropdown";
import { markJourney } from "./metrics";
import {
  base,
  contactLink,
  departureLabel,
  image,
  matchTrips,
  trips,
} from "./adventures";

export function Finder({ show }) {
  const [category, setCategory] = useState("All");
  const [duration, setDuration] = useState("");
  const [level, setLevel] = useState("");
  const [preview, setPreview] = useState(trips[2]);
  const results = matchTrips(category, duration, level);
  const current = results.includes(preview) ? preview : results[0];
  const filtered = category !== "All" || !!duration || !!level;
  useEffect(() => {
    if (filtered)
      markJourney("filter", {
        category,
        duration,
        level,
        count: results.length,
      });
  }, [category, duration, level, filtered, results.length]);

  function reset() {
    setCategory("All");
    setDuration("");
    setLevel("");
    setPreview(trips[2]);
  }
  return (
    <section className="chapter" id="trips" tabIndex={-1}>
      <div className="spread">
        <h2>
          Where to <em>next?</em>
        </h2>
        <div className="filters" role="group" aria-label="Trip type">
          {["All", "Land", "Sea", "Weekend"].map((s) => (
            <button
              key={s}
              aria-pressed={category === s}
              onClick={() => setCategory(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="preferences">
        <Dropdown
          label="Time away"
          value={duration}
          onChange={setDuration}
          options={[
            ["", "Any length"],
            ["short", "2–3 days"],
            ["week", "4–7 days"],
            ["long", "8+ days"],
          ]}
        />
        <Dropdown
          label="Difficulty"
          value={level}
          onChange={setLevel}
          options={[
            ["", "All levels"],
            ["1", "Level 1"],
            ["2", "Level 2"],
          ]}
        />
        <div className="result-count">
          <span role="status">
            {results.length} {results.length === 1 ? "trip" : "trips"}
          </span>
          {filtered && <button onClick={reset}>Clear filters</button>}
        </div>
      </div>
      {current ? (
        <div className="finder">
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
                {current.area} &nbsp; / &nbsp; {current.days}
              </small>
              {current.name}
              <span>View trip ↗</span>
            </span>
          </button>
          <div>
            {results.map((t) => (
              <button
                key={t.id}
                className={"row" + (t === current ? " selected" : "")}
                aria-haspopup="dialog"
                onMouseEnter={() => setPreview(t)}
                onFocus={() => setPreview(t)}
                onClick={() => show(t)}
              >
                <img loading="lazy" alt="" src={image(t.id)} />
                <span>
                  {t.name}
                  <small>
                    {t.category} · {t.days} · Level {t.level}
                  </small>
                </span>
                <span className="price">
                  From <b>{t.price}</b>
                </span>
                <span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="empty">
          <h3>No trips match all three choices.</h3>
          <button className="text-link" onClick={reset}>
            Show all {trips.length} trips
          </button>
        </div>
      )}
    </section>
  );
}

export function Departures({ today, show }) {
  const dates = trips
    .flatMap((trip) =>
      trip.departures
        .filter((date) => today && date >= today)
        .map((date) => ({ trip, date })),
    )
    .sort((a, b) => a.date.localeCompare(b.date));
  const [month, setMonth] = useState("");
  const months = [...new Set(dates.map(({ date }) => date.slice(0, 7)))];
  const upcoming = dates.filter(({ date }) => date.startsWith(month));
  return (
    <section className="chapter" id="departures">
      <div className="spread">
        <h2>
          Upcoming <em>departures</em>
        </h2>
        {months.length > 0 && (
          <Dropdown
            label="Departure month"
            hideLabel
            value={month}
            onChange={setMonth}
            options={[
              ["", "Next departures"],
              ...months.map((m) => [
                m,
                new Date(m + "-01").toLocaleDateString("en-GB", {
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                }),
              ]),
            ]}
          />
        )}
      </div>
      <div className="dates">
        {today && !upcoming.length && (
          <p>Check the full calendar for new departures.</p>
        )}
        {(month ? upcoming : upcoming.slice(0, 4)).map(({ trip, date }) => (
          <button key={trip.id + date} onClick={() => show(trip, date)}>
            <time dateTime={date}>{departureLabel(trip, date)}</time>
            <span>{trip.name}</span>
            <span>From {trip.price}</span>
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div className="spread footnote">
        <p>
          Selected dates and starting prices from December 2026. Confirm
          availability with the team.
        </p>
        <a href={base + "/calendar"}>Full calendar ↗</a>
      </div>
    </section>
  );
}

const notes = {
  annapurna: [
    "village",
    "On the trail",
    "Spend a night in Ghandruk, a Gurung village above the Modi Khola valley.",
  ],
  meghalaya: [
    "falls",
    "Waterfall trail",
    "Look down through the trees at Wei Sawdong and count the three tiers of water.",
  ],
  phuket: [
    "kayaking",
    "Day three",
    "Swap the wheel for a paddle and slip into a limestone lagoon in Phang Nga Bay.",
  ],
  andaman: [
    "training",
    "Dive training",
    "Practise in confined water before heading out to the reef.",
  ],
};

export function TripDialog({ trip, date, today, close }) {
  const ref = useRef(null);
  const [chosen, setChosen] = useState(date || "");
  const dates = trip.departures.filter((d) => today && d >= today);
  const note = notes[trip.id];
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    markJourney("dialog-ready");
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="trip-name"
      onClose={(e) => {
        if (!e.currentTarget.open) close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      <article>
        <button
          className="close"
          aria-label="Close trip"
          onClick={() => ref.current.close()}
        >
          ×
        </button>
        <div className="cover">
          <img src={image(trip.id)} alt="" />
          {note && (
            <div className="note">
              <img alt="" src={image(note[0])} />
              <div>
                <small>{note[1]}</small>
                <p>{note[2]}</p>
              </div>
            </div>
          )}
        </div>
        <div className="details">
          <small>
            {trip.area} &nbsp; / &nbsp; {trip.days}
          </small>
          <h2 id="trip-name">{trip.name}</h2>
          <p>{trip.description}</p>
          <dl>
            <div>
              <dt>From</dt>
              <dd>{trip.price}</dd>
            </div>
            <div>
              <dt>Difficulty</dt>
              <dd>{trip.level} / 5</dd>
            </div>
            <div>
              <dt>Group</dt>
              <dd>{trip.group}</dd>
            </div>
          </dl>
          {dates.length > 0 ? (
            <Dropdown
              label="Preferred departure"
              value={chosen}
              onChange={setChosen}
              options={[
                ["", "My dates are flexible"],
                ...dates.map((d) => [d, departureLabel(trip, d)]),
              ]}
            />
          ) : (
            <strong>Dates on request</strong>
          )}
          <p className="notice">
            Confirm current dates, prices and places on the company site. No
            reservation is made here.
          </p>
          <div className="actions">
            <a
              className="pill"
              href={contactLink(trip, chosen)}
              onClick={() =>
                markJourney("enquiry-link", { trip: trip.id, date: chosen })
              }
            >
              Enquire {chosen ? "for this date" : "about this trip"} ↗
            </a>
            <a href={base + "/trip/" + trip.path}>Full itinerary ↗</a>
          </div>
        </div>
      </article>
    </dialog>
  );
}
