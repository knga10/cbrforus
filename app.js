(() => {
  const EVENTS = window.EVENTS, T = window.TAXONOMY, SRC = window.SOURCE, GUIDES = window.GUIDES;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Links: ACT Gov pages we've rebuilt open in the app ---------- */
  const norm = u => u.replace(/^https?:\/\/(www\.)?/, "").replace(/[?#].*$/, "").replace(/\/$/, "").toLowerCase();
  const GUIDE_BY_URL = Object.fromEntries(GUIDES.flatMap(g => [g.url, ...(g.aliases || [])].map(u => [norm(u), g.id])));
  const guideFor = url => GUIDE_BY_URL[norm(url)];
  function linkTag(label, url, extraClass = "") {
    const gid = guideFor(url);
    if (gid) return `<a class="in-app ${extraClass}" href="#guide=${gid}">${esc(label)}</a>`;
    return `<a class="${extraClass}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
  }
  const isActGov = url => /(^|\.)act\.gov\.au/.test(norm(url).split("/")[0]);

  /* ---------- Dates ---------- */
  const DAY = 864e5;
  const d = s => new Date(s + "T00:00:00");
  const iso = dt => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  const today = d(iso(new Date()));
  const fmt = (dt, o) => dt.toLocaleDateString("en-AU", o);
  const spanDays = e => (d(e.end) - d(e.start)) / DAY;
  const isFixed = e => spanDays(e) <= 10;

  function whenRange(key, custom) {
    const t = today, add = n => new Date(t.getTime() + n * DAY);
    switch (key) {
      case "today": return [t, t];
      case "weekend": { const dow = t.getDay(); if (dow === 6) return [t, add(1)]; if (dow === 0) return [t, t]; return [add(6 - dow), add(7 - dow)]; }
      case "week": return [t, add(6)];
      case "xmas": return [d("2026-12-24"), d("2027-01-01")];
      case "jan": return [d("2027-01-01"), d("2027-01-31")];
      case "date": return custom ? [d(custom), d(custom)] : null;
      default: return null;
    }
  }
  const WHEN = { any: "Any time", today: "Today", weekend: "This weekend", week: "Next 7 days", xmas: "Christmas – New Year", jan: "January", date: "Pick a date" };

  function dateLabel(e) {
    const s = d(e.start), en = d(e.end);
    if (e.start === e.end) return fmt(s, { weekday: "short", day: "numeric", month: "short" });
    return `${fmt(s, { day: "numeric" })}–${fmt(en, { day: "numeric", month: "short" })}`;
  }
  const whenLabel = e => isFixed(e) ? dateLabel(e) : e.dateNote;
  function dateFull(e) {
    return e.start === e.end ? fmt(d(e.start), { weekday: "long", day: "numeric", month: "long", year: "numeric" })
      : `${fmt(d(e.start), { weekday: "short", day: "numeric", month: "short" })} – ${fmt(d(e.end), { weekday: "short", day: "numeric", month: "short", year: "numeric" })}`;
  }

  /* ---------- Look and feel ---------- */
  const LOOK = {
    workshop: ["#6b3fa0", "🎨"], show: ["#b4235f", "🎭"], film: ["#2d3a8c", "🍿"], exhibition: ["#00737e", "🖼️"], outdoor: ["#2e7d32", "🌳"],
    sport: ["#c2571a", "🏅"], festival: ["#a1267d", "🎉"], tour: ["#4f7a28", "🚌"], experience: ["#1f5f99", "🥽"]
  };
  const EMOJI_BY_ID = { "aqua-park": "🌊", "ymca-sailing": "⛵", "red-shed": "🚣", "zoo": "🦒", "kids-tennis": "🎾", "stadium-golf": "⛳", "hockey": "🏑", "treetops": "🧗", "playgrounds": "🛝", "nye": "🎆", "flight-drones": "🚁", "relics-lego": "🧱", "nla-storytime": "📚", "nma-warriors": "🏺", "glassworks": "🔥", "circus-city": "🤹", "ctc-holidays": "🦖", "slidefest": "🛝", "tay-tay": "🎤" };
  const look = e => [LOOK[e.type][0], EMOJI_BY_ID[e.id] || LOOK[e.type][1]];
  const SPORT_EMOJI = { union: "🏉", league: "🏉", cricket: "🏏", basketball: "🏀", soccer: "⚽", tennis: "🎾", golf: "⛳" };
  const itemEmoji = (g, it) => it.emoji || (it.tags.sport ? SPORT_EMOJI[it.tags.sport[0]] : g.emoji);

  /* ---------- State ---------- */
  const SETS = ["price", "ages", "regions", "types", "interests", "setting"];
  const state = { q: "", when: "any", date: "", sort: "soon" };
  SETS.forEach(k => state[k] = new Set());
  const gstate = { id: null, q: "", sets: {} };
  let view = "discover", currentDetail = null; // currentDetail: "e:<id>" or "g:<guide>:<item>"
  let saved = new Set(JSON.parse(localStorage.getItem("cbr-saved") || "[]"));

  const guide = () => GUIDES.find(g => g.id === gstate.id);

  function readHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    state.q = p.get("q") || ""; state.when = p.get("when") || "any"; state.date = p.get("date") || ""; state.sort = p.get("sort") || "soon";
    SETS.forEach(k => state[k] = new Set((p.get(k) || "").split(",").filter(Boolean)));
    gstate.id = GUIDES.some(g => g.id === p.get("guide")) ? p.get("guide") : null;
    gstate.q = p.get("gq") || "";
    gstate.sets = {};
    if (gstate.id) guide().filters.forEach(f => gstate.sets[f.key] = new Set((p.get("g_" + f.key) || "").split(",").filter(Boolean)));
    view = gstate.id ? "guide" : (["guides", "saved"].includes(p.get("tab")) ? p.get("tab") : "discover");
    return p.get("event") ? "e:" + p.get("event") : p.get("item") && gstate.id ? `g:${gstate.id}:${p.get("item")}` : null;
  }
  function writeHash() {
    const p = new URLSearchParams();
    if (view === "guide") {
      p.set("guide", gstate.id);
      if (gstate.q) p.set("gq", gstate.q);
      Object.entries(gstate.sets).forEach(([k, s]) => s.size && p.set("g_" + k, [...s].join(",")));
      if (currentDetail?.startsWith("g:")) p.set("item", currentDetail.split(":")[2]);
    } else {
      if (view !== "discover") p.set("tab", view);
      if (state.q) p.set("q", state.q);
      if (state.when !== "any") p.set("when", state.when);
      if (state.when === "date" && state.date) p.set("date", state.date);
      if (state.sort !== "soon") p.set("sort", state.sort);
      SETS.forEach(k => state[k].size && p.set(k, [...state[k]].join(",")));
    }
    if (currentDetail?.startsWith("e:")) p.set("event", currentDetail.slice(2));
    const h = p.toString();
    history.replaceState(null, "", h ? "#" + h : location.pathname + location.search);
  }

  /* ---------- Event filtering ---------- */
  function matches(e, skip) {
    if (state.q) {
      const hay = [e.title, e.venue, e.suburb, e.summary, ...(e.details || []), T.types[e.type], ...e.interests.map(i => T.interests[i])].join(" ").toLowerCase();
      if (!state.q.toLowerCase().split(/\s+/).every(w => hay.includes(w))) return false;
    }
    if (skip !== "price" && state.price.size && !state.price.has(e.price)) return false;
    if (skip !== "ages" && state.ages.size && !e.ages.some(a => state.ages.has(a))) return false;
    if (skip !== "regions" && state.regions.size && !(state.regions.has(e.region) || e.region === "various")) return false;
    if (skip !== "types" && state.types.size && !state.types.has(e.type)) return false;
    if (skip !== "interests" && state.interests.size && !e.interests.some(i => state.interests.has(i))) return false;
    if (skip !== "setting" && state.setting.size) {
      const s = e.indoor === true ? "indoor" : e.indoor === false ? "outdoor" : null;
      if (!s || !state.setting.has(s)) return false;
    }
    const r = whenRange(state.when, state.date);
    if (r && !(d(e.start) <= r[1] && d(e.end) >= r[0])) return false;
    return d(e.end) >= today;
  }
  function sorted(list) {
    const startKey = e => Math.max(d(e.start), today);
    const by = {
      soon: (a, b) => startKey(a) - startKey(b) || spanDays(a) - spanDays(b),
      ending: (a, b) => d(a.end) - d(b.end) || startKey(a) - startKey(b),
      az: (a, b) => a.title.localeCompare(b.title),
      free: (a, b) => (a.price !== "free") - (b.price !== "free") || startKey(a) - startKey(b)
    }[state.sort];
    return [...list].sort(by);
  }

  /* ---------- Guide filtering ---------- */
  function gMatches(it, skip) {
    const g = guide();
    if (gstate.q) {
      const hay = [it.title, it.venue, it.suburb, it.summary, it.when, ...(it.details || []),
        ...g.filters.flatMap(f => (it.tags[f.key] || []).map(v => f.options[v]))].join(" ").toLowerCase();
      if (!gstate.q.toLowerCase().split(/\s+/).every(w => hay.includes(w))) return false;
    }
    for (const f of g.filters) {
      if (f.key === skip) continue;
      const s = gstate.sets[f.key];
      if (!s || !s.size) continue;
      const vals = it.tags[f.key] || [];
      const ok = vals.some(v => s.has(v)) || (f.key === "region" && vals.includes("various"));
      if (!ok) return false;
    }
    if (it.end && d(it.end) < today) return false;
    return true;
  }
  const gActive = () => Object.values(gstate.sets).reduce((n, s) => n + s.size, 0);

  /* ---------- Rendering helpers ---------- */
  const heart = `<svg viewBox="0 0 24 24" fill="none" stroke="#1f1f1f" stroke-width="2" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;
  const agesText = e => e.ageNote || e.ages.map(a => T.ages[a]).join(" · ");
  const pillFor = p => `<span class="pill ${p === "free" ? "free" : p === "paid" ? "paid" : ""}">${esc(T.price[p])}</span>`;
  const mapsUrl = (venue, suburb) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue}, ${suburb}, ACT`)}`;
  const REGION_LABEL = r => ({ ...T.regions, nearby: "Further afield", bush: "Bush & national parks" }[r] || r);

  // Photos from the Our CBR stories and the pages listings link to (data/images.js); the emoji stays underneath as a fallback.
  const IMG = window.IMAGES || { hero: {}, items: {} };
  // Our CBR story photos (www.act.gov.au) are not used: guides and listings without a photo of their own show the colour + icon tile.
  const OUR_CBR = /^https:\/\/www\.act\.gov\.au\//;
  const heroFor = () => null;
  // Photos are switched off: every card uses its colour + icon tile. Set USE_PHOTOS to true to show venue/event page photos again.
  const USE_PHOTOS = false;
  const photoFor = key => USE_PHOTOS && IMG.items[key] && !OUR_CBR.test(IMG.items[key]) ? { src: IMG.items[key], alt: "" } : null;
  const photo = (p, cls = "photo") => p ? `<img class="${cls}" src="${esc(p.src)}" alt="${esc(p.alt || "")}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : "";

  function cardShell({ key, openAttr, bg, emoji, tag, when, title, where, pills }) {
    return `<article class="card">
      <button class="card-hit" ${openAttr} aria-label="${esc(title)}, details"></button>
      <div class="tile" style="background:${bg}"><span class="emoji" aria-hidden="true">${emoji}</span>${photo(photoFor(/^g:/.test(key) ? key : "ev:" + key))}${tag ? `<span class="type-tag">${esc(tag)}</span>` : ""}</div>
      <button class="save" data-save="${esc(key)}" aria-pressed="${saved.has(key)}" aria-label="Save ${esc(title)}">${heart}</button>
      <div class="card-body">
        ${when ? `<div class="when">${esc(when)}</div>` : ""}
        <h2>${esc(title)}</h2>
        ${where ? `<div class="where">${esc(where)}</div>` : ""}
        <div class="meta">${pills}</div>
      </div>
    </article>`;
  }

  function card(e) {
    const [bg, emoji] = look(e);
    const where = e.region === "unknown" ? "Venue on website" : `${e.venue}${e.suburb && e.suburb !== "Various" && !e.venue.includes(e.suburb) ? " · " + e.suburb : ""}`;
    return cardShell({ key: e.id, openAttr: `data-open="${e.id}"`, bg, emoji, tag: T.types[e.type], when: whenLabel(e), title: e.title, where,
      pills: `${pillFor(e.price)}<span class="pill">${esc(agesText(e))}</span>${e.indoor === true ? '<span class="pill">Indoors</span>' : ""}` });
  }

  function itemWhere(it) {
    const parts = [];
    if (it.venue && it.venue !== it.title) parts.push(it.venue);
    if (it.suburb && !(it.venue || "").includes(it.suburb)) parts.push(it.suburb);
    if (!parts.length) parts.push(REGION_LABEL(it.regions[0]));
    return parts.join(" · ");
  }
  function itemPills(g, it) {
    const skip = new Set(["region", "month", "venue", "price"]);
    const labels = g.filters.filter(f => !skip.has(f.key)).flatMap(f => (it.tags[f.key] || []).map(v => f.options[v])).filter(Boolean);
    const price = it.tags.price ? pillFor(it.tags.price[0]) : "";
    return price + labels.slice(0, 3).map(l => `<span class="pill">${esc(l)}</span>`).join("");
  }
  function itemCard(g, it) {
    const when = it.start ? `${dateLabel(it)}${it.time ? " · " + it.time : ""}` : it.when;
    return cardShell({ key: `g:${g.id}:${it.id}`, openAttr: `data-item="${g.id}:${it.id}"`, bg: g.color, emoji: itemEmoji(g, it), tag: "",
      when, title: it.title, where: itemWhere(it), pills: itemPills(g, it) });
  }
  function guideCard(g, big) {
    return `<a class="guide-card ${big ? "big" : ""}" href="#guide=${g.id}">
      <span class="gc-tile" style="background:${g.color}"><span aria-hidden="true">${g.emoji}</span>${photo(heroFor(g.id) && { src: heroFor(g.id).src, alt: "" })}</span>
      <span class="gc-body"><span class="gc-kicker">Guide · ${g.items.length} listings</span><span class="gc-title">${esc(g.title)}</span>${big ? `<span class="gc-intro">${esc(g.intro)}</span>` : ""}</span>
    </a>`;
  }

  document.addEventListener("error", ev => { if (ev.target.classList?.contains("photo")) ev.target.remove(); }, true);

  /* ---------- Discover ---------- */
  const QUICK = [
    { label: "Free", key: "price", val: "free" }, { label: "This weekend", when: "weekend" }, { label: "Christmas – New Year", when: "xmas" },
    { label: "Under 5s", key: "ages", val: "toddler" }, { label: "Teens", key: "ages", val: "teens" }, { label: "Indoors (beat the heat)", key: "setting", val: "indoor" },
    ...Object.entries(T.types).map(([val, label]) => ({ label, key: "types", val }))
  ];
  const REGION_ORDER = ["belconnen", "central", "gungahlin", "tuggeranong", "woden", "unknown"];

  function renderDiscover() {
    const list = sorted(EVENTS.filter(e => matches(e)));
    $("#grid").innerHTML = list.length ? list.map(card).join("") :
      `<div class="empty"><h2>Nothing matches yet</h2><p>Try removing a filter or searching for something else.</p><button class="btn" id="emptyClear" style="max-width:240px;margin:auto">Clear filters</button></div>`;
    $("#resultCount").textContent = `${list.length} ${list.length === 1 ? "thing" : "things"} to do`;
    $("#clearAll").hidden = !(activeCount() + (state.q ? 1 : 0));
    $("#sort").value = state.sort;
    $("#quickChips").innerHTML = QUICK.map((c, i) => {
      const on = c.when ? state.when === c.when : state[c.key].has(c.val);
      return `<button class="chip" data-quick="${i}" aria-pressed="${on}">${esc(c.label)}</button>`;
    }).join("");
    const n = r => EVENTS.filter(e => (e.region === r || (r !== "unknown" && e.region === "various")) && matches(e, "regions")).length;
    $("#regionChips").innerHTML = `<button class="chip" data-region="" aria-pressed="${!state.regions.size}">All of Canberra</button>` +
      REGION_ORDER.map(r => `<button class="chip" data-region="${r}" aria-pressed="${state.regions.has(r)}">${esc(T.regions[r])} (${n(r)})</button>`).join("");
  }
  const activeCount = () => SETS.reduce((s, k) => s + state[k].size, 0) + (state.when !== "any" ? 1 : 0);

  /* ---------- Guide page ---------- */
  function renderGuide() {
    const g = guide();
    const prim = g.filters.find(f => f.key === g.primary);
    const list = g.items.filter(it => gMatches(it));
    if (g.datedItems) list.sort((a, b) => d(a.start) - d(b.start));
    const optCount = (f, v) => g.items.filter(it => gMatches(it, f.key) && ((it.tags[f.key] || []).includes(v) || (f.key === "region" && v !== "unknown" && v !== "nearby" && (it.tags.region || []).includes("various")))).length;
    const primVals = Object.keys(prim.options).filter(v => optCount(prim, v) > 0 || gstate.sets[prim.key].has(v));
    const regionRow = g.primary !== "region" ? g.filters.find(f => f.key === "region") : null;
    const regionVals = regionRow ? Object.keys(regionRow.options).filter(v => optCount(regionRow, v) > 0 || gstate.sets.region.has(v)) : [];
    $("#guide").innerHTML = `
      <div class="crumb"><button class="back-btn" id="guideBack">‹ Back</button></div>
      ${heroFor(g.id) ? `<div class="guide-hero" style="background:${g.color}">${photo(heroFor(g.id), "photo")}</div>` : ""}
      <section class="edition">
        <div class="kicker">Our CBR guide · ${fmt(d(g.date), { day: "numeric", month: "long", year: "numeric" })}</div>
        <h1>${esc(g.title)}</h1>
        <p>${esc(g.intro)}</p>
        <p class="orig"><a href="${g.url}" target="_blank" rel="noopener">Read the original story on act.gov.au</a></p>
      </section>
      <p class="section-label">${esc(prim.label)}</p>
      <div class="chips" aria-label="${esc(prim.label)}">
        <button class="chip" data-gall="${prim.key}" aria-pressed="${!gstate.sets[prim.key].size}">All</button>
        ${primVals.map(v => `<button class="chip" data-gset="${prim.key}" data-val="${v}" aria-pressed="${gstate.sets[prim.key].has(v)}">${esc(prim.options[v])} (${optCount(prim, v)})</button>`).join("")}
      </div>
      ${regionRow && regionVals.length > 1 ? `<p class="section-label">Where</p>
      <div class="chips" aria-label="Where">
        <button class="chip" data-gall="region" aria-pressed="${!gstate.sets.region.size}">All of Canberra</button>
        ${regionVals.map(v => `<button class="chip" data-gset="region" data-val="${v}" aria-pressed="${gstate.sets.region.has(v)}">${esc(regionRow.options[v])} (${optCount(regionRow, v)})</button>`).join("")}
      </div>` : ""}
      <div class="results-bar">
        <div><strong>${list.length} ${list.length === 1 ? "listing" : "listings"}</strong> <button class="clear-link" id="gClear" ${gActive() || gstate.q ? "" : "hidden"}>Clear all</button></div>
        ${g.filters.length > 1 ? `<button class="chip" id="gMoreFilters">More filters${gActive() ? ` (${gActive()})` : ""}</button>` : ""}
      </div>
      <div class="grid">${list.length ? list.map(it => itemCard(g, it)).join("") :
        `<div class="empty"><h2>Nothing matches</h2><p>Try removing a filter.</p><button class="btn" id="gEmptyClear" style="max-width:240px;margin:auto">Clear filters</button></div>`}</div>
      ${g.note || g.footerLinks ? `<section class="more">
        ${g.footerLinks ? `<ul class="link-list">${g.footerLinks.map(l => `<li>${linkTag(l.label, l.url)}</li>`).join("")}</ul>` : ""}
        ${g.note ? `<p class="foot" style="padding:12px 0 0">${esc(g.note)}</p>` : ""}
      </section>` : ""}
      <section class="more"><h2>More guides</h2><div class="guide-rail">${GUIDES.filter(x => x.id !== g.id).sort((a, b) => (b.category === g.category) - (a.category === g.category)).map(x => guideCard(x)).join("")}</div></section>
      <p class="foot">Listings come from Our CBR. Check details with each venue before you go.</p>
      <p class="foot disclaimer">A personal project by <a href="https://kristinenga.com" target="_blank" rel="noopener">Kristine Nga</a>. Not affiliated with or endorsed by the ACT Government or Our CBR. <button class="clear-link" data-about>About &amp; feedback</button></p>`;
    $("#q").placeholder = "Search this guide";
    $("#q").value = gstate.q;
    $("#filterCount").textContent = gActive() || "";
  }

  /* ---------- Saved & guides list ---------- */
  function renderSaved() {
    const cards = [];
    EVENTS.filter(e => saved.has(e.id)).forEach(e => cards.push(card(e)));
    GUIDES.forEach(g => g.items.forEach(it => saved.has(`g:${g.id}:${it.id}`) && cards.push(itemCard(g, it))));
    $("#savedBadge").textContent = cards.length || "";
    $("#savedGrid").innerHTML = cards.length ? cards.join("") : `<div class="empty"><h2>Nothing saved yet</h2><p>Tap the heart on any event or place to keep it here.</p></div>`;
  }
  function renderGuideList() {
    const cats = window.GUIDE_CATEGORIES || { out: "Guides" };
    $("#guideList").innerHTML = Object.entries(cats).map(([k, label]) => {
      const gs = GUIDES.filter(g => (g.category || "out") === k);
      return gs.length ? `<h2 class="cat-head">${esc(label)}</h2>${gs.map(g => guideCard(g, true)).join("")}` : "";
    }).join("");
  }

  /* ---------- Main render ---------- */
  function render() {
    ["discover", "guides", "guide", "saved"].forEach(v => $("#" + v).hidden = v !== view);
    document.querySelectorAll(".tabbar button").forEach(b => {
      const on = b.dataset.tab === view || (view === "guide" && b.dataset.tab === "guides");
      on ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current");
    });
    if (view === "guide") renderGuide();
    else {
      $("#q").placeholder = "Search events, venues, suburbs";
      $("#q").value = state.q;
      $("#filterCount").textContent = activeCount() || "";
      renderDiscover();
    }
    $(".search").style.display = view === "guides" || view === "saved" ? "none" : "";
    renderSaved();
    writeHash();
  }

  /* ---------- Filter sheet ---------- */
  function chipGroup(title, entries, attrs) {
    return `<fieldset><legend>${esc(title)}</legend><div class="opt-grid">${entries.map(([v, l, on, n]) =>
      `<button class="chip" ${attrs(v)} aria-pressed="${on}">${esc(l)} <span style="opacity:.6">${n}</span></button>`).join("")}</div></fieldset>`;
  }
  function renderFilters() {
    if (view === "guide") {
      const g = guide();
      $("#filterTitle").textContent = "Filter this guide";
      $("#filterBody").innerHTML = g.filters.map(f => chipGroup(f.label,
        Object.entries(f.options).map(([v, l]) => [v, l, gstate.sets[f.key].has(v),
          g.items.filter(it => gMatches(it, f.key) && ((it.tags[f.key] || []).includes(v) || (f.key === "region" && !["unknown", "nearby"].includes(v) && (it.tags.region || []).includes("various")))).length])
          .filter(([v, , on, n]) => n || on),
        v => `data-gset="${f.key}" data-val="${v}"`)).join("");
      const n = g.items.filter(it => gMatches(it)).length;
      $("#showResults").textContent = `Show ${n} result${n === 1 ? "" : "s"}`;
      return;
    }
    $("#filterTitle").textContent = "Filters";
    const cnt = (key, pred) => EVENTS.filter(e => matches(e, key) && pred(e)).length;
    const grp = (title, key, entries, pred) => chipGroup(title, entries.map(([v, l]) => [v, l, state[key].has(v), cnt(key, e => pred(e, v))]), v => `data-set="${key}" data-val="${v}"`);
    $("#filterBody").innerHTML =
      `<fieldset><legend>When</legend><div class="opt-grid">${Object.entries(WHEN).map(([k, l]) => `<button class="chip" data-when="${k}" aria-pressed="${state.when === k}">${l}</button>`).join("")}</div>
        ${state.when === "date" ? `<div class="date-row"><label for="pickDate">Date</label><input type="date" id="pickDate" min="${iso(today)}" value="${state.date}"></div>` : ""}</fieldset>` +
      grp("Price", "price", Object.entries(T.price), (e, v) => e.price === v) +
      grp("Age", "ages", Object.entries(T.ages), (e, v) => e.ages.includes(v)) +
      grp("Where in Canberra", "regions", REGION_ORDER.map(r => [r, T.regions[r]]), (e, v) => e.region === v || (v !== "unknown" && e.region === "various")) +
      grp("Type", "types", Object.entries(T.types), (e, v) => e.type === v) +
      grp("Interests", "interests", Object.entries(T.interests), (e, v) => e.interests.includes(v)) +
      grp("Setting", "setting", [["indoor", "Indoors"], ["outdoor", "Outdoors"]], (e, v) => v === "indoor" ? e.indoor === true : e.indoor === false);
    const n = EVENTS.filter(e => matches(e)).length;
    $("#showResults").textContent = `Show ${n} result${n === 1 ? "" : "s"}`;
  }

  /* ---------- Detail sheet ---------- */
  const fact = (ic, main, small) => `<li><span class="ic" aria-hidden="true">${ic}</span><div>${main}${small ? `<small>${small}</small>` : ""}</div></li>`;
  const linksBlock = links => links.length ? `<h3>Links</h3><ul class="links">${links.map(l => `<li>${linkTag(l.label, l.url)}</li>`).join("")}</ul>` : "";
  const noteBlock = n => n ? `<p class="callout">⚠️ ${esc(n)}</p>` : "";
  const topActions = key => `<div class="detail-top-actions">
      <button class="icon-btn" data-save="${esc(key)}" aria-pressed="${saved.has(key)}" aria-label="Save">${heart}</button>
      <button class="icon-btn" data-close aria-label="Close">✕</button></div>`;

  function openEvent(id) {
    const e = EVENTS.find(x => x.id === id);
    if (!e) return;
    currentDetail = "e:" + id;
    const [bg, emoji] = look(e);
    const hasPlace = !["unknown", "various"].includes(e.region);
    const fixed = isFixed(e);
    $("#detailBody").innerHTML = `
      <div class="tile detail-tile" style="background:${bg}"><span class="emoji" aria-hidden="true">${emoji}</span>${photo(photoFor("ev:" + e.id))}<span class="type-tag">${esc(T.types[e.type])}</span>${topActions(e.id)}</div>
      <div class="detail-main">
        <div class="when">${esc(whenLabel(e))}</div>
        <h2 id="detailTitle">${esc(e.title)}</h2>
        <ul class="facts">
          ${fact("📅", esc(fixed ? dateFull(e) : e.dateNote), fixed ? "" : "Times and dates on the organiser’s website")}
          ${fact("📍", esc(e.venue), hasPlace ? `${esc(e.suburb)} · ${esc(T.regions[e.region])} · <a href="${mapsUrl(e.venue, e.suburb)}" target="_blank" rel="noopener">Map</a>` : esc(T.regions[e.region]))}
          ${fact("🎟️", esc(T.price[e.price]))}
          ${fact("👪", esc(agesText(e)), e.ageNote ? esc(e.ages.map(a => T.ages[a]).join(" · ")) : "")}
          ${e.indoor !== null ? fact(e.indoor ? "🏠" : "☀️", e.indoor ? "Indoors" : "Outdoors — pack sunscreen and water") : ""}
        </ul>
        ${noteBlock(e.note)}
        <p>${esc(e.summary)}</p>
        ${e.details.length ? `<h3>What’s on</h3><ul class="bul">${e.details.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${linksBlock([{ label: e.linkLabel, url: e.url }, ...(e.extraLinks || [])])}
        <p class="source-note">Listed in <a href="${(e.source || SRC).url}" target="_blank" rel="noopener">${esc(SRC.publisher)}: ${esc((e.source || SRC).title)}</a>. Check details with the organiser before you go.</p>
      </div>`;
    footer({ cal: fixed, primary: { label: guideFor(e.url) ? "Open guide" : e.linkLabel, url: e.url } });
    openSheet("#detailSheet");
    writeHash();
  }

  function openItem(gid, iid) {
    const g = GUIDES.find(x => x.id === gid), it = g?.items.find(x => x.id === iid);
    if (!it) return;
    if (view !== "guide" || gstate.id !== gid) { gstate.id = gid; gstate.q = ""; gstate.sets = {}; g.filters.forEach(f => gstate.sets[f.key] = new Set()); view = "guide"; render(); }
    currentDetail = `g:${gid}:${iid}`;
    const region = it.regions[0];
    const hasPlace = it.suburb && !["unknown", "various"].includes(region);
    const priceTxt = it.tags.price ? T.price[it.tags.price[0]] : "";
    $("#detailBody").innerHTML = `
      <div class="tile detail-tile" style="background:${g.color}"><span class="emoji" aria-hidden="true">${itemEmoji(g, it)}</span>${photo(photoFor(currentDetail))}<span class="type-tag">${esc(g.title)}</span>${topActions(currentDetail)}</div>
      <div class="detail-main">
        <div class="when">${esc(it.start ? dateLabel(it) : it.when)}</div>
        <h2 id="detailTitle">${esc(it.title)}</h2>
        <ul class="facts">
          ${it.start ? fact("📅", esc(dateFull(it)), esc(it.time || "Time on the venue’s website")) : it.when ? fact("🕒", esc(it.when)) : ""}
          ${fact("📍", esc(it.address || it.venue || it.title), hasPlace ? `${esc(it.suburb)} · ${esc(REGION_LABEL(region))} · <a href="${mapsUrl(it.venue || it.title, it.suburb)}" target="_blank" rel="noopener">Map</a>` : esc(REGION_LABEL(region)))}
          ${priceTxt ? fact("🎟️", esc(priceTxt)) : ""}
        </ul>
        ${noteBlock(it.note)}
        <p>${esc(it.summary)}</p>
        ${it.details?.length ? `<h3>Details</h3><ul class="bul">${it.details.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        <div class="tag-row">${g.filters.filter(f => f.key !== "region").flatMap(f => (it.tags[f.key] || []).map(v => `<span class="pill">${esc(f.options[v])}</span>`)).join("")}</div>
        ${linksBlock(it.links)}
        <p class="source-note">From <a href="${g.url}" target="_blank" rel="noopener">Our CBR: ${esc(g.title)}</a>. Check details with the venue before you go.</p>
      </div>`;
    const first = it.links[0];
    footer({ cal: !!it.start, primary: first ? { label: guideFor(first.url) ? "Open guide" : first.label, url: first.url } : null });
    openSheet("#detailSheet");
    writeHash();
  }

  function footer({ cal, primary }) {
    $("#detailFoot").innerHTML = `<button class="btn ghost" id="shareBtn" style="flex:0 0 auto">Share</button>
      ${cal ? `<button class="btn ghost" id="calBtn" style="flex:0 0 auto">+ Calendar</button>` : ""}
      ${primary ? linkTag(primary.label + (guideFor(primary.url) ? "" : " ↗"), primary.url, "btn") : ""}`;
  }

  function currentThing() {
    if (!currentDetail) return null;
    if (currentDetail.startsWith("e:")) { const e = EVENTS.find(x => x.id === currentDetail.slice(2)); return { ...e, venue: e.venue, suburb: e.suburb, summary: e.summary, url: e.url }; }
    const [, gid, iid] = currentDetail.split(":");
    const it = GUIDES.find(g => g.id === gid).items.find(x => x.id === iid);
    return { ...it, url: it.links[0]?.url || "" };
  }

  function icsFor(e) {
    const end = new Date(d(e.end).getTime() + DAY), ymd = dt => iso(dt).replace(/-/g, "");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//CBR Whats On//EN", "BEGIN:VEVENT", `UID:${e.id}@cbr-whats-on`, `DTSTAMP:${ymd(new Date())}T000000Z`,
      `DTSTART;VALUE=DATE:${ymd(d(e.start))}`, `DTEND;VALUE=DATE:${ymd(end)}`, `SUMMARY:${e.title}`, `LOCATION:${e.venue}, ${e.suburb} ACT`,
      `DESCRIPTION:${e.time ? e.time + ". " : ""}${e.summary} ${e.url}`, `URL:${e.url}`, "END:VEVENT", "END:VCALENDAR"];
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" })), download: `${e.id}.ics` });
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ---------- Sheets ---------- */
  let openSheetEl = null, lastFocus = null;
  function openSheet(sel) {
    const el = $(sel);
    if (openSheetEl && openSheetEl !== el) closeSheet(true);
    lastFocus = document.activeElement;
    el.hidden = false;
    requestAnimationFrame(() => { el.classList.add("open"); $("#scrim").classList.add("open"); });
    document.body.classList.add("lock");
    openSheetEl = el;
    el.querySelector(".sheet-body").scrollTop = 0;
    setTimeout(() => (el.querySelector("[data-close]") || el).focus(), 50);
  }
  function closeSheet(silent, noWrite) {
    if (!openSheetEl) return;
    const el = openSheetEl;
    el.classList.remove("open"); $("#scrim").classList.remove("open");
    document.body.classList.remove("lock");
    setTimeout(() => { if (!el.classList.contains("open")) el.hidden = true; }, 250);
    if (el.id === "detailSheet") { currentDetail = null; if (!noWrite) writeHash(); }
    openSheetEl = null;
    if (!silent && lastFocus) lastFocus.focus();
  }

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800);
  }
  function toggleSave(key) {
    saved.has(key) ? saved.delete(key) : saved.add(key);
    localStorage.setItem("cbr-saved", JSON.stringify([...saved]));
    document.querySelectorAll(`[data-save="${CSS.escape(key)}"]`).forEach(b => b.setAttribute("aria-pressed", saved.has(key)));
    renderSaved();
    toast(saved.has(key) ? "Saved" : "Removed from saved");
  }
  function resetAll() { SETS.forEach(k => state[k].clear()); state.when = "any"; state.date = ""; state.q = ""; }
  function resetGuide() { Object.values(gstate.sets).forEach(s => s.clear()); gstate.q = ""; }

  /* ---------- Events ---------- */
  document.addEventListener("click", ev => {
    const t = ev.target.closest("button, a");
    if (!t) return;
    if (t.dataset.save) { ev.preventDefault(); ev.stopPropagation(); return toggleSave(t.dataset.save); }
    if (t.dataset.open) return openEvent(t.dataset.open);
    if (t.dataset.item) { const [g, i] = t.dataset.item.split(":"); return openItem(g, i); }
    if (t.tagName === "A" && t.classList.contains("in-app")) return; // the hash change routes it
    if (t.hasAttribute("data-close")) return closeSheet();
    if (t.dataset.quick) {
      const c = QUICK[+t.dataset.quick];
      if (c.when) state.when = state.when === c.when ? "any" : c.when;
      else state[c.key].has(c.val) ? state[c.key].delete(c.val) : state[c.key].add(c.val);
      return render();
    }
    if (t.dataset.region !== undefined) {
      const r = t.dataset.region;
      if (!r) state.regions.clear(); else state.regions.has(r) ? state.regions.delete(r) : state.regions.add(r);
      return render();
    }
    if (t.dataset.set) { const s = state[t.dataset.set], v = t.dataset.val; s.has(v) ? s.delete(v) : s.add(v); render(); return renderFilters(); }
    if (t.dataset.gset) { const s = gstate.sets[t.dataset.gset], v = t.dataset.val; s.has(v) ? s.delete(v) : s.add(v); render(); return openSheetEl?.id === "filterSheet" && renderFilters(); }
    if (t.dataset.gall) { gstate.sets[t.dataset.gall].clear(); return render(); }
    if (t.dataset.when) { state.when = t.dataset.when; if (state.when === "date" && !state.date) state.date = iso(today); render(); return renderFilters(); }
    if (t.dataset.tab) {
      closeSheet(true, true);
      view = t.dataset.tab; gstate.id = null; currentDetail = null;
      history.pushState(null, "", location.pathname + location.search);
      render();
      return window.scrollTo(0, 0);
    }
    if (t.hasAttribute("data-about")) return openSheet("#aboutSheet");
    switch (t.id) {
      case "openFilters": case "gMoreFilters": renderFilters(); return openSheet("#filterSheet");
      case "resetFilters": view === "guide" ? resetGuide() : resetAll(); render(); return renderFilters();
      case "clearAll": case "emptyClear": resetAll(); return render();
      case "gClear": case "gEmptyClear": resetGuide(); return render();
      case "guideBack": return history.length > 1 ? history.back() : (location.hash = "tab=guides");
      case "calBtn": return icsFor(currentThing());
      case "shareBtn": {
        const e = currentThing(), url = location.href;
        if (navigator.share) return navigator.share({ title: e.title, text: e.title, url }).catch(() => {});
        return navigator.clipboard?.writeText(url).then(() => toast("Link copied"));
      }
    }
  });
  $("#scrim").addEventListener("click", () => closeSheet());

  /* ---------- Feedback: same Google Sheet (Apps Script) as kristinenga.com ---------- */
  const FEEDBACK_URL = "https://script.google.com/macros/s/AKfycbyFjO4g41_ifSHJQZTUxatJN6KvH2bSqb0Uv1YeFolmPfb0cl2yJuCfvTmzgYiPbQqS/exec";
  $("#feedbackForm").addEventListener("submit", async ev => {
    ev.preventDefault();
    const btn = $("#fbSubmit");
    btn.textContent = "Sending…"; btn.disabled = true;
    const data = {
      project: "CBR What's On",
      name: $("#fbName").value.trim(),
      email: $("#fbEmail").value.trim(),
      reaction: document.querySelector('input[name="fbReaction"]:checked')?.value || "",
      message: $("#fbMessage").value.trim(),
      date: new Date().toLocaleString("en-AU")
    };
    try {
      await fetch(FEEDBACK_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      $("#feedbackForm").hidden = true; $("#fbSuccess").hidden = false;
    } catch {
      btn.textContent = "Send feedback"; btn.disabled = false;
      toast("Couldn’t send. Check your connection and try again.");
    }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });
  document.addEventListener("change", e => {
    if (e.target.id === "pickDate") { state.date = e.target.value; render(); renderFilters(); }
    if (e.target.id === "sort") { state.sort = e.target.value; render(); }
  });
  let qt;
  $("#q").addEventListener("input", e => {
    clearTimeout(qt);
    qt = setTimeout(() => {
      const v = e.target.value.trim();
      view === "guide" ? (gstate.q = v) : (state.q = v);
      const pos = e.target.selectionStart; render(); e.target.focus(); e.target.setSelectionRange(pos, pos);
    }, 150);
  });

  /* ---------- Routing ---------- */
  function route() {
    closeSheet(true, true);
    const prevView = view, prevGuide = gstate.id;
    const deep = readHash();
    currentDetail = null;
    render();
    if (view !== prevView || gstate.id !== prevGuide) window.scrollTo(0, 0);
    if (deep?.startsWith("e:")) openEvent(deep.slice(2));
    else if (deep) { const [, g, i] = deep.split(":"); openItem(g, i); }
  }
  window.addEventListener("hashchange", route);

  /* ---------- Boot ---------- */
  // "Updated" date from the last Our CBR refresh (window.UPDATED in data/events.js).
  if (window.UPDATED) document.querySelectorAll("[data-updated]").forEach(el => { el.textContent = fmt(new Date(window.UPDATED + "T00:00:00"), { day: "numeric", month: "long", year: "numeric" }); });
  // Our CBR related stories: rebuilt guides open in the app; others link out.
  $("#related").innerHTML = T.related.map(l => {
    const g = GUIDES.find(x => x.id === guideFor(l.url));
    return g ? guideCard(g) : `<a class="guide-card" href="${l.url}" target="_blank" rel="noopener"><span class="gc-body"><span class="gc-title">${esc(l.label)} ↗</span></span></a>`;
  }).join("");
  renderGuideList();
  route();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
