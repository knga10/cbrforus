# Refresh log

How CBR What's On stays current, and what has been pulled in from Our CBR so far.
To run a refresh, open this project in Claude Code and say **"refresh from Our CBR"** (uses the `refresh-our-cbr` skill in `.claude/skills/`).

## Where new stories come from

- **Our CBR RSS feed (all stories):** https://www.act.gov.au/our-canberra/rss
  The feed is not in date order. Sort by the year/month in each link (`latest-news/2026/december/...`).
  The month listing pages (`latest-news/2026/december`) need a login, so use the feed.
- Organiser websites, to confirm dates, prices and end dates the article leaves out.

## Rules

- Don't guess. If the article and the organiser's site don't state a price, use `price: "check"`; if there's no date, leave the event for a later refresh.
- Every new event gets `source: OURCBR(title, path)` so its detail page credits the right article.
- Update `window.UPDATED` in `data/events.js` and bump `?v=` in `index.html` and `sw.js` every time.
- Past events hide automatically, so there's no need to delete them right away. Remove them once they're over a month old to keep the file tidy.

## Covered stories

### Events (Discover tab)
| Story | Added |
|---|---|
| What's on these summer school holidays (2026/december) | 2026-12-14 (first build) |
| FLIGHT: Drone show and Carnival returns in 2027 (2026/december) | 2026-12-14 |
| New Year's Eve celebrations announced (2026/december) | 2026-12-17 (updated the NYE event) |
| Celebrate the festive season in the city (2026/december) | 2026-12-17 |
| Your guide to Canberra's Christmas markets (2026/november) | 2026-12-17, only markets still to come |
| Canberra's summer of art and culture (2026/december) | 2026-12-17 (CMAG Greetings; Warriors and RELICS already listed) |
| The Canberra car-lover's events guide (2026/december) | 2026-12-17 |
| Program expands for Summernats 2027 (2026/december) | 2026-12-17 |
| Enlighten to return in 2027 (2026/november) | 2026-12-17 |
| Skyfire to return in 2027 (2026/november) | 2026-12-17 |

### Guides (Guides tab)
playgrounds, toddlers, sensory, eat-with-kids, summer-of-sport, holidaying-at-home, budget, accessible, markets, live-music, running, walks, new-eateries, meal-deals, plant-based, ice-cream, city-parking. See `data/guides.js` and `data/guides2.js` for source URLs.

## Backlog: stories worth adding next

- **Guides:** Your guide to thrifting in Canberra (Dec), Where to spot wildlife in Canberra (Dec), Canberra's best outdoor dining spots (Oct), Canberra's best suburban cafes (Nov), Canberra's best lunch spots (Nov), The best of CBR for 2026 (Dec).
- **Events to watch for:** Canberra Car Enthusiasts Expo (Easter 2027, dates TBC); Enlighten full program; Skyfire transport details; National Multicultural Festival (February), when Our CBR covers it.
- **Skipped (not things to do):** news, services and policy stories such as housing, roads, health centres and recycling.

## Refresh history

| Date | What changed |
|---|---|
| 2026-12-17 | First refresh: 14 new events (Christmas markets, merry-go-round, carols, CMAG, Holden, Full Throttle, Summernats, Braddon Fringe, Enlighten, Symphony in the Park, Skyfire), NYE details, per-event source credits, "Updated" date in the app. |
