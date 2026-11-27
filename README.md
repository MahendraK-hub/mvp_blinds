# MVP Window Studio

Lead-gen website for MVP Window Studio (blinds, shades, shutters, curtains, motorized). Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4 and Framer Motion.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
```

## Where things live

- `src/lib/content/` — all content (countries, cities, products, reviews, gallery). Pages only import from `src/lib/content/index.ts`, so a CMS (e.g. Sanity) can replace the local files without touching components.
- `src/lib/content/assets.ts` — every image/video slot. See `ASSET-SLOTS.md` (regenerate with `npm run assets:doc`).
- `public/media/` — drop real assets here using the filenames in `ASSET-SLOTS.md`; restart dev or rebuild and placeholders are replaced.
- `src/proxy.ts` — `/` redirects to the saved location (`mvp_loc` cookie) or the Vercel geo country; otherwise shows the chooser.
- `src/app/api/leads/route.ts` — booking submit (integrations stubbed, see TODOs).

## URLs

`/{cc}` country home · `/{cc}/{category}` · `/{cc}/{category}/{product}` · `/{cc}/motorized` · `/{cc}/gallery` · `/{cc}/about` · `/{cc}/book` · `/{cc}/{city}` · `/{cc}/{city}/contact` · `/{cc}/{city}/book` · `/locations`

Sample locations: `/us/austin`, `/uk/london`, `/in/hyderabad`.

## Stubbed for now

- Booking: Cal.com slots/booking, Resend emails, lead store/CRM, photo upload (only the count is sent).
- Contact form submit, embedded map, sample-box request (passed to the booking form as context).
