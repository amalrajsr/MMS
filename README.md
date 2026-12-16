# Mountain Meets Sea • Homepage V3

An independent Next.js pitch concept. This project is a static export. Live itineraries, calendars and enquiries open on the company website.

## Run and test

Use Node.js 22 or 24 and npm. In the directory containing package.json, run

```sh
npm ci
npm run dev
```

Visit [localhost on port 3000](http://localhost:3000). Run `node --test scripts/timeline.test.mjs` to check the scroll timeline. Run `npm run build` to export the production site to `out/`. Serve that directory at the domain root.

## Interaction

Scroll vertically to move in either direction. The camera and text share one position. There is no automatic playback, scroll snapping, audio, or 3D viewer. Trips skips the descent. The finder starts with five featured experiences and All adventures reveals all eight. Selecting a destination opens a dialog. Escape closes it.

Reduced motion and especially short screens use a linear layout with the same stories and links. The footer links back to the summit.

## Editing

- `app/timeline.mjs` contains image focus points, camera paths, the text intervals and location labels. The numbered positions are units of vertical travel. They do not correspond to elapsed seconds.
- `app/journey.js` applies those values to the page on scroll and resize.
- `app/page.jsx` contains the storytelling copy, trip filters, profiles and navigation.
- `app/adventures.js` holds summaries and outgoing itinerary URLs. Confirm all trip details with the company before public use.
- `app/globals.css` controls responsive typography, the masks and visual layout.
- `public/images/` includes the supplied logo and founder portraits and illustrative, AI-generated travel images from the storyboard. The featured trips are separate itineraries. Coordinates are approximate. Confirm usage rights before public use.
- `public/fonts/` includes Fraunces, DM Sans and DM Mono with their licenses.
