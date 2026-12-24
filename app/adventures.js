// Selected departures and indicative starting prices, 24 December 2026.
// https://mountainmeetssea.com/calendar and linked itineraries. No live inventory.
export const base = "https://mountainmeetssea.com";
export const trips = [
  {
    id: "annapurna",
    duration: 10,
    level: 2,
    group: "Small group",
    price: "₹49,999",
    departures: ["2027-03-13"],
    name: "Annapurna Base Camp",
    area: "Nepal",
    days: "10 days",
    category: "Land",
    path: "annapurna-base-camp",
    description:
      "Walk through Gurung villages and bamboo forests to the Annapurna Sanctuary. Wake at 4,130 metres to watch the first light reach the peaks.",
  },
  {
    id: "meghalaya",
    duration: 6,
    level: 1,
    group: "Small group",
    price: "₹29,999",
    departures: ["2027-03-02"],
    name: "Meghalaya",
    area: "Northeast India",
    days: "6 days",
    category: "Land",
    path: "meghalaya",
    description:
      "Walk the living root bridge at Padu, visit Phe Phe Falls and explore the limestone passages of Mawsmai Cave.",
  },
  {
    id: "phuket",
    duration: 4,
    level: 1,
    group: "5–8 travellers",
    price: "AED 5,120",
    departures: [
      "2026-12-25",
      "2026-12-29",
      "2027-03-07",
      "2027-03-11",
      "2027-05-12",
      "2027-05-16",
      "2027-05-20",
    ],
    name: "Phuket sailing",
    area: "Thailand",
    days: "4 days",
    category: "Sea",
    path: "thailand-sailing",
    description:
      "Live aboard a catamaran. Learn to steer with your skipper, snorkel around the islands and kayak beneath the limestone cliffs of Phang Nga Bay.",
  },
  {
    id: "andaman",
    duration: 7,
    level: 1,
    group: "Small group",
    price: "₹86,100",
    departures: ["2027-04-10"],
    name: "Andaman scuba diving",
    area: "Andaman Islands, India",
    days: "7 days",
    category: "Sea",
    path: "andaman",
    description:
      "Learn to dive at Havelock on a PADI Open Water Diver course. No previous dives are needed. You’ll need to swim 200 metres and float for 10 minutes.",
  },
  {
    id: "sirsi",
    duration: 2,
    level: 1,
    group: "Small group",
    price: "₹7,999",
    departures: [],
    name: "Sirsi rappelling",
    area: "Karnataka, India",
    days: "2 days",
    category: "Weekend",
    path: "sirsi-rappelling",
    description:
      "Head into the Western Ghats for a weekend of forest trails, rushing water and a descent beside a waterfall.",
  },
  {
    id: "bhutan",
    duration: 7,
    level: 1,
    group: "8–12 travellers",
    price: "₹49,900",
    departures: ["2027-01-10", "2027-02-13"],
    name: "Explore Bhutan",
    area: "Bhutan",
    days: "7 days",
    category: "Land",
    path: "kingdom-of-happiness-bhutan-escape",
    description:
      "Explore the valleys of Thimphu and Punakha, then take the pine forest trail to Tiger’s Nest above Paro.",
  },
  {
    id: "seychelles",
    duration: 4,
    level: 1,
    group: "1–8 travellers",
    price: "AED 5,498",
    departures: [
      "2027-01-20",
      "2027-01-24",
      "2027-06-09",
      "2027-06-13",
      "2027-06-17",
    ],
    name: "Seychelles sailing",
    area: "Indian Ocean",
    days: "4 days",
    category: "Sea",
    path: "seychelles-sailing",
    description:
      "Make a sailing boat your home among the granite islands of the Seychelles. Spend time on deck and in the clear water of sheltered bays.",
  },
  {
    id: "kannur",
    duration: 3,
    level: 1,
    group: "Small group",
    price: "₹6,999",
    departures: [],
    name: "Kannur monsoon",
    area: "Kerala, India",
    days: "2–3 days",
    category: "Weekend",
    path: "kannur-monsoon-adventure",
    description:
      "Spend a weekend in North Kerala as the rains turn the hills green and the rivers fill with white water.",
  },
];
export const image = (id) => "/images/" + id + ".webp";

const specialDates = {
  "2026-12-25": "Women only",
  "2026-12-29": "New Year",
  "2027-03-07": "Women only",
  "2027-05-12": "Kids batch",
  "2027-05-16": "Kids batch",
};
const calendar = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function departureLabel(trip, date) {
  const start = new Date(date);
  const finish = new Date(date);
  finish.setUTCDate(start.getUTCDate() + trip.duration - 1);
  const range = calendar.formatRange(start, finish);
  const extra = trip.id === "phuket" && specialDates[date];
  return extra ? range + " · " + extra : range;
}

export function contactLink(trip, date) {
  const params = new URLSearchParams({ trip: trip.path, title: trip.name });
  if (date) {
    const [range, variant] = departureLabel(trip, date).split(" · ");
    params.set("date", range);
    if (variant) params.set("variant", variant);
  }
  return base + "/contact?" + params;
}

export function matchTrips(category, duration, level) {
  return trips.filter(
    (t) =>
      (category === "All" || t.category === category) &&
      (!level || t.level === Number(level)) &&
      (!duration ||
        (duration === "short"
          ? t.duration <= 3
          : duration === "week"
            ? t.duration >= 4 && t.duration <= 7
            : t.duration >= 8)),
  );
}
