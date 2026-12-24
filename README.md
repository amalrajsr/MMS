# Mountain Meets Sea

An independent Next.js homepage and enquiry prototype. The static export runs without an API, account or payment service.

## Run and test

Use Node.js 22.12+ or 24. In the project directory run `npm ci`, then `npm run dev`. Open [localhost on port 3000](http://localhost:3000). Run `node --test scripts/*.test.mjs` for the story, filter and enquiry checks. Run `npm run build` to export to `out/` and serve that directory at the domain root.

## Demo

1. Scroll from Annapurna to the reef or select a chapter icon. Reduced motion and very short windows use a linear layout.
2. Select **Explore trips** to bypass the story. Hover over the gallery to pause it, drag or swipe to browse, or use Tab to focus a card. Choose **Sea** and **4–7 days**. Open Phuket sailing to compare the trip details and available date options. Escape closes the dialog.
3. In **Departures**, choose a month and open a listed departure. The date is preselected. **Enquire** opens the company contact page with trip and date query parameters. The site does not place a reservation, send a message or process a payment.
4. Show the founders and the crew section to introduce the people behind the trips.

## Maintaining the concept

- `app/timeline.mjs` defines camera positions, captions and destinations. `app/journey.js` renders only the active scenes, queues nearby images and handles motion preferences.
- `app/Gallery.jsx` controls the gallery speed, drag and pause behaviour. The heading reveal and photo movement respect reduced motion.
- `app/adventures.js` contains the eight sample trips. Levels and group sizes come from the [trip collection](https://mountainmeetssea.com/). Starting prices and selected dates reflect the [departure calendar](https://mountainmeetssea.com/calendar) and trip pages as reviewed on 24 December 2026. Where dates differed, the sample uses overlapping dates. Past dates drop off using India time. Refresh the snapshot before presenting and confirm details with the operator. The company controls the external form and availability.
- `app/metrics.js` keeps the most recent chapter choice, filter change, trip open, dialog readiness and enquiry link click in the browser Performance timeline. Inspect with `performance.getEntriesByType("mark").filter(m => m.name.startsWith("mms:"))`. No analytics data leaves the prototype. An enquiry link click does not verify form completion.
- `public/images/` contains the supplied logo, founder portraits and illustrative AI travel imagery. Replace illustrations with approved trip photographs and confirm usage rights before public use. Font licences are under `public/fonts/`.
