# CBR What’s On

An easy-to-browse, phone-friendly guide to things to do in Canberra, built from the stories published on [Our CBR](https://www.act.gov.au/our-canberra).

**Live:** https://cbrwhatson.vercel.app

- **Discover:** the summer school holidays events, filterable by when, age, district, type, interest, price and indoor/outdoor.
- **Guides:** 17 Our CBR guides (playgrounds, markets, live music, walks, meal deals and more), each with its own filters.
- **Saved:** heart anything to keep it. Saves stay in your browser on your phone; there are no accounts.
- Add to calendar (.ics), share links, and install it to your home screen (it works as a PWA).

> A personal project by [Kristine Nga](https://kristinenga.com). Not affiliated with or endorsed by the ACT Government or Our CBR. Details can change, so always check with the organiser before you go.

## How it’s built

A static site with no build step and no dependencies: plain HTML, CSS and JavaScript.

| File | What it holds |
|---|---|
| `index.html` | Page layout, sheets and tab bar |
| `app.js` | Routing (all state lives in the URL hash), filtering, cards, saves, sharing |
| `styles.css` | Styles, mobile first |
| `data/events.js` | The holiday events and the filter options |
| `data/guides.js`, `data/guides2.js` | The Our CBR guides, structured into filterable listings |
| `data/images.js` | Photo links for listings (currently switched off with `USE_PHOTOS` in `app.js`) |
| `sw.js`, `manifest.webmanifest` | Offline cache and home-screen install |

## Run it locally

```bash
python3 -m http.server 5174
```

Then open http://localhost:5174.

## Deploy

Hosted on Vercel, connected to this repo: every push to `main` deploys to production automatically. To deploy from a local copy without pushing:

```bash
npx vercel deploy --prod
```

When you change a CSS, JS or data file, bump the `?v=` number in `index.html` and `sw.js` (and the `CACHE` name in `sw.js`) so phones that have installed the app pick up the new version.
