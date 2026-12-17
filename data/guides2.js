// Second layer of Our CBR guides: the act.gov.au stories linked from the first set of guides.
// Structured from each story. Items keep the story's own outbound links; where a story gives no
// link for an item (e.g. meal deals), the app offers a map search instead.

Object.assign(window.SUBURB_REGION, {
  Belconnen: "belconnen", Cook: "belconnen", Hall: "belconnen", Kippax: "belconnen", Scullin: "belconnen", Strathnairn: "belconnen", Latham: "belconnen",
  Campbell: "central", Dickson: "central", Downer: "central", Forrest: "central", Hackett: "central", Manuka: "central", Narrabundah: "central",
  "O'Connor": "central", "Red Hill": "central", Reid: "central", Symonston: "central", Turner: "central", "Canberra": "central",
  Casey: "gungahlin", Crace: "gungahlin",
  Calwell: "tuggeranong", Gilmore: "tuggeranong", Gowrie: "tuggeranong", Tuggeranong: "tuggeranong",
  Pearce: "woden", Torrens: "woden", Woden: "woden", "Weston Creek": "woden", Wright: "woden"
});

(() => {
  const OC = "https://www.act.gov.au/our-canberra/latest-news";
  const R = {
    belconnen: "Belconnen", central: "Central Canberra", gungahlin: "Gungahlin", tuggeranong: "Tuggeranong",
    woden: "Woden, Weston Creek & Molonglo", bush: "Bush & national parks", various: "Across Canberra", nearby: "Further afield", unknown: "Location TBC"
  };
  const PRICE = { free: "Free", low: "Gold coin / low cost", paid: "Paid", check: "Price on website" };
  const DAYS = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
  const L = (label, url) => ({ label, url });

  const G = [];

  /* ---------------- Budget-friendly activities ---------------- */
  G.push({
    id: "budget", category: "family", url: `${OC}/2026/march/budget-friendly-activities-to-keep-the-kids-busy`,
    aliases: [`${OC}/2026/october/budget-friendly-activities-to-keep-the-kids-busy`],
    title: "Budget-friendly activities to keep the kids busy", date: "2026-10-08", emoji: "🪁", color: "#4f7a28",
    intro: "Free and affordable family activities. Check pricing and availability with each venue before you go.",
    primary: "kind",
    filters: [
      { key: "kind", label: "Type", options: { museum: "Museums & galleries", outdoors: "Great outdoors", walk: "Bushwalks & trails", play: "Play spaces", reading: "Story time", ideas: "More ideas" } },
      { key: "price", label: "Price", options: PRICE },
      { key: "setting", label: "Setting", options: { indoor: "Indoors", outdoor: "Outdoors" } },
      { key: "region", label: "Where", options: R }
    ],
    items: [
      // [id, title, suburb|region, kind, price, setting, summary, links, when]
      ["cmag", "Canberra Museum and Gallery", "Civic", "museum", "check", "indoor", "Local artists, plus the ‘Hop In!’ exhibition for kids aged 3–12.", [L("CMAG", "http://www.cmag.com.au")]],
      ["glassworks", "Canberra Glassworks", "Kingston", "museum", "check", "indoor", "Sit in the public gallery and watch glass artists at work.", [L("Canberra Glassworks", "https://canberraglassworks.com/")]],
      ["libraries", "Libraries ACT", "@various", "museum", "free", "indoor", "From Story Time to Giggle and Wiggle, there’s always something on.", [L("Libraries ACT", "https://www.library.act.gov.au")]],
      ["awm", "Australian War Memorial", "Campbell", "museum", "free", "indoor", "Entry is free; check the website for what’s on.", [L("Plan your visit", "https://www.awm.gov.au/visit/plan")]],
      ["aph", "Parliament House", "Capital Hill", "museum", "free", "indoor", "Learn about the flag, the architecture and gardens, and tour the building. Free except some special exhibitions.", [L("Visit Parliament", "https://www.aph.gov.au/visit_parliament")]],
      ["drill-hall", "Drill Hall Gallery", "Acton", "museum", "check", "indoor", "Music, exhibitions and events.", [L("What’s on", "https://dhg.anu.edu.au/whats-on")]],
      ["nga", "National Gallery of Australia", "Parkes", "museum", "free", "indoor", "Free admission (some major exhibitions are ticketed). Rosalie’s Studio for kids runs until 14 February 2027.", [L("NGA", "https://nga.gov.au/"), L("Rosalie’s Studio", "https://nga.gov.au/events/rosalies-studio")]],
      ["npg", "National Portrait Gallery", "Parkes", "museum", "check", "indoor", "Inspiration for budding young artists.", [L("Plan your visit", "https://www.portrait.gov.au/content/plan-your-visit")]],
      ["mint", "Royal Australian Mint", "Deakin", "museum", "check", "indoor", "See where every Australian coin is made — and make your own.", [L("Royal Australian Mint", "https://www.ramint.gov.au")]],
      ["arboretum", "National Arboretum Canberra", "Molonglo Valley", "outdoors", "check", "outdoor", "Pod Playground, kite flying, bonsai and a bite to eat.", [L("National Arboretum", "https://www.nationalarboretum.act.gov.au")]],
      ["nla", "National Library of Australia", "Parkes", "museum", "check", "indoor", "Exhibitions, workshops and school holiday activities.", [L("NLA", "https://www.nla.gov.au")]],
      ["nfsa", "National Film and Sound Archive", "Acton", "museum", "check", "indoor", "Events and exhibitions.", [L("NFSA", "https://www.nfsa.gov.au/")]],
      ["high-court", "High Court of Australia", "Parkes", "museum", "check", "indoor", "40 m high ceilings, the Great Hall and three courtrooms.", [L("High Court", "https://www.hcourt.gov.au/")]],
      ["geoscience", "Geoscience Australia", "Symonston", "museum", "check", "indoor", "Public displays, a library and gardens covering Earth’s 4,600 million year history.", [L("Visiting GA", "https://www.ga.gov.au/about/visiting-ga")]],
      ["cotter", "Cotter", "@bush", "outdoors", "check", "outdoor", "Riverside reserve and campground.", [L("Cotter campground", "https://www.parks.act.gov.au/find-a-park/murrumbidgee-river-corridor/cotter-campground")]],
      ["namadgi", "Namadgi National Park", "@bush", "outdoors", "check", "outdoor", "The ACT’s national park.", [L("Namadgi", "https://www.parks.act.gov.au/find-a-park/namadgi-national-park")]],
      ["tidbinbilla", "Tidbinbilla", "@bush", "outdoors", "check", "outdoor", "Nature reserve with wildlife and walks, including Gibraltar Peak.", [L("Tidbinbilla", "https://www.tidbinbilla.act.gov.au")]],
      ["jerra-wetlands", "Jerrabomberra Wetlands", "Fyshwick", "outdoors", "check", "outdoor", "Wetlands nature reserve.", [L("Jerrabomberra Wetlands", "https://www.jerrabomberrawetlands.org.au")]],
      ["mulligans", "Wildbark and Mulligans Flat Woodland Sanctuary", "Throsby", "outdoors", "check", "outdoor", "Woodland sanctuary.", [L("Wildbark", "https://www.wildbark.org")]],
      ["stromlo-obs", "Mt Stromlo Observatory", "@woden", "outdoors", "check", "outdoor", "ANU’s historic observatory.", [L("Mt Stromlo Observatory", "https://rsaa.anu.edu.au/about/observatories/mount-stromlo-observatory")]],
      ["beijing-garden", "Beijing Garden, Lennox Gardens", "Yarralumla", "outdoors", "free", "outdoor", "A Chinese garden in Lennox Gardens district park.", [L("Lennox Gardens", "https://www.parks.act.gov.au/find-a-park/urban-parks/lennox-gardens-district-park")]],
      ["anbg", "Australian National Botanic Gardens", "Acton", "outdoors", "check", "outdoor", "Stroll through the rainforest or enjoy a meal in the gardens.", [L("ANBG", "https://www.anbg.gov.au/gardens")]],
      ["summer-guide", "Parks ACT summer fun activity guide", "@various", "ideas", "free", "outdoor", "More outdoor ideas from Parks ACT.", [L("Summer fun activity guide", "https://www.parks.act.gov.au/home/features/your-summer-fun-activity-guide"), L("Parks ACT", "https://www.parks.act.gov.au/home")]],
      ["booroomba", "Booroomba Rocks", "@bush", "walk", "free", "outdoor", "Granite outcrops in Namadgi.", [L("Booroomba Rocks", "https://visitcanberra.com.au/attractions/596d97665dced46634f54e7e/booroomba-rocks")]],
      ["one-tree-hill", "One Tree Hill Lookout Walk", "Hall", "walk", "free", "outdoor", "Lookout walk near Hall.", [L("Trail details", "https://australianhiker.com.au/trails/one-tree-hill-act-8-4-km")]],
      ["shepherds", "Shepherds Lookout", "@belconnen", "walk", "free", "outdoor", "Lookout over the Murrumbidgee.", [L("Explore Shepherds Lookout", "https://www.parks.act.gov.au/home/features/explore-shepherds-lookout")]],
      ["mt-pleasant", "Mount Pleasant Lookout", "Campbell", "walk", "free", "outdoor", "Heritage trail lookout.", [L("Mt Pleasant", "https://www.canberratracks.act.gov.au/heritage-trails/track-3-looking-at-canberra/mt-pleasant")]],
      ["mt-taylor", "Mount Taylor", "Kambah", "walk", "free", "outdoor", "Popular summit walk in the south.", [L("Mount Taylor", "https://www.parks.act.gov.au/find-a-park/canberra-nature-park/mount-taylor-nature-reserve")]],
      ["mt-ainslie", "Mount Ainslie", "Campbell", "walk", "free", "outdoor", "Classic lookout over the city.", [L("Mt Ainslie lookout", "https://www.canberratracks.act.gov.au/heritage-trails/track-3-looking-at-canberra/mt-ainslie-lookout")]],
      ["centenary-trail", "Centenary Trail", "@various", "walk", "free", "outdoor", "A long-distance trail around Canberra, walked in sections.", [L("Centenary Trail", "https://www.parks.act.gov.au/find-a-park/canberra-centenary-trail")]],
      ["mtb", "Mountain biking at Stromlo, Kowen or Sparrow Hill", "@various", "walk", "check", "outdoor", "Mountain bike trails around Canberra.", [L("Stromlo Forest Park", "https://www.stromloforestpark.act.gov.au")]],
      ["great-walks", "Great Canberra walks to tick off your list", "@various", "walk", "free", "outdoor", "More walks from Our CBR.", [L("Great Canberra walks", `${OC}/2026/february/great-canberra-walks-to-tick-off-your-list`)]],
      ["weston-park", "Weston Park", "Yarralumla", "play", "free", "outdoor", "Shared bike paths and water play.", [L("Weston Park", "https://www.parks.act.gov.au/find-a-park/urban-parks/weston-park")]],
      ["play-station", "Yarralumla Play Station", "Yarralumla", "play", "paid", "outdoor", "Petting zoo, mini train, maze, mini golf and café. Ticketed entry.", [L("Yarralumla Play Station", "https://www.yarraps.com.au")]],
      ["playup", "PlayUP at MOAD", "Parkes", "play", "low", "indoor", "Quiet indoor play with books, craft, a kids’ play café and a discovery centre. Gold coin donation.", [L("PlayUP", "https://www.moadoph.gov.au/exhibitions/playup")]],
      ["playgrounds", "500+ playgrounds", "@various", "play", "free", "outdoor", "Visit one near you or find a new favourite.", [L("Canberra’s favourite playgrounds", `${OC}/2026/february/canberras-favourite-playgrounds`)]],
      ["libraries-online", "Free online fun with your library card", "@various", "ideas", "free", "indoor", "Too hot, cold or wet? Your Libraries ACT card unlocks free online entertainment.", [L("Free ways to stay entertained", `${OC}/2025/july/free-ways-to-stay-entertained-with-Libraries-ACT`)]],
      ["markets", "Canberra’s markets", "@various", "ideas", "check", "outdoor", "Local produce and makers for a lovely day out.", [L("The ultimate Canberra markets guide", `${OC}/2026/september/the-ultimate-canberra-markets-guide`)]],
      ["eat-kids", "Places to eat with kids", "@various", "ideas", "check", "indoor", "Canberra’s best family-friendly places to eat.", [L("Best places to eat with kids", `${OC}/2026/august/canberras-best-places-to-eat-with-kids`)]],
      ["picnic", "Picnic and BBQ spots", "@various", "ideas", "free", "outdoor", "Pack a picnic, grab a soccer ball and head out.", [L("10 picnic spots in Canberra", `${OC}/2026/september/10-picnic-spots-in-canberra`)]],
      ["book-cow", "The Book Cow story time", "Kingston", "reading", "free", "outdoor", "Free story time in Green Square for kids under five. No need to book.", [L("The Book Cow events", "https://www.bookcow.com.au/events")], "Tue & Thu, 11 am"],
      ["nma-story", "National Museum story time", "Acton", "reading", "free", "indoor", "Free 15-minute sessions in the workshop next to the Discovery Centre. Drop in; places limited.", [L("Discovery Centre", "https://www.nma.gov.au/whats-on/fairfax-discovery-centre")], "Tue–Thu 10.30 am, school term"],
      ["naa-story", "Murrulangalang story time", "Parkes", "reading", "free", "indoor", "Free session at the National Archives with sensory toys — great for babies and children of all abilities.", [L("Murrulangalang story time", "https://www.naa.gov.au/visit-us/events-and-exhibitions/murrulangalang-storytime")], "Wednesdays 10.15 am (not school holidays)"],
      ["libraries-story", "Story Time at Libraries ACT", "@various", "reading", "free", "indoor", "Weekly story sessions at library branches.", [L("Story Time sessions", "https://librariesact.spydus.com/cgi-bin/spydus.exe/ENQ/OPAC/EVSESENQ?QRY=%20EVSEVKW%3A%20%28STORY%20%2B%20TIME%29%20%2B%20EVSSTATUS%3A%20A%20%2B%20EVSCFLG%3A%200&QRYTEXT=Story%20Time&SORTS=ESD.SDTE%5DESD.STIM&SEARCH_FORM=%2Fcgi-bin%2Fspydus.exe%2FMSGTRN%2FWPAC%2FEVENTS%3FHOMEPRMS%3DEVSESPARAMS&FORM_DESC=Events")]]
    ].map(([id, title, loc, kind, price, setting, summary, links, when]) => ({
      id, title, ...place(loc), summary, links, when: when || { museum: "Museums & galleries", outdoors: "Outdoors", walk: "Bushwalk", play: "Play", reading: "Story time", ideas: "Ideas" }[kind],
      tags: { kind: [kind], price: [price], setting: [setting] }
    }))
  });

  /* ---------------- Accessible family activities ---------------- */
  const ACC = { wheel: "Wheelchair-friendly paths", hire: "Wheelchair or scooter hire", hearing: "Hearing loop or assistance", vision: "Vision supports", sensory: "Sensory supports", sunflower: "Sunflower lanyards", parking: "Accessible parking", toilets: "Accessible toilets" };
  G.push({
    id: "accessible", category: "family", url: `${OC}/2026/march/accessible-family-activities-in-canberra`,
    title: "Accessible family activities in Canberra", date: "2026-03-22", emoji: "♿", color: "#1f5f99",
    intro: "Family attractions and spaces that are inclusive for people with physical and sensory disability and access needs.",
    primary: "access",
    filters: [
      { key: "access", label: "Access features", options: ACC },
      { key: "kind", label: "Type", options: { nature: "Nature & outdoors", museum: "Galleries & museums", events: "Events & venues" } },
      { key: "region", label: "Where", options: R }
    ],
    items: [
      ["tracks", "Canberra’s best accessible tracks", "@various", "nature", ["wheel"], "Smooth, easy tracks for prams and wheelchairs.", [L("Accessible tracks", `${OC}/2025/august/canberras-best-accessible-tracks`)]],
      ["arboretum", "National Arboretum Canberra", "Molonglo Valley", "nature", ["wheel", "hire", "parking"], "Smooth wide paths link the playground and café, with All Access and Grade 1 sealed paths. Book a free wheelchair; disabled parking across the site.", [L("Arboretum accessibility", "https://www.nationalarboretum.act.gov.au/accessibility")]],
      ["boundless", "Boundless Playground", "Parkes", "nature", ["wheel", "parking", "toilets"], "Fully enclosed all-abilities playground by the lake, with easy parking and great toilets.", [L("Boundless Playground", "https://www.nca.gov.au/attractions/boundless-playground")]],
      ["tidbinbilla", "Tidbinbilla Nature Reserve", "@bush", "nature", ["wheel", "hire", "parking", "toilets"], "Hire a TrailRider all-terrain wheelchair. The Sanctuary and Eucalypt Forest have accessible toilets, parking and paved paths; the Nature Discovery Playground has a bird’s nest swing.", [L("Visit Tidbinbilla", "https://www.tidbinbilla.act.gov.au/visit")]],
      ["zoo", "National Zoo & Aquarium", "Yarralumla", "nature", ["wheel"], "Accessible pathways and ramps (some sloped and gravel). AdventureLand has a wheelchair-accessible playhouse and harnessed swings.", [L("Zoo accessibility", "https://www.nationalzoo.com.au/accessibility")]],
      ["anbg", "Australian National Botanic Gardens", "Acton", "nature", ["hire", "wheel"], "Hire a free wheelchair or electric mobility scooter. The Paperbark Treehouse has a ramp-accessible main platform.", [L("Getting here", "https://visit.anbg.gov.au/visit/visit-gardens/getting-here")]],
      ["dickson-pool", "Dickson Pool", "Dickson", "nature", ["wheel"], "Splash park, toddler pool, learn-to-swim pool and a heated 50 m pool with ramp access.", [L("Dickson Pool accessibility", "https://www.dicksonpool.com.au/venue/accessibility"), L("All aquatic and leisure facilities", "https://www.sport.act.gov.au/sport-facilities/aquatic-and-leisure-facilities")]],
      ["questacon", "Questacon", "Parkes", "museum", ["wheel", "hire", "hearing", "sensory"], "All galleries by ramp or lift; wheelchairs and prams for hire; seating in each gallery. Japan Theatre has a hearing loop; noise-cancelling headphones available.", [L("Accessibility and inclusion", "https://www.questacon.edu.au/visiting/accessibility-and-inclusion/sensory-sensitivity")]],
      ["nma", "National Museum of Australia", "Acton", "museum", ["wheel", "hire", "vision", "hearing", "sensory"], "Lifts to all levels, bookable wheelchairs and scooters, large-print maps and tactile guides, a hearing loop at the Information Desk, and Discovery Centre quiet hours.", [L("Accessibility", "https://www.nma.gov.au/visit#accessibility")]],
      ["nga", "National Gallery of Australia", "Parkes", "museum", ["hearing", "vision"], "Free programs for people with disability. Audio induction loops in key spaces; braille brochures with tactile maps.", [L("Accessibility", "https://nga.gov.au/visit/#accessibility")]],
      ["cockington", "Cockington Green Gardens", "Nicholls", "museum", ["wheel", "hire"], "Wheelchair- and walker-accessible miniature village on granite paths. Wheelchairs and scooters for hire.", [L("Visit us", "https://cockingtongreen.com.au/visit-us")]],
      ["aph", "Parliament House", "Capital Hill", "museum", ["wheel", "sunflower", "toilets"], "All public areas wheelchair accessible. Sunflower lanyards to borrow and a high-support accessible toilet and change facility.", [L("Plan your visit", "https://www.aph.gov.au/Visit_Parliament/Plan_your_Visit"), L("Hidden Disabilities Sunflower", "https://hdsunflower.com/au/insights/post/for-people-with-non-visible-disabilities")]],
      ["ctc", "Canberra Theatre Centre", "Civic", "events", ["hearing", "sensory", "vision"], "Book directly for seating help, audio description, mobility or hearing assistance. FM hearing units, selected Auslan-interpreted shows and Relaxed Performances.", [L("Access and special assistance", "https://canberratheatrecentre.com.au/your-visit/access-special-assistance")]],
      ["epic", "Exhibition Park in Canberra (EPIC)", "Mitchell", "events", ["parking", "toilets"], "Accessible parking near all major buildings, with accessible toilets and showers at every venue.", [L("EPIC accessibility", "https://exhibitionparkincanberra.com.au/visiting/accessibility")]],
      ["manuka", "Manuka Oval", "Griffith", "events", ["parking", "wheel"], "Accessible parking, wheelchair-accessible seating and lift access.", [L("Disabled access", "https://manukaoval.com.au/events/disabled-access")]],
      ["gio", "GIO Stadium Canberra", "Bruce", "events", ["parking", "wheel"], "Accessible parking, wheelchair-accessible seating and lift access.", [L("Accessibility", "https://giostadiumcanberra.com.au/events/venue-information/accessibility")]]
    ].map(([id, title, loc, kind, access, summary, links]) => ({
      id, title, ...place(loc), summary, links, when: { nature: "Nature & outdoors", museum: "Galleries & museums", events: "Events & venues" }[kind],
      tags: { access, kind: [kind] }
    }))
  });

  /* ---------------- Markets ---------------- */
  G.push({
    id: "markets", category: "food", url: `${OC}/2026/february/the-ultimate-canberra-markets-guide`,
    aliases: [`${OC}/2026/september/the-ultimate-canberra-markets-guide`],
    title: "The ultimate Canberra markets guide", date: "2026-09-10", emoji: "🧺", color: "#a1267d",
    intro: "Fresh produce, local makers, food and live music — markets on both sides of the lake.",
    primary: "day",
    filters: [
      { key: "day", label: "Day", options: DAYS },
      { key: "freq", label: "How often", options: { weekly: "Every week", monthly: "Monthly", occasional: "A few times a year", daily: "Most days" } },
      { key: "kind", label: "What’s there", options: { produce: "Fresh produce", makers: "Art, craft & makers", vintage: "Vintage & fashion", food: "Food & drink" } },
      { key: "feature", label: "Good for", options: { dogs: "Dog-friendly", kids: "Kids’ activities", music: "Live music" } },
      { key: "region", label: "Where", options: R }
    ],
    items: [
      ["crfm", "Capital Region Farmers Market", "Mitchell", "Exhibition Park in Canberra (EPIC)", "Almost every Saturday, 7–11.30 am", ["sat"], "weekly", ["produce", "food"], [], "Over 20 years connecting local producers with Canberrans: fruit, veg, fish, meat, flowers, baked goods, dairy and more, plus prepared food and coffee.", [L("Find out more", "https://capitalregionfarmersmarket.com.au"), L("Market dates", "https://capitalregionfarmersmarket.com.au/events")]],
      ["sly-fox", "Sly Fox Market", "Belconnen", "Emu Bank, by Lake Ginninderra", "Third Saturday of the month", ["sat"], "monthly", ["makers", "vintage", "food"], ["music"], "Arts, crafts, vintage and second-hand clothing, food, music and books, organised by Sly Fox Coffee.", [L("Find out more", "https://www.marketsguide.com.au/markets/sly-fox-market-at-emu-bank")]],
      ["southside", "Southside Farmers Market", "Phillip", "Canberra College, Launceston Street", "Every Sunday, 7–11.30 am", ["sun"], "weekly", ["produce", "food"], [], "A smaller farmers market with a strong community feel.", [L("Find out more", "https://www.facebook.com/SouthsideFarmersMarketCanberra")]],
      ["handmade", "Handmade Market", "Mitchell", "Exhibition Park in Canberra (EPIC)", "Quarterly", [], "occasional", ["makers", "food"], [], "Over 260 small businesses: homewares, fashion, artworks and a gourmet food hall.", [L("Find out more", "https://handmadecanberra.com.au")]],
      ["obdm", "Old Bus Depot Markets", "Kingston", "21 Wentworth Avenue", "Every Sunday, 9.30 am–2.30 pm", ["sun"], "weekly", ["makers", "vintage", "food"], [], "In a beautiful industrial building, with a strong arts, crafts and collectibles presence.", [L("Find out more", "https://obdm.com.au")]],
      ["haig-park", "Haig Park Village Markets", "Braddon", "Haig Park", "Every Sunday, 8 am–2 pm", ["sun"], "weekly", ["food", "makers"], ["dogs", "kids"], "Community atmosphere, great food, dogs welcome and kids’ activities, especially in school holidays.", [L("Find out more", "https://haigparkvillagemarkets.com.au")]],
      ["hartley-hall", "Hartley Hall Markets", "Hall", "Hall Showground, Hall Street", "First Sunday of the month (not January), 9 am–2 pm", ["sun"], "monthly", ["produce", "makers"], ["dogs", "kids", "music"], "Small-town country markets. Gold coin entry supports Hartley Lifecare; showgrounds are accessible.", [L("Find out more", "https://www.hartley.org.au/markets")]],
      ["little-burley", "The Little Burley Market", "Parkes", "Commonwealth Place, Queen Elizabeth Terrace", "First Saturday of the month, 9 am–2 pm", ["sat"], "monthly", ["food", "makers"], ["dogs"], "Possibly Canberra’s most scenic market, on the shore of Lake Burley Griffin.", [L("Find out more", "https://thelittleburleymarket.com.au")]],
      ["fyshwick", "Fyshwick Fresh Food Markets", "Fyshwick", "Mildura Street", "Thursday–Sunday, 7 am–5.30 pm", ["thu", "fri", "sat", "sun"], "daily", ["produce", "food"], [], "Canberra’s first farmers market: delis, bakeries, cafes, produce and Book Lovers Lane.", [L("Find out more", "https://www.fyshwickmarkets.com.au")]],
      ["capital-food", "Capital Food Market", "Belconnen", "10 Lathlain Street", "Traders Wed–Sun 8 am–6 pm; dining daily", ["mon", "tue", "wed", "thu", "fri", "sat", "sun"], "daily", ["produce", "food"], ["kids"], "The revamped Belconnen Fresh Food Markets: produce, delis, dining, gelato and books. Kids’ activities on the first Saturday.", [L("Find out more", "https://capitalfoodmarket.com.au")]],
      ["trash-treasure", "Trash and Treasure Market Jamison", "Macquarie", "Jamison shops car park, Bowman Street", "Every Sunday, 7 am–12 pm", ["sun"], "weekly", ["produce", "vintage"], [], "Canberra’s longest-running community treasure hunt: produce, plants, clothes, books, toys and tools.", [L("Find out more", "https://www.marketsguide.com.au/markets/trash-and-treasure-market-jamison")]],
      ["lakeside", "Lakeside Markets", "Greenway", "Lake Tuggeranong College, 123 Cowlishaw Street", "Fourth Sunday of the month, 9 am–2 pm", ["sun"], "monthly", ["makers", "food"], ["dogs", "kids", "music"], "Local products, food, arts and crafts, live music and kids’ activities by the lake.", [L("Check dates", "https://www.lakesidemarkets.com.au/"), L("Facebook", "https://www.facebook.com/p/Lakeside-Markets-61580673187239/")]],
      ["for-purpose", "For Purpose Markets", "Dickson", "DKB Community Hall, 8 Hawdon Place", "First Saturday of the month, 10 am–2 pm", ["sat"], "monthly", ["makers", "food"], [], "Canberra’s for-purpose and social enterprise businesses: gifts, food, art and workshops.", [L("Find out more", "https://www.forpurposemarkets.com.au/")]],
      ["pints-produce", "Pints and Produce Fruit and Veg Market", "Fyshwick", "Capital Brewing Co, 1 Dairy Road", "Sundays, 12–4 pm", ["sun"], "weekly", ["produce"], ["kids"], "$40 for all the fruit and veg you can fit in a box. Face painting and a raffle each week.", [L("Find out more", "https://capitalbrewing.co/pages/pints-and-produce")]],
      ["forage", "The Forage", "@various", "Various locations", "A few times a year", [], "occasional", ["food"], ["music"], "Dozens of local food and drink businesses, often with live music.", [L("Find out more", "https://www.theforage.com.au")]],
      ["good-goodies", "Good Goodies Flea Market", "Downer", "Gang Gang Café forecourt, Downer shops", "Last Sunday of the month (not December), 3–6 pm", ["sun"], "monthly", ["vintage", "makers"], [], "Art, clothes, books, jewellery, vinyl and handmade gifts.", [L("Find out more", "https://www.facebook.com/events/shop-42-frencham-place-downer-canberra-act-australia-australian-capital-territor/good-goodies-flea-market/1885187281978580")]],
      ["three-sixty", "Three Sixty Fashion Market", "Kingston", "The Fitters' Workshop, Printers Way", "A few times a year", [], "occasional", ["vintage"], [], "Sustainable fashion: vintage, retro and pre-loved.", [L("Find out more", "https://threesixtyfm.com/")]],
      ["canberra-fashion", "Canberra Fashion Market", "Kingston", "The Fitters' Workshop, Printers Way", "A few times a year", [], "occasional", ["vintage"], [], "Designer and vintage clothing and accessories; only quality new or gently-used goods.", []],
      ["harmonie", "Harmonie German Club Markets", "Narrabundah", "49 Jerrabomberra Avenue", "About three times a year", [], "occasional", ["food"], ["kids", "music"], "European market culture: German beers, wines, cakes and groceries, live entertainment and a jumping castle.", [L("Find out more", "https://harmonieclub.com.au/german-markets/")]],
      ["calwell", "Calwell Monthly Market", "Calwell", "Calwell Shopping Centre, 7 Webber Crescent", "Third Saturday of the month, 9 am–2 pm", ["sat"], "monthly", ["makers"], [], "Local makers and small businesses, with a different theme each month.", [L("Find out more", "https://www.marketsguide.com.au/markets/calwell-monthly-market")]]
    ].map(([id, title, suburb, address, when, day, freq, kind, feature, summary, links]) => ({
      id, title, ...place(suburb), address, when, summary, links,
      note: id === "good-goodies" ? "The story lists this market on the last Sunday but also mentions “Saturday afternoon vibes”. Check the event page." : "",
      tags: { day, freq: [freq], kind, feature }
    }))
  });

  /* ---------------- Live music ---------------- */
  G.push({
    id: "live-music", category: "out", url: `${OC}/2025/may/your-guide-to-live-music-in-canberra`,
    title: "Your guide to live music in Canberra", date: "2026-05-08", emoji: "🎸", color: "#b4235f",
    intro: "Over 20 venues for local gigs, jazz nights, classical concerts and big touring acts.",
    primary: "region",
    filters: [
      { key: "region", label: "Where", options: R },
      { key: "style", label: "Style", options: { band: "Bands & gigs", jazz: "Jazz", classical: "Classical", touring: "Big touring acts", acoustic: "Acoustic & local", dj: "DJs & club nights", comedy: "Comedy & cabaret" } },
      { key: "night", label: "Regular nights", options: { tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" } },
      { key: "kind", label: "Venue", options: { pub: "Pubs & bars", club: "Clubs", hall: "Theatres & concert halls" } },
      { key: "family", label: "Family", options: { yes: "Family-friendly" } }
    ],
    items: [
      ["baso", "The Baso", "Belconnen", "pub", ["band", "touring"], [], "Underground vibes and some of the biggest touring acts in Canberra (formerly the Basement).", "https://www.thebaso.com.au"],
      ["pot-belly", "The Pot Belly", "Belconnen", "pub", ["band", "acoustic"], [], "Feels like a house party, from rock gigs to acoustic nights.", "https://www.potbellybar.com.au"],
      ["george-harcourt", "The George Harcourt Inn", "Nicholls", "pub", ["acoustic", "band"], ["wed", "fri", "sun"], "Great music and support for up-and-coming local talent.", "https://www.georgeharcourt.com"],
      ["gang-gang", "Gang-Gang Café & Bar", "Downer", "pub", ["jazz", "band", "comedy"], ["fri"], "Friday night jazz jams, debut tours, comedy and trivia.", "https://ganggangcafe.com.au/events"],
      ["dickson-taphouse", "Dickson Taphouse", "Dickson", "pub", ["acoustic"], ["fri", "sun"], "Live music and craft beer on Friday nights and Sundays.", "https://www.facebook.com/DicksonTaphouse"],
      ["old-canberra-inn", "The Old Canberra Inn", "Lyneham", "pub", ["acoustic", "jazz", "band"], ["wed", "thu", "fri", "sat", "sun"], "Local bands Wednesday to Sunday; a family-friendly meal with quiet jazz or acoustic music.", "https://www.oldcanberrainn.com.au", true],
      ["polish-club", "White Eagle Polish Club (Live at the Polo)", "O'Connor", "club", ["acoustic", "band"], [], "Intimate acoustic sets and band nights from local and international musicians.", "https://www.facebook.com/thepololive"],
      ["uc", "UC Refectory and UC Hub", "Bruce", "hall", ["touring", "band"], [], "Top international and national talent across all genres; new ucliveˣ lineups monthly.", "https://ucx.canberra.edu.au/life-at-uc/live-music.html"],
      ["smiths-belco", "Smith's@Belco", "Belconnen", "hall", ["band", "touring"], [], "Monthly live music at Belco Arts: touring acts with local support.", "https://www.belcoarts.com.au/smiths-belco/"],
      ["smiths", "Smith's Alternative", "Canberra City", "pub", ["band", "comedy", "acoustic"], [], "Iconic venue for music, comedy, poetry, cabaret and performance art.", "https://www.smithsalternative.com"],
      ["molly", "Molly Bar", "Canberra City", "pub", ["jazz"], ["tue", "wed", "thu", "fri"], "Jazz four nights a week: solo piano Tuesdays, Chicago-style jam Wednesdays, guests Thursdays, Straight, No Chaser Fridays.", "https://molly.bar"],
      ["fun-time-pony", "Fun Time Pony", "Canberra City", "pub", ["band", "comedy"], ["sat"], "Dance floor, trivia, comedy and local bands every Saturday.", "https://www.funtimepony.com.au"],
      ["shadows", "Shadows Night Club", "Canberra City", "club", ["dj", "band"], [], "DJs and bands: New Wave, Darkwave, Post-Punk, Goth and more, in the Sydney Building.", "https://www.facebook.com/p/Shadows-Night-Club-Canberra-61557587272084"],
      ["squeaky-clean", "Squeaky Clean Bar", "Canberra City", "pub", ["band"], [], "Burgers and live music above Verity Lane.", "https://www.squeakycleanbar.com"],
      ["king-omalleys", "King O’Malley’s", "Canberra City", "pub", ["acoustic", "band"], [], "Live local music in the heart of Civic.", "https://kingomalleys.com.au"],
      ["dissent", "Dissent Café & Bar", "Canberra City", "pub", ["band", "acoustic"], [], "Café by day, dive bar by night, with an eclectic mix of live music.", "https://www.dissentcafeandbar.com.au"],
      ["pjs-city", "P.J O’Reilly’s (City)", "Canberra City", "pub", ["dj", "acoustic"], [], "Irish pub with DJs and acoustic performers.", "https://pjsinthecity.com/"],
      ["street-theatre", "The Street Theatre", "Canberra City", "hall", ["acoustic", "comedy"], [], "A powerhouse for national and emerging talent.", "https://www.thestreet.org.au"],
      ["llewellyn", "Llewellyn Hall", "Acton", "hall", ["classical", "touring"], [], "ANU School of Music: Canberra Symphony Orchestra, Australian Chamber Orchestra, Musica Viva and more.", "https://llewellynhall.com.au"],
      ["ctc", "Canberra Theatre Centre", "Civic", "hall", ["touring"], [], "Everything from Bluey to Paul Kelly.", "https://canberratheatrecentre.com.au/whats-on", true],
      ["nccc", "National Convention Centre", "Canberra City", "hall", ["touring"], [], "The capital’s largest venue for major artists.", "https://nccc.com.au/upcoming-events"],
      ["irish-club", "Canberra Irish Club", "Weston", "club", ["band", "acoustic"], ["fri"], "Canberra and regional talent every Friday, plus monthly traditional Irish music.", "https://www.irishclub.com.au", true],
      ["rose-cottage", "Rose Cottage", "Gilmore", "pub", ["acoustic", "band"], [], "Local talent by the fire or in the courtyard.", "https://www.facebook.com/rosecottagecanberra"],
      ["tugg-arts", "Tuggeranong Arts Centre", "Greenway", "hall", ["jazz", "acoustic"], [], "Jazz, First Nations open-mic nights and funk shows by the lake.", "https://tuggeranongarts.com"],
      ["durham", "The Durham Pub", "Kingston", "pub", ["acoustic"], ["sat"], "Karaoke every second Saturday night.", "https://thedurhampub.com.au"],
      ["harmonie", "Harmonie German Club", "Narrabundah", "club", ["touring", "band"], [], "Hosted Cold Chisel, INXS and AC/DC; still a destination for local, interstate and international acts.", "https://harmonieclub.com.au"],
      ["wesley", "Wesley Music Centre", "Forrest", "hall", ["classical"], ["wed"], "Classical and chamber music, including a Wednesday lunchtime concert series.", "https://www.wesleymusiccanberra.org"],
      ["pjs-tugg", "P.J O’Reilly’s (Tuggeranong)", "Greenway", "pub", ["dj", "acoustic"], [], "Irish pub with DJs and acoustic performers.", "https://www.pjstugg.com/"],
      ["music-act", "Find a gig: Music ACT & Events ACT", "@various", "hall", [], [], "Resources to discover acts and genres.", "https://www.musicact.com.au/"]
    ].map(([id, title, loc, kind, style, night, summary, url, fam]) => ({
      id, title, ...place(loc), summary, when: night.length ? "Live: " + night.map(n => DAYS[n].slice(0, 3)).join(", ") : { pub: "Pub & bar", club: "Club", hall: "Theatre & concert hall" }[kind],
      links: id === "music-act" ? [L("Music ACT", url), L("Events ACT", "https://events.canberra.com.au/")] : [L("Venue website", url)],
      tags: { style, night, kind: [kind], family: fam ? ["yes"] : [] }
    }))
  });

  /* ---------------- Running ---------------- */
  G.push({
    id: "running", category: "active", url: `${OC}/2025/november/the-canberrans-guide-to-running`,
    aliases: [`${OC}/2026/july/the-canberrans-guide-to-running`],
    title: "The Canberran’s guide to running", date: "2026-07-23", emoji: "🏃", color: "#c2571a",
    intro: "Parkruns, run clubs, events, training programs and tracks — for beginners and experienced runners.",
    primary: "kind",
    filters: [
      { key: "kind", label: "Type", options: { parkrun: "parkruns", club: "Run clubs", event: "Events & races", training: "Training programs", track: "Athletics tracks", places: "Places to run" } },
      { key: "who", label: "Good for", options: { beginners: "Beginners", women: "Women", lgbt: "LGBTQIA+ & allies", disability: "People with disability", kids: "Kids", dogs: "Bring your dog", walkers: "Walkers & prams" } },
      { key: "day", label: "Day", options: { fri: "Friday", sun: "Sunday", daily: "Every day" } },
      { key: "region", label: "Where", options: R }
    ],
    items: [
      ["find-park", "Find a park to run in", "@various", "places", [], [], "Over 90 parks; the Find a Park map shows what you can do in each.", [L("Find a park", "https://www.parks.act.gov.au/find-a-park")]],
      ...[["woden", "Woden Town parkrun", "@woden"], ["wagi", "Wagi Bridge parkrun", "@unknown"], ["gungahlin", "Gungahlin parkrun", "Gungahlin"], ["umbagong", "Umbagong District parkrun", "Latham"],
        ["ginninderra", "Ginninderra parkrun", "@belconnen"], ["mt-ainslie", "Mount Ainslie parkrun", "Campbell"], ["burley", "Burley Griffin parkrun", "@central"], ["coombs", "Coombs parkrun", "Coombs"],
        ["tuggeranong", "Tuggeranong parkrun", "@tuggeranong"], ["point-hut", "Point Hut Pond parkrun", "Gordon"]]
        .map(([id, t, loc]) => ["pr-" + id, t, loc, "parkrun", ["beginners", "walkers"], [], "No time limit and no one finishes last — or chase a personal best.", [L("parkrun Australia", "https://www.parkrun.com.au")]]),
      ["sri-chinmoy", "Sri Chinmoy events", "@various", "event", [], [], "Trail 100, fun runs, a triple triathlon and more.", [L("Sri Chinmoy Canberra events", "https://au.srichinmoyraces.org/events/canberra")]],
      ["colour-frenzy", "Canberra Colour Frenzy", "@unknown", "event", ["beginners", "kids"], [], "Non-competitive and colourful — run, walk or skip. Back in 2027.", [L("Colour Frenzy", "https://colourfrenzy.com.au/")]],
      ["fun-run", "The Canberra Times Fun Run", "@unknown", "event", ["beginners"], [], "A flat course that’s great for beginners; every runner gets a medal.", [L("Run Canberra", "https://solemotive.com/pages/run-canberra")]],
      ["marathon", "The Canberra Times Canberra Marathon", "@unknown", "event", [], [], "Five courses for all levels.", [L("Event festival", "https://solemotive.com/pages/our-events")]],
      ["stromlo-fest", "Stromlo Running Festival", "Wright", "event", [], [], "From 5 km to a marathon on wide trails with plenty of vertical.", [L("Stromlo Running Festival", "https://stromlorunningfestival.com.au")]],
      ["capital-coast", "Capital to Coast", "@nearby", "event", [], [], "A multi-stage 100 km race from Canberra to the NSW South Coast, solo or in relay teams of up to four.", [L("Capital to Coast", "https://www.capitaltocoast.com.au")]],
      ["peace-walk", "Aussie Peace Walk", "@unknown", "event", ["walkers"], [], "A two-day intercultural walking festival with tracks from 7 km to 42 km.", [L("Aussie Peace Walk", "https://aussiepeacewalk.com.au")]],
      ["canberra-runners", "Canberra Runners", "@various", "club", [], [], "Several groups to suit your schedule.", [L("Canberra Runners", "https://canberrarunners.org.au")]],
      ["resilience", "Running for Resilience", "@various", "club", ["beginners", "walkers"], ["daily"], "Runners, walkers and strollers welcome; at least one run every day, usually followed by a coffee.", [L("First time?", "https://www.runningforresilience.com/first-time")]],
      ["sundaysesh", "SundaySeshCBR", "Barton", "club", ["dogs"], ["sun"], "Sunday runs from On Lake Café — bring your furry friend.", [L("Instagram", "https://www.instagram.com/sundayseshcbr")]],
      ["underground", "Underground Run Club", "@unknown", "club", [], ["sun"], "Social Sunday runs from Mocan and Green Grout, with coffee after.", [L("Instagram", "https://www.instagram.com/underground.runclub")]],
      ["valkyrie", "CBR Valkyrie Run Club", "Campbell", "club", ["women", "beginners"], [], "A safe, supportive social run club for women of all abilities. Meets outside Lager House at 5.30 or 6 pm.", [L("Instagram", "https://www.instagram.com/cbrvalkyrierunclub")]],
      ["dk-society", "DK Society", "Parkes", "club", [], ["fri"], "Fridays at 5.30 am from Blundells Cottage.", [L("Instagram", "https://www.instagram.com/dksocietyau/")]],
      ["frontrunners", "Canberra Frontrunners", "@various", "club", ["lgbt", "walkers"], [], "Inclusive running, walking and riding for LGBTQIA+ people and allies. Locations change.", [L("Next location", "https://www.canberrafrontrunners.com.au/home")]],
      ["pursuitxpression", "pursuitxpression 5 km", "Kingston", "club", ["beginners"], ["sun"], "Group 5 km from Good Neighbour café, Sundays 7.30 am. All welcome.", [L("Instagram", "https://www.instagram.com/p/Db7rugOz5ev/")]],
      ["lepi", "L'epi × WITH-ME Sunday run", "Yarralumla", "club", ["walkers", "beginners"], ["sun"], "Usually 5 km (or a 2.4 km walk) with pastries at the end.", [L("Next run date", "https://www.with-me.co/events")]],
      ["fit-act", "Females in Training ACT", "@various", "training", ["women", "beginners"], [], "Supported and self-driven programs, including ones aimed at Canberra events.", [L("Training programs", "https://www.fitact.org.au/training/programs")]],
      ["achilles", "Achilles Australia", "@various", "training", ["disability"], [], "Regular, safe and supported training for Australians with disability.", [L("Achilles Canberra", "https://www.achillesaustralia.org.au/canberra/")]],
      ["peak", "Peak Performance Running", "@various", "training", [], [], "Weekly guidance and advice for your running goals.", [L("Find out more", "https://www.capitalpeakperformance.com.au/peakperformancerunning")]],
      ["eager2elite", "Eager2Elite", "@various", "training", [], [], "Individual programs with one-on-one coaching.", [L("How it works", "https://www.eager2elite.com")]],
      ["capital-athletics", "Capital Athletics & Little Athletics", "@various", "training", ["kids"], [], "Coaching, events and support; Little Athletics for young runners.", [L("Capital Athletics", "https://www.capitalathletics.au/")]],
      ["de-castella", "Robert de Castella Cross Country Track", "Wright", "track", [], [], "Grass track at Stromlo Forest Park.", []],
      ["dickson-fields", "Dickson District Playing Fields", "Dickson", "track", [], [], "Grass track on Antill Street.", []],
      ["woden-park", "Woden Park", "Phillip", "track", [], [], "Synthetic track on Ainsworth Street.", []],
      ["nicholls-field", "Nicholls Synthetic Sports Field", "Nicholls", "track", [], [], "Synthetic track on Kelleway Avenue.", []],
      ["ais-track", "AIS Track and Field Centre", "Bruce", "track", [], [], "Synthetic track on Masterman Street.", [L("Closure details", "https://www.ausport.gov.au/services-and-programs/sporting-facilities/exercise-facilities/track-and-field-centre")], "Closed until 31 March 2027"]
    ].map(([id, title, loc, kind, who, day, summary, links, note]) => ({
      id, title, ...place(loc), summary, links, note: note || "",
      when: kind === "parkrun" ? "Weekly parkrun" : day.length ? day.map(x => ({ fri: "Fridays", sun: "Sundays", daily: "Every day" }[x])).join(", ") : { club: "Run club", event: "Event", training: "Training", track: "Athletics track", places: "Places to run" }[kind],
      tags: { kind: [kind], who, day }
    }))
  });

  /* ---------------- Lesser-known walks ---------------- */
  G.push({
    id: "walks", category: "active", url: `${OC}/2025/june/10-lesser-known-walks-to-try-in-the-act`,
    title: "10 lesser-known walks to try in the ACT", date: "2026-05-08", emoji: "🥾", color: "#2e7d32",
    intro: "Easy strolls to challenging climbs. Bring water, tell someone where you’re going, and check Parks ACT alerts before you travel.",
    primary: "level",
    filters: [
      { key: "level", label: "Difficulty", options: { easy: "Easy", moderate: "Moderate", hard: "Difficult", unrated: "Not rated in the story" } },
      { key: "length", label: "Length", options: { short: "Under 3 km", mid: "3–6 km", long: "Over 6 km" } },
      { key: "region", label: "Where", options: R }
    ],
    items: [
      ["church-rock", "Church Rock Heritage Loop", "@bush", "moderate", ["short"], "2.5 km · about 1 hour", "Signed heritage walk in Tidbinbilla from Flints picnic area, past the homestead site and around Church Rock. Short steep sections and many steps; some bushwalking experience recommended.", "https://www.tidbinbilla.act.gov.au/do/walking-trails"],
      ["london-bridge", "London Bridge Walk", "@nearby", "easy", ["mid"], "4.5 km circuit", "Through woodland at Googong Foreshores to the 20,000-year-old London Bridge Arch and homestead. Don’t climb the arch, enter caves or swim. Start at London Bridge Woolshed carpark.", "https://www.parks.act.gov.au/find-a-nature-park/googong-foreshores/googong-foreshores-walking-tracks"],
      ["arawang", "Mount Arawang Loop", "@woden", "moderate", ["mid"], "3.5 km return · about 1 hour", "Highest point on Cooleman Ridge with Brindabella views. No experience needed, but short steep sections and many steps. Start at the Namatjira Drive entry at Ballarat Street.", "https://www.parks.act.gov.au/find-a-nature-park/canberra-centenary-trail"],
      ["gingera", "Mount Gingera", "@bush", "hard", ["long"], "14.5 km return · about 6 hours", "The ACT’s second-highest peak (1,847 m) in Namadgi. For experienced bushwalkers; avoid in winter. 8–9 hours via Stockyard Spur from Corin Road.", "https://www.parks.act.gov.au/find-a-nature-park/namadgi-national-park/namadgi-national-park-walking-tracks"],
      ["molonglo-gorge", "Molonglo Gorge", "@bush", "unrated", ["long"], "6.5 km return", "Walk the full 3 km of the 15-million-year-old gorge to Blue Tiles picnic area. Enter from Sutton Road; watch for rare woodland birds.", "https://www.parks.act.gov.au/find-a-nature-park/canberra-nature-park/molonglo-gorge-nature-reserve"],
      ["mt-mcdonald", "Mount McDonald Summit Track", "@bush", "moderate", ["mid"], "3.8 km return · about 2 hours", "Through open woodland at the Cotter to views of Canberra, the Murrumbidgee and Brindabellas. 5.2 km via the management trail.", "https://www.parks.act.gov.au/find-a-nature-park/murrumbidgee-river-corridor/cotter-avenue"],
      ["settlers", "Settlers Track", "@bush", "moderate", ["mid", "long"], "6 km loop · about 4 hours", "Huts, homesteads and historic sites in Namadgi. 9 km via Waterhole Hut. Some bushwalking experience recommended; avoid in winter.", "https://www.parks.act.gov.au/find-a-nature-park/namadgi-national-park/namadgi-national-park-walking-tracks"],
      ["tongs-hole", "Tong’s Hole", "@belconnen", "moderate", ["short"], "1 km return · about 1 hour", "From the end of Stockdill Drive through Black Cypress Pine to the Molonglo River. Great for raptors and river views.", "https://www.parks.act.gov.au/home/features/explore-shepherds-lookout"],
      ["oakey-hill", "Oakey Hill Nature Reserve Loop", "Lyons", "easy", ["short"], "2.4 km loop", "A 65-hectare reserve between Lyons and Weston, reached from Heysen Street, Lyons or the Tuggeranong Parkway underpass.", "https://www.parks.act.gov.au/find-a-nature-park/canberra-nature-park/oakey-hill-nature-reserve"],
      ["wanniassa-hills", "Wanniassa Hills Nature Reserve Track", "Wanniassa", "unrated", ["short"], "2.62 km return", "A hidden gem near Mount Taylor with sweeping views, birdwatching and spring wildflowers. Access from Erindale Drive, Fadden or Macarthur.", "https://www.parks.act.gov.au/find-a-nature-park/canberra-nature-park/wanniassa-hills-nature-reserve"]
    ].map(([id, title, loc, level, length, when, summary, url]) => ({
      id, title, ...place(loc), when, summary, links: [L("Track details", url), L("Parks ACT alerts", "https://www.parks.act.gov.au/before-you-go/alerts")],
      tags: { level: [level], length }
    }))
  });

  /* ---------------- New eateries ---------------- */
  const CUISINE = { italian: "Italian & pizza", japanese: "Japanese & Korean", asian: "Thai, Vietnamese & Sri Lankan", grill: "Steak & BBQ", cafe: "Cafes & brunch", med: "Greek & Mediterranean", indian: "Indian & Middle Eastern", sweet: "Sweets & desserts", pub: "Pubs & wine bars", other: "Burgers, chicken & more" };
  G.push({
    id: "new-eateries", category: "food", url: `${OC}/2026/june/30-new-places-to-eat-in-2026`,
    title: "Over 30 new places to eat in 2026", date: "2026-11-22", emoji: "🍽️", color: "#2d3a8c",
    intro: "New restaurants and cafes that opened in Canberra over the last 12 months.",
    primary: "cuisine",
    filters: [
      { key: "cuisine", label: "Cuisine", options: CUISINE },
      { key: "region", label: "Where", options: R },
      { key: "diet", label: "Dietary", options: { vegan: "Vegan options", gf: "Gluten-free" } }
    ],
    items: [
      ["7cutz", "7 Cutz Steakhouse", "Canberra City", "grill", "Premium steaks cooked over open fire, ribs and seafood.", "https://7cutzsteakhouse.com.au/menu-canberra"],
      ["38katsu", "38 Katsu", "Canberra City", "japanese", "Premium Japanese-style katsu, now on Bunda Street.", "https://www.38katsu.com.au"],
      ["azuma-den", "Azuma Den", "Kingston", "japanese", "Korean-Japanese at East Hotel: wagyu tartare tacos, Korean fried chicken, flamed scallops.", "https://azumaden.com.au"],
      ["bar-nova", "Bar Nova", "Kingston", "pub", "Refined share plates in the former Onzieme site.", "https://barnova.com.au"],
      ["back-lane-bird", "Back Lane Bird", "Canberra City", "other", "Late-night wings, burgers and chips & gravy in Odgers Lane. Thu–Sat 9 pm–3 am.", "https://www.instagram.com/backlanebird"],
      ["bella-pizza", "Bella Pizza", "Braddon", "italian", "Woodfired Neapolitan pizza from 24-hour fermented dough.", "https://www.instagram.com/bella_pizza_cbr"],
      ["bocca", "Bocca by Frankie B's", "Canberra City", "italian", "Family-style Italian on Bunda Street (opening soon at time of writing).", "https://www.bocca.au"],
      ["contentious", "Contentious Character", "Kingston", "pub", "Cellar door and restaurant, now on the Kingston Foreshore with lake views.", "https://www.contentiouscharacter.com.au"],
      ["curiosa", "Curiosa Wine Bar", "Canberra City", "italian", "Italian-inspired share plates and wine in the former Compa space.", "https://www.curiosa.com.au"],
      ["easy-oar", "Easy Oar", "Yarralumla", "cafe", "Lakeside cafe at the Red Shed: breakfast and lunch seven days.", "https://redshed.org.au/facility/easyoarcafe/"],
      ["eve", "Eve", "Kingston", "other", "Fine dining, entirely gluten-free with a touch of Filipino soul.", "https://www.eveatkingston.com.au", ["gf"]],
      ["fav-bowls", "Fav Bowls", "Canberra City", "asian", "Thai-inspired street food: chicken rice and noodle soups.", "https://www.instagram.com/favbowls"],
      ["fresca", "Fresca", "Canberra City", "cafe", "House-baked schiacciata sandwiches and Italian deli fillings.", "https://frescacafe.com.au"],
      ["hecho", "Hecho en Mexico", "Canberra City", "other", "Mexican, in the former Fonda space on Bunda Street.", "https://hechoenmexico.com.au/"],
      ["hunter-barrel", "Hunter & Barrel", "Canberra City", "grill", "Open-grill steaks, skewers, pork belly and more.", "https://hunterandbarrel.com/au/canberra/city"],
      ["johnny-gios", "Johnny Gio’s", "Braddon", "italian", "Brick-oven pizza for pick-up and catering.", "https://johnnygiospizza.com.au/stores/braddon-act"],
      ["kinn-thai", "Kinn Thai", "Canberra City", "asian", "The beloved Thai restaurant in a new space off Bunda Street.", "https://www.kinncanberra.com.au"],
      ["lager-house", "Lager House", "Campbell", "pub", "Capital Brewing’s new pub: lagers, pub classics and share plates.", "https://capitalbrewing.co/pages/lagerhouse"],
      ["lava", "Lava Coffee", "Campbell", "cafe", "Café and kiosk in East Traders Hall.", "https://www.instagram.com/lava_coffee/?hl=en"],
      ["oculus", "Oculus Café x Kitchen by Mike", "Parkes", "cafe", "Breakfast and lunch inside the National Gallery, overlooking the Sculpture Garden.", "https://nga.gov.au/visit/cafe/"],
      ["oh-my-papa", "Oh My Papa", "Canberra City", "pub", "Multi-level dining and rooftop bar at the Canberra Centre.", "https://www.ohmypapa.com.au/branch/canberra"],
      ["pony-up", "Pony Up", "Canberra City", "other", "Smash burgers and share plates upstairs from Fun Time Pony.", "https://visitcanberra.com.au/food-and-drink/6ad552915613649d62db451a/pony-up"],
      ["sailor", "Sailor Bistro & Brew", "Braddon", "cafe", "Classic brunch over two levels on Lonsdale Street.", "https://sailorbistrobrew.com.au"],
      ["shahi", "Shahi Mandi & Biryani", "Dickson", "indian", "Arabian and Indian cuisine; weekend specials from $15.", "https://www.instagram.com/shahigroup62"],
      ["stacks", "Stacks Sandwich & Coffee Bar", "Canberra City", "cafe", "Generous sandwiches and pastries, lunch daily 11 am–2 pm.", "https://www.instagram.com/stackscbr"],
      ["sliceria", "Sliceria", "Campbell", "italian", "Roman- and New York-style slices, Tuscan sandwiches and pasta at East Traders Hall.", "https://sliceria.bitebusiness.com"],
      ["ujin", "Ujin Matcha House", "Canberra City", "sweet", "Canberra’s first dedicated matcha store, with Japanese-inspired sweets.", "https://ujin-matchahouse.com.au/"],
      ["vice", "VICE Restaurant", "Canberra City", "grill", "Reverse-seared rib eye in Odgers Lane; $25 lunch special Tue–Sat 12–3 pm.", "https://www.vice.restaurant"],
      ["yaka", "Yaka", "Braddon", "asian", "Sri Lankan street food — the food truck’s first restaurant, famous for kottu.", "https://yakacanberra.com.au"],
      ["yo-bar", "Yo-Bar", "Canberra City", "sweet", "Frozen yoghurt and customisable desserts.", "https://www.instagram.com/yobaraustralia"],
      ["easy-boy", "Easy Boy", "Scullin", "asian", "Vietnamese from the Morks and Minima teams, with plenty for vegans and coeliacs.", "https://www.instagram.com/eat.easyboy", ["vegan", "gf"]],
      ["giannis", "Gianni's Italian", "Belconnen", "italian", "Pasta and pizza, with a gelato bar next door.", "https://giannisitalian.com.au/"],
      ["ground-graze", "Ground & Graze", "Belconnen", "cafe", "Coffee, breakfast and lunch on Grazier Lane, daily until 2 pm.", "https://www.instagram.com/groundngraze/"],
      ["palmers", "Palmer’s", "Gungahlin", "pub", "Gastro pub with a beer garden and weekly specials.", "https://www.instagram.com/palmerscbr"],
      ["zeus-gungahlin", "Zeus Street Greek", "Gungahlin", "med", "Pita wraps, salads and rice bowls.", "https://zeusstreetgreek.com.au/store-location/gunghalin"],
      ["adore-tea", "Adore Tea", "Phillip", "cafe", "Waffles, scones, lunches and a three-course high tea.", "https://adoretea.com"],
      ["asteri", "Asteri Taverna", "Mawson", "med", "Greek seafood and traditional dishes at Swinger’s Hill shops.", "https://www.facebook.com/astericanberra"],
      ["big-box", "Big Box Barbeque", "Narrabundah", "grill", "Texas-inspired brisket, pulled pork and fried chicken.", "https://www.bigboxbarbeque.com.au"],
      ["deccan", "Deccan Flavours @Greenway", "Greenway", "indian", "Hyderabadi dum biryani, mandi and barbecue.", "https://www.instagram.com/deccan.flavours/"],
      ["eddies", "Eddie’s Organics", "Pearce", "cafe", "Organic cafe and grocery at Pearce shops.", "https://www.instagram.com/eddiesorganics.cbr"],
      ["kivotos", "Kivotos, Hellenic Club", "Phillip", "med", "Greek wine bar and restaurant; Sunday lunch buffet $59 per adult.", "https://www.hellenicclub.com.au/kivotos"],
      ["la-veera", "La Veera", "Lyons", "cafe", "Breakfast and lunch daily in the former Stand By Me space.", "https://www.laveera.com.au"],
      ["high-society", "High Society Cafe", "Torrens", "cafe", "Open seven days, including eggs benedict with slow-cooked beef cheek.", "https://www.instagram.com/highsocietycafe_torrens/"]
    ].map(([id, title, suburb, cuisine, summary, url, diet]) => ({
      id, title, ...place(suburb), summary, when: CUISINE[cuisine], links: [L("Website", url)],
      tags: { cuisine: [cuisine], diet: diet || [] }
    }))
  });

  /* ---------------- Meal deals ---------------- */
  // Each line: "Venue | Suburb | deal". Grouped by the day sections the story uses.
  const DEAL_DAYS = {
    all: ["Café Momo|Bruce|$12 medium coffee with a bacon & egg roll or ham & cheese croissant, plus specials after 3 pm", "Bluey's Café, Dickson Tradies|Dickson|$15 bacon & egg roll with a small coffee", "Dolly’s|Canberra City|$14 sausage & egg muffin (until 11.45 am)", "All Vikings clubs|@various|$10 coffee and cake", "Olims Bar and Bistro|Braddon|$17 dinner specials", "Wakefield's Bar|Ainslie|$25 burger, chips and a martini (Tue–Sat, 5–6.30 pm)", "Assembly the People’s Pub|Braddon|$20 schnitty burger and chips lunch (12–3 pm)"],
    weekdays: ["Indo Café|Canberra City|$10 lunch specials with rice, curry, entree and a drink", "Kambah Inn|Kambah|$7 bacon & egg roll or wrap (7–11 am)", "Lanyon Vikings Club|Gordon|$15 lunches (12–2 pm)", "Natural Nine|Canberra City|$15 Chop Chop lunch with a soft drink (Mon–Thu, 12–2 pm)", "The Old Canberra Inn|Lyneham|$18 lunch specials (Mon–Thu, 12–3 pm)", "The RUC|Turner|$15 lunch specials (12–2 pm)", "Dickson Taphouse|Dickson|$17 pasta and burger lunch specials (12–3 pm)", "The Alby|Phillip|$22.50 lunch deals (12–2.30 pm)", "Dolly's|Canberra City|$15 lunch specials (Mon–Thu)", "Turkish Pidé House|Woden|$20 takeaway lunch boxes with a drink", "Sliceria|Canberra City|$11.95 Roman-style pizza and soft drink (11.30 am–3 pm), also in Campbell", "Akiba|Canberra City|$20 any 3 bao (lunch) or $24 ramen (11.30 am–5 pm)"],
    mon: ["The Alby|Woden|2 for 1 pizzas", "The Denman Kitchen + Wine Bar|Denman Prospect|$25 specials board meal and a drink", "The District|Crace|$20 selected pizza and pasta (dine-in, from 5 pm)", "Edgar’s Inn|Ainslie|Free house drink with a burger (from 5.30 pm)", "Kambah Inn|Kambah|$25 rump steak and a drink (from 11 am)", "Lanyon Vikings Club|Conder|$15 schnitzel with chips, salad and sauce (5.30–9 pm)", "The Lighthouse|Belconnen|$30 250 g rump steak with sides and a schooner", "The RUC|Turner|$18 rump steak, chips and salad", "Zest at Raiders Gungahlin|Gungahlin|‘Seafood Tuesday’ specials from $15 (listed under Mondays in the story)", "The Southern|Phillip|$20 schnitzel, chips and salad", "Hopscotch|Braddon|$25 burger and house drink", "Public|Manuka|2 for 1 pizzas", "The Durham|Kingston|3 tacos for $20"],
    tue: ["Dickson Taphouse|Dickson|$18 choice of two curries, vegan and GF options (5–9 pm)", "3rd Space|Hackett|2 selected pizzas for $40", "The Alby|Woden|$25 burger and chips with a beer or wine; kids eat free with any main", "Amici Wine Bar and Deli|Canberra City|$25 bottomless pasta (from 5 pm, bookings required)", "Central Social Club|Canberra City|$18 pizzas (lunch and dinner)", "The Denman Kitchen + Bar|Denman Prospect|$25 steak and a drink", "The District|Crace|$22 burger and chips", "Hopscotch|Braddon|$15 pizzas", "Canberra Irish Club|Weston|$18 schnitzel with sides (from 5.30 pm)", "Edgars Inn|Ainslie|$30 250 g sirloin with chips, salad and a drink (from 5.30 pm)", "Kambah Inn|Kambah|$17 schnitzel with chips and salad (11 am–8.30 pm)", "Lanyon Vikings Club|Gordon|$15 rump steak with sides and sauce (5.30–9 pm)", "Loquita|Canberra City|$4 tacos (5–9 pm)", "The Southern|Phillip|$20 pizzas (12–9 pm)", "The RUC|Turner|$18 chicken schnitzel with chips and salad (from 5 pm)", "To All My Friends|Cook|$18 any large loaded pizza"],
    wed: ["Central Social Club|Canberra City|$18 burger and chips (lunch and dinner)", "The Denman Kitchen + Bar|Denman Prospect|$25 burger with chips and a drink", "The Mawson Club|Mawson|$16 schnitzels with sides and sauce", "Edgars Inn|Ainslie|$25 schnitzel plus a house drink", "Old Canberra Inn|Lyneham|$19 chicken schnitzel or eggplant parmi with chips or salad (dinner)", "The RUC|Turner|$18 burger and chips (from 5 pm)", "Zest at Raiders Gungahlin|Gungahlin|$18 chicken schnitzels with sides (lunch and dinner)", "Bella Pizza CBR|Braddon|$20 double pepperoni pizza", "Ainslie Football Club|Ainslie|$21 250 g rump steak with chips, slaw and sauce", "The Alby|Phillip|$25 schnitty with a wine or beer", "Kambah Inn|Kambah|$15 burgers (add chips for $4)", "Hopscotch|Braddon|$25 pasta with a house drink", "Loquita|Canberra City|$12 1 kg bucket of wings with any drink"],
    thu: ["The Valley Pub|Wanniassa|$20 pizzas (12–8 pm)", "Ainslie Football Club|Ainslie|$18 chicken schnitzel with chips, slaw and sauce", "The Denman Kitchen + Bar|Denman Prospect|$25 schnitzel with chips and a drink", "The District|Crace|$25 schnitzel with chips and salad", "Dolly’s|Canberra City|$1 dumplings", "Kambah Inn|Kambah|$19 rump or $24 scotch fillet with chips and salad", "Wakefields|Ainslie|Free glass of wine with any pasta", "Bella Pizza CBR|Braddon|$10 Pizza Bianca"],
    fri: ["Olims Bar and Bistro|Braddon|$25 lunch and drink special", "The Alby|Phillip|$22.50 lunch specials: schnitzel, tacos, kebabs, lasagne", "PJs in the City|Canberra City|$12 pizzas (3–5 pm)", "Restaurant Two14|Braddon|$40 300 g Angus sirloin, chips, gravy and a drink (dinner)"],
    sat: ["UC Bar x|Bruce|Free drink with any pizza", "The Alby|Phillip|$20 lunch specials", "Weston Bull|Weston|$1 wings all day (minimum 10)", "Dickson Tradies|Dickson|$18 roast lunch", "The Mawson Club|Mawson|$18 lunch specials", "Kambah Inn|Kambah|$30 parmi and a pint (11 am–8.30 pm)", "PJ O'Reilly's Tuggeranong|Greenway|$18 weekend roast"],
    sun: ["Ainslie Football Club|Ainslie|Sunday roast: $20.50 full, $15.50 half", "The Denman Kitchen + Bar|Denman Prospect|Kids eat half price", "The District|Crace|$20 fish, chips and salad; kids eat half price", "Edgar’s Inn|Ainslie|$27 Sunday roast plus a drink (from 12 pm until sold out)", "The Mawson Club|Mawson|$18 lunch specials", "Lanyon Vikings Club|Conder|$5 kids’ lunches with a drink (12–2 pm)", "Hopscotch|Braddon|50c chicken wings", "PJ O'Reilly's Tuggeranong|Greenway|2 for 1 kitchen specials", "Bella Pizza CBR|Braddon|$10 garlic cheese pizza"]
  };
  const DAY_LABEL = { all: "All week", weekdays: "Weekdays", ...Object.fromEntries(Object.entries(DAYS).map(([k, v]) => [k, v + "s"])) };
  const dealFood = t => { t = t.toLowerCase(); const f = [];
    if (/pizza|pizzas/.test(t)) f.push("pizza"); if (/schnit|parmi/.test(t)) f.push("schnitzel"); if (/steak|rump|sirloin|scotch/.test(t)) f.push("steak");
    if (/burger/.test(t)) f.push("burger"); if (/roast/.test(t)) f.push("roast"); if (/taco|wing|dumpling|bao|ramen|curr|pasta/.test(t)) f.push("other");
    if (/coffee|egg|muffin|croissant/.test(t)) f.push("breakfast"); return f.length ? f : ["other"]; };
  const dealMeal = t => { t = t.toLowerCase(); const m = [];
    if (/coffee|egg|muffin|croissant|7–11 am/.test(t)) m.push("breakfast"); if (/lunch|12–|11.30 am/.test(t)) m.push("lunch");
    if (/dinner|from 5|5.30|5–9|pm\)|evening/.test(t) && !/lunch/.test(t)) m.push("dinner"); return m.length ? m : ["any"]; };
  G.push({
    id: "meal-deals", category: "food", url: `${OC}/2026/march/your-guide-to-eating-out-for-less-in-canberra`,
    aliases: [`${OC}/2026/august/your-guide-to-eating-out-for-less-in-canberra`],
    title: "Canberra’s best meal deals", date: "2026-08-13", emoji: "💸", color: "#c2571a",
    intro: "Weekly meal specials, as recommended by Canberrans. Some club prices are members only — always check with the venue.",
    primary: "day",
    filters: [
      { key: "day", label: "Day", options: DAY_LABEL },
      { key: "food", label: "Food", options: { pizza: "Pizza", schnitzel: "Schnitzel & parmi", steak: "Steak", burger: "Burgers", roast: "Roasts", breakfast: "Breakfast & coffee", other: "Tacos, wings, pasta & more" } },
      { key: "meal", label: "Meal", options: { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", any: "Not specified" } },
      { key: "kids", label: "Kids", options: { yes: "Kids’ deals" } },
      { key: "region", label: "Where", options: R }
    ],
    items: Object.entries(DEAL_DAYS).flatMap(([day, rows]) => rows.map((row, i) => {
      const [venue, loc, deal] = row.split("|");
      return {
        id: `${day}-${i}`, title: venue, ...place(loc), summary: deal, when: DAY_LABEL[day], links: [],
        note: /listed under Mondays/.test(deal) ? "Check the day with the venue." : "",
        tags: { day: [day], food: dealFood(deal), meal: dealMeal(deal), kids: /kids/i.test(deal) ? ["yes"] : [] }
      };
    }))
  });

  /* ---------------- Plant-based eats ---------------- */
  const PB = {
    belconnen: ["Bunny Beans Café|Holt|Hardwick Crescent|https://www.instagram.com/bunnybeanscafekippax/", "Sweet Bones|Scullin|Scullin Place|https://sweetbonescompany.com", "Roll’d|Belconnen|Westfield Belconnen|https://rolld.com.au", "Grill'd|Belconnen|Westfield Belconnen|https://grilld.com.au/menu", "Eighty/twenty Food|Belconnen|Lathlain Street|https://www.eightytwentyfood.com.au", "The Hungry Buddha|Belconnen|Luxton Street|https://thehungrybuddha.com.au", "Cafe Stepping Stone|Strathnairn|Stockdill Drive|https://cafesteppingstone.com/", "Grease Monkey|Belconnen|Westfield Belconnen|https://greasys.com.au", "Two Before Ten|Aranda|Bandjalong Crescent|https://twobeforeten.com.au", "The Irvine|Florey|Kesteven Street|https://www.theirvine.com.au", "Ricardo’s Cafe|Macquarie|Jamison Plaza|https://ricardoscafe.com.au"],
    central: ["Bar Beirut|Canberra City|Garema Place|https://barbeirut.com.au", "Med Barton|Barton|Burbury Close|https://medbarton.com.au", "Doubleshot Deakin|Deakin|Hopetoun Circuit|https://doubleshotdeakin.com.au", "Deakin & Me|Deakin|Geils Court|https://www.deakinandme.com.au/menu", "Fox & Bow|Red Hill|Duyfken Place|https://www.foxandbow.com.au", "Akiba|Canberra City|Bunda Street|https://www.akiba.com.au", "Monster Kitchen and Bar|Acton|Edinburgh Avenue|https://ovolohotels.com/ovolo/nishi/monster-kitchen-and-bar", "Bar Rochford|Canberra City|London Circuit|https://www.barrochford.com", "Lazy Su|Braddon|Lonsdale Street|https://www.lazy-su.com.au", "Baby Su|Canberra City|West Row & Alinga Street|https://www.baby-su.com.au", "AuLac Dickson Vegan Cuisine|Dickson|Wooley Street|https://www.facebook.com/aulacvegancuisine/", "Eightysix|Braddon|Elouera & Lonsdale Streets|https://eightysix.com.au/", "The Goods Wholefoods|Canberra City|Marcus Clarke Street|https://www.itsthegoods.com.au", "Eighty/twenty Food|Braddon|Also Kingston, City and Dickson|https://www.eightytwentyfood.com.au", "Roll’d|Canberra City|Canberra Centre or Canberra Outlet Centre|https://rolld.com.au", "Wildflour Artisan Bakery & Café|Fyshwick|Townsville Street|https://wildflour.com.au/cafe", "Penny University|Kingston|Kennedy Street|https://www.pennyscbr.com.au/", "Pho Phu Quoc|Dickson|Badham Street|https://www.facebook.com/p/Pho-Phu-Quoc-Vietnamese-Restaurant-100056328740575/", "Grease Monkey|Braddon|Lonsdale Street|https://www.instagram.com/greasemonkeycanberra/", "Brodburger|Kingston|Canberra Glassworks, and Capital Brewing Co Fyshwick|https://brodburger.com.au", "The Knox Made in Watson|Watson|Watson Place|https://www.theknox.com.au", "Grill'd|Manuka|Franklin Street|https://grilld.com.au/", "Two Before Ten|Dickson|Also Majura, City and Barton|https://twobeforeten.com.au", "Gang Gang Café|Downer|Frencham Place|https://ganggangcafe.com.au", "Sandoochie|Canberra City|No Name Lane|https://sandoochie.com.au", "The Cupping Room|Canberra City|University Avenue|https://www.thecuppingroom.com.au", "Zaab Street Food|Braddon|Lonsdale Street|https://zaabstreetfood.com.au/", "On Lake Cafe|Barton|Bowen Drive|https://www.facebook.com/onlakecafe.barton", "Cafe Stepping Stone|Dickson|Hawdon Place|https://cafesteppingstone.com/", "Zeus Street Greek|Canberra City|Genge Street|https://zeusstreetgreek.com.au/", "My Rainbow Dreams|Dickson|Dickson Place|https://www.myrainbowdreams.org/", "The Food Co-Op|Acton|Kingsley Street|https://cbrfoodcoop.org.au/"],
    gungahlin: ["Grease Monkey|Gungahlin|Hibberson Street|https://greasys.com.au", "Casey Jones Pub|Casey|Kingsland Parade|https://www.caseyjones.pub", "Cafe Kodo at Wildbark|Throsby|Rosenberg Street|https://www.wildbark.org/eat-1", "Eighty/twenty Food|Gungahlin|Hibberson Street|https://www.eightytwentyfood.com.au", "Freed.Me Artisan Bakery|Gungahlin|Gribble Street|https://www.freedme.com.au/"],
    tuggeranong: ["Little Istanbul|Greenway|Anketell Street|https://www.littleistanbul.com.au", "Eighty/twenty Food|Greenway|Anketell Street|https://www.eightytwentyfood.com.au", "Anatolia Mediterranean Restaurant|Wanniassa|Gartside Street|https://anatoliarestaurant.com.au", "Chalisa Indian Restaurant|Greenway|Anketell Street|https://chalisarestaurant.com.au", "Burrito Bar|Greenway|Anketell & Reed Streets|https://burritobar.com.au", "Mookie|Greenway|Anketell Street|https://www.mookie.com.au/", "Common Grounds Gowrie|Gowrie|Jeffries Street|https://www.facebook.com/CommonGroundsGowrie", "Two Before Ten|Greenway|Cynthea Teague Crescent|https://twobeforeten.com.au", "Ooshman Greenway|Greenway|Limburg Way|https://ooshman.au/", "Brodburger|Greenway|South.Point|https://brodburger.com.au"],
    woden: ["Eighty/twenty Food|Phillip|Launceston Street, and Fairhall Street Coombs|https://www.eightytwentyfood.com.au", "Roll’d Woden|Phillip|Westfield Woden|https://rolld.com.au", "Space Kitchen|Phillip|Furzer Street|https://space-kitchen.com.au", "Grease Monkey|Phillip|Westfield Woden|https://greasys.com.au", "Brodburger|Phillip|Hindmarsh Drive|https://brodburger.com.au", "Fox & Bow|Farrer|Farrer Place|https://www.foxandbow.com.au", "Zhangliang Malatang|Phillip|Westfield Woden|https://www.instagram.com/zhangliang_gungahlin_woden/", "Two Before Ten|Denman Prospect|Felstead Vista|https://twobeforeten.com.au", "Dada|Phillip|Furzer Street|https://www.dadarestaurant.com.au", "Grill'd|Phillip|Bradley Street|https://grilld.com.au/menu"]
  };
  const CHAINS = /Roll’d|Grill'd|Grease Monkey|Eighty\/twenty|Two Before Ten|Brodburger|Zeus Street|Burrito Bar|Ooshman/;
  const VEG_ONLY = /AuLac|Vegan|Hungry Buddha|Bunny Beans|Sweet Bones|Food Co-Op|Goods Wholefoods|My Rainbow/;
  G.push({
    id: "plant-based", category: "food", url: `${OC}/2026/march/your-guide-to-plant-based-eats-in-canberra`,
    aliases: [`${OC}/2026/november/your-guide-to-plant-based-eats-in-canberra`],
    title: "Your guide to plant-based eats in Canberra", date: "2026-11-18", emoji: "🥗", color: "#4f7a28",
    intro: "Canberrans’ favourite places for vegetarian and vegan options, as voted on We Are CBR.",
    primary: "region",
    filters: [
      { key: "region", label: "Where", options: R },
      { key: "kind", label: "Type", options: { chain: "Chains with several locations", local: "Local one-offs" } }
    ],
    items: Object.entries(PB).flatMap(([region, rows]) => rows.map((row, i) => {
      const [name, suburb, street, url] = row.split("|");
      return {
        id: `${region}-${i}`, title: name, suburb, venue: name, address: `${street}, ${suburb}`, regions: [region],
        summary: `Recommended for vegetarian and vegan options. ${street}, ${suburb}.`,
        when: VEG_ONLY.test(name) ? "Recommended plant-based spot" : "Vegetarian & vegan options",
        links: [L("Website", url)],
        tags: { kind: [CHAINS.test(name) ? "chain" : "local"] }
      };
    }))
  });

  /* ---------------- Frozen treats ---------------- */
  G.push({
    id: "ice-cream", category: "food", url: `${OC}/2025/2026/canberras-best-ice-creams,-as-voted-by-you`,
    title: "Canberra’s best frozen treats, as voted by you", date: "2026-11-25", emoji: "🍦", color: "#b4235f",
    intro: "Gelato, frozen yoghurt, frozen custard and more — the favourites from the We Are CBR Instagram.",
    primary: "type",
    filters: [
      { key: "type", label: "Treat", options: { gelato: "Gelato & sorbet", froyo: "Frozen yoghurt", custard: "Frozen custard", icecream: "Ice-cream" } },
      { key: "diet", label: "Dietary", options: { df: "Dairy-free options", gf: "Gluten-free cones" } },
      { key: "region", label: "Where", options: R }
    ],
    items: [
      ["anitas", "Anita's Gelato", "Canberra City", ["gelato"], [], "Handmade gelato churned in store with a huge rotating range — expect a line.", "https://www.anita-gelato.com"],
      ["florence", "Florence Gelato", "Belconnen", ["gelato"], [], "Made daily at Belconnen Markets using traditional Italian methods. Try the ‘Crema Florence’.", "https://www.florencegelato.com.au"],
      ["goodberrys", "Goodberry’s", "@various", ["custard"], [], "Frozen custard in vanilla or chocolate with toppings, sundaes and shakes. Multiple locations.", "https://goodberrys.com.au"],
      ["messina", "Gelato Messina", "@various", ["gelato"], [], "35 permanent flavours plus 5 weekly specials. Two Canberra stores.", "https://gelatomessina.com"],
      ["moo-moo", "Moo Moo Frozen Yoghurt", "@various", ["froyo"], [], "Make it your own at the toppings bar, in Braddon or Gungahlin.", "https://moomoofrozenyogurt.com.au"],
      ["spilt-milk", "Spilt Milk", "Dickson", ["icecream", "gelato"], [], "Ice-cream and gelato from local ingredients, with free delivery.", "https://www.instagram.com/spiltmilkbardickson/"],
      ["stripey", "Stripey Sundae", "Gold Creek", ["icecream"], ["df", "gf"], "13 years of homemade dairy, soy and coconut ice-cream, dairy-free sorbet and fresh gluten-free waffle cones.", "https://www.stripeysundae.au"],
      ["that-gelato", "That Gelato Place", "Weston Creek", ["gelato"], [], "Family-owned at Cooleman Court; pistachio, oreo and rainbow are favourites. Custom gelato cakes.", "https://www.facebook.com/ThatGelatoPlace"],
      ["via-dolce", "Via Dolce", "Canberra City", ["gelato"], [], "Italian patisserie with house-made gelato and sorbet, from New York cheesecake to white chocolate pistachio.", "https://viadolce.com.au"],
      ["yo-bar", "Yo-Bar", "Canberra City", ["froyo"], [], "Self-serve frozen yoghurt at Bunda and Genge Streets.", "https://yobar.com.au"]
    ].map(([id, title, loc, type, diet, summary, url]) => ({
      id, title, ...place(loc), summary, when: type.map(t => ({ gelato: "Gelato", froyo: "Frozen yoghurt", custard: "Frozen custard", icecream: "Ice-cream" }[t])).join(" & "),
      links: [L("Website", url)], tags: { type, diet }
    }))
  });

  /* ---------------- City parking ---------------- */
  G.push({
    id: "city-parking", category: "out", url: `${OC}/2026/october/where-to-park-in-canberra-city-centre`,
    title: "Where to park in Canberra city centre", date: "2026-10-28", emoji: "🅿️", color: "#2d3a8c",
    intro: "Car parks around the city centre. Rates were accurate when the story was published — always check signs on site. Buses and light rail are free from 6 pm on Friday and Saturday evenings.",
    primary: "near",
    filters: [
      { key: "near", label: "Near", options: { centre: "Canberra Centre & Braddon", theatre: "Theatre, CMAG & Glebe Park", nccc: "Convention Centre & Commonwealth Park", newacton: "New Acton, ANU & Law Courts", triangle: "National Triangle" } },
      { key: "feature", label: "Features", options: { covered: "Covered", open: "Open-air", always: "Open 24/7", cheapweekend: "Cheap or free weekends", freeevening: "Free evenings (Wed–Sun)", secure: "Secure" } },
      { key: "region", label: "Where", options: R }
    ],
    items: [
      ["canberra-centre", "Canberra Centre car park", "Petrie and Cooyong Streets", ["centre"], ["covered", "open", "always", "cheapweekend", "secure"], "From $4 (1 hr) to $40 (7+ hrs). $15 all-day on the top level. $4 flat on weekends (from 6 pm Friday) and public holidays. Over 4,000 bays.", [L("Canberra Centre parking", "https://canberracentre.qicre.com/centre-information/parking/")]],
      ["olympic-pool", "Canberra Olympic Pool car park", "36 Constitution Avenue", ["nccc"], ["open", "always", "freeevening"], "Weekdays $4/hr, $7 max short stay or $23 all day. After hours $2/hr, $7 for 4+ hrs. Free Wed–Sun 5.30 pm–8.30 am.", [L("ACT parking fees", "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/vehicle-and-transport-related-fees/parking-fees")]],
      ["city-east", "City East car park (former CIT Reid)", "Off Constitution Avenue", ["nccc"], ["always"], "Weekdays $5/hr or $23 all day. Around 200 community bays.", []],
      ["city-hill", "City Hill car park", "London Circuit and Constitution Avenue", ["nccc", "theatre"], ["open", "always", "freeevening"], "Weekdays $5/hr or $23 all day. After hours $2/hr, $7 for 4+ hrs. Free Wed–Sun 5.30 pm–8.30 am.", [L("ACT parking fees", "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/vehicle-and-transport-related-fees/parking-fees")]],
      ["city-west", "City West car park", "Allsop Street", ["newacton"], ["covered", "secure"], "From $5 (0–1 hr) weekdays; nights and weekends $5 flat online or $7 in person. Open 5 am–11 pm, last entry 5 pm. Restricted lift and ramp access.", [L("Secure Parking", "https://www.secureparking.com.au/en-au/car-parks/australia/act/city-west-canberra-car-park")]],
      ["constitution-place", "Constitution Place car park", "Constitution Way, off Constitution Avenue", ["centre", "theatre"], ["covered", "secure", "cheapweekend"], "Weekdays $5.10/hr to $27.70 full day; nights and weekends from $3.30/hr, $11 max. Closed overnight. 225 public bays; plate recognition.", [L("Constitution Place parking", "https://constitutionplace.com.au/parking")]],
      ["hobart-place", "Hobart Place car park", "Off Marcus Clarke Street", ["newacton"], ["open", "always", "cheapweekend"], "Weekdays $5/hr, $20 max. Free after hours and weekends. Short stay (4 hrs).", [L("ACT parking fees", "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/vehicle-and-transport-related-fees/parking-fees")]],
      ["one-city-hill", "One City Hill car park", "Knowles Place (via West Row)", ["newacton"], [], "$7 for 0–2 hrs, $14 daily max. Weekdays 5.30 am–8 pm; closed weekends and public holidays. Pay at exit.", [L("Secure Parking", "https://www.secureparking.com.au/en-au/car-parks/australia/act/one-city-hill-canberra-city-car-park/")]],
      ["nangari", "Nangari Street car park", "5 Nangari Street, off Rabaul Lane", ["theatre"], ["covered", "always", "secure", "cheapweekend"], "Weekdays from $3/hr to about $25; $20 early bird. Weekends $4/day flat. Height limit 2.15 m.", [L("Wilson Parking", "https://www.wilsonparking.com.au/parking-locations/australian-capital-territory/canberra-cbd/5-nangari-st-car-park")]],
      ["narellan", "Narellan Street car park", "Off Genge Street", ["centre"], ["open", "always"], "$4 for 1 hr up to $35 for 7 hrs. Around 333 bays next to the Canberra Centre.", [L("Canberra Centre parking", "https://canberracentre.qicre.com/centre-information/parking/")]],
      ["nccc-carpark", "National Convention Centre car park", "Constitution Avenue", ["nccc"], ["covered", "always", "cheapweekend"], "$9 (2 hrs) to $15.50 (4 hrs), $24.50 full day. $7.50 evenings, weekends and public holidays. 480 spots; height limit 1.9 m.", [L("NCCC parking", "https://nccc.com.au/attend-an-event-in-canberra")]],
      ["theatre-lane", "Theatre Lane car park", "London Circuit", ["theatre"], ["open", "always", "freeevening"], "57 bays (8 accessible) during Lyric Theatre construction. Weekdays $5/hr, $10 max (2-hr limit). Free Wed–Sun 5.30 pm–8.30 am.", [L("ACT parking fees", "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/vehicle-and-transport-related-fees/parking-fees")]],
      ["triangle", "National Triangle car parks", "Parkes & Barton", ["triangle"], [], "John Gorton Building, Langton Crescent (near Treasury), National Library, Parkes Place (near Questacon), East Block (near the National Archives) and West Block.", [], "Parkes"],
      ["park-ride", "Park and Ride", "22 locations", [], ["open"], "Park free at one of 22 locations and catch the bus or light rail. Travel is free from 6 pm every Friday and Saturday.", [L("Park and Ride", "https://www.transport.act.gov.au/travel-options/bus/park-and-ride"), L("Public transport options", "https://www.transport.act.gov.au/travel-options")], "@various"],
      ["accessible", "Accessible parking & paying", "City-wide", [], [], "Accessible bays are marked on the city parking map. ACT Government car parks take coins, Visa/Mastercard or the EasyPark app.", [L("City parking map", "https://www.cityservices.act.gov.au/__data/assets/image/0006/2815404/City-parking-map_13May2025.jpg"), L("Paying for parking", "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/traffic-and-parking/paying-for-parking"), L("Travel impacts (Built for CBR)", "https://www.act.gov.au/builtforcbr/travel-impacts")], "@central"]
    ].map(([id, title, address, near, feature, summary, links, loc]) => ({
      id, title, ...place(loc || "Canberra City"), address: `${address}`, summary, links,
      when: feature.includes("freeevening") ? "Free Wed–Sun evenings" : feature.includes("cheapweekend") ? "Cheaper weekends" : "City parking",
      tags: { near, feature }
    }))
  });

  // "Canberra City" + street → location fields. "@region" means no suburb, just a district.
  function place(loc) {
    if (!loc) return { suburb: "", regions: ["unknown"] };
    if (loc.startsWith("@")) return { suburb: "", regions: [loc.slice(1)] };
    return { suburb: loc, regions: [window.SUBURB_REGION[loc] || "unknown"] };
  }

  // Categories for the existing guides
  const CAT = { playgrounds: "family", toddlers: "family", sensory: "family", "eat-with-kids": "food", "summer-of-sport": "active", "holidaying-at-home": "out" };
  window.GUIDES.forEach(g => g.category = g.category || CAT[g.id] || "out");

  G.forEach(g => g.items.forEach(it => { it.tags = { ...it.tags, region: it.regions }; if (!it.venue) it.venue = it.title; }));
  window.GUIDES.push(...G);
  window.GUIDE_CATEGORIES = { family: "Kids & families", food: "Food & markets", active: "Active & outdoors", out: "Out & about" };
})();
