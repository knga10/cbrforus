---
name: refresh-our-cbr
description: Refresh CBR What's On from new Our CBR stories. Use when Kristine says "refresh from Our CBR", "refresh the site", "update the events", "add new events", or asks to keep the app current. Finds stories not yet covered, adds dated events and guide updates without guessing, updates the refresh log, bumps the cache version and commits.
---

# Refresh CBR What's On from Our CBR

The app is a static site: data lives in `data/events.js` (Discover tab) and `data/guides.js` + `data/guides2.js` (Guides tab). `REFRESH.md` is the log of what's covered. Pushing `main` deploys to Vercel automatically, but Kristine pushes herself through GitHub Desktop.

## 1. Find new stories

1. Read `REFRESH.md` (covered stories, backlog, rules).
2. Fetch the RSS feed: `curl -sL -A "Mozilla/5.0" https://www.act.gov.au/our-canberra/rss`. The feed isn't in date order: sort by the `latest-news/<year>/<month>/` part of each link. Month listing pages return 403, so don't use them.
3. List stories from the last two months that aren't in `REFRESH.md` or in any guide's `url`/`aliases`.
4. Sort them into:
   - **Events:** things on specific dates (festivals, markets, exhibitions with end dates, holiday programs). These go in Discover.
   - **Guides:** evergreen lists (best cafes, walks, thrifting). Add to the backlog unless Kristine asked for guides; building a guide is bigger work.
   - **Skip:** news, services and policy stories (housing, roads, health, recycling).
5. Tell Kristine in one short line what you found before writing.

## 2. Add events

Read each story's main text (strip the page chrome: content runs from the first `<h1>`/`## ` to "Get ACT news"). For each event, copy the shape of existing entries in `data/events.js`:

```js
{
  id: "kebab-id", title: "…", venue: "…", suburb: "…", region: "central",
  summary: "One or two sentences in plain English.", details: ["Short bullets"],
  url: "organiser link from the article", linkLabel: "Book tickets",
  source: OURCBR("Article title", "2026/december/article-slug"),
  price: "free" | "paid" | "check", ages: ["toddler","kids","teens","family"],
  type: "<key from TAXONOMY.types>", interests: ["<keys from TAXONOMY.interests>"],
  indoor: true | false | null, start: "YYYY-MM-DD", end: "YYYY-MM-DD", dateNote: "Sat 13 March, 8:30 pm"
}
```

Rules:
- **Never guess** a date, price or venue. If the article doesn't say, check the organiser's page (curl it). If it still isn't clear, use `price: "check"`, or leave the event in the backlog when there's no date.
- Regions: belconnen, central, gungahlin, tuggeranong, woden, various, unknown. Mitchell/EPIC is gungahlin.
- Skip events already over, or ending before the next likely refresh.
- Don't duplicate: search `data/events.js` for the venue/title first. Update an existing event instead when the new story adds detail.
- Put new events at the end of `window.EVENTS` under a `/* ---- Refresh <date> ---- */` comment.
- Remove events that ended more than a month ago.

## 3. Housekeeping (every refresh)

1. Set `window.UPDATED` in `data/events.js` to today.
2. Bump the version everywhere: `?v=N` in `index.html` (stylesheet and 4 scripts) and in `sw.js` (`CACHE` name and SHELL list). Use `grep -n "v=" index.html sw.js`.
3. Validate the data:
   ```bash
   node -e 'global.window={};eval(require("fs").readFileSync("data/events.js","utf8"));const T=window.TAXONOMY,E=window.EVENTS;console.log(E.length,new Set(E.map(e=>e.id)).size);E.forEach(e=>{if(!T.regions[e.region]||!T.types[e.type]||!T.price[e.price]||e.ages.some(a=>!T.ages[a])||e.interests.some(i=>!T.interests[i])||!(e.start<=e.end))console.log("BAD",e.id)})'
   ```
   The two numbers must match and nothing should print BAD.
4. Check it in the browser with the local server (`python3 -m http.server 5174 --bind 127.0.0.1`): Discover shows the new events, a detail sheet credits the right article, and the console has no errors.
5. Update `REFRESH.md`: add the stories to "Covered", move or add backlog items, and add a row to "Refresh history".
6. Commit with a message like `Refresh from Our CBR: <n> new events` (git user is already configured). Don't push: tell Kristine to click **Push origin** in GitHub Desktop.

## 4. Report

Finish with: the new events (title + date), what went to the backlog, anything you couldn't confirm, and the push reminder.
