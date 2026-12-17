// In-app versions of the Our CBR (act.gov.au) pages that the school holidays article links to.
// Each guide is structured from the original story; every item keeps the story's own outbound links.
// Districts follow Our CBR's menu. Where a story doesn't name a suburb, the item is "Across Canberra"
// or "Location TBC" rather than a guess.

window.SUBURB_REGION = {
  // Belconnen
  Aranda: "belconnen", Bruce: "belconnen", Florey: "belconnen", Holt: "belconnen", Kaleen: "belconnen", Macquarie: "belconnen",
  // Central Canberra (inner north + inner south)
  Acton: "central", Ainslie: "central", Barton: "central", Braddon: "central", "Canberra City": "central", Civic: "central",
  "Capital Hill": "central", Deakin: "central", Fyshwick: "central", Griffith: "central", Kingston: "central", Lyneham: "central",
  Majura: "central", Parkes: "central", Pialligo: "central", Watson: "central", Yarralumla: "central",
  // Gungahlin
  Forde: "gungahlin", "Gold Creek": "gungahlin", Gungahlin: "gungahlin", Mitchell: "gungahlin", Moncrieff: "gungahlin",
  Ngunnawal: "gungahlin", Nicholls: "gungahlin", Taylor: "gungahlin", Throsby: "gungahlin",
  // Tuggeranong
  Chisholm: "tuggeranong", Conder: "tuggeranong", Gordon: "tuggeranong", Greenway: "tuggeranong", Kambah: "tuggeranong", Wanniassa: "tuggeranong",
  // Woden, Weston Creek & Molonglo
  Chifley: "woden", Coombs: "woden", Curtin: "woden", "Denman Prospect": "woden", Duffy: "woden", Farrer: "woden", Lyons: "woden",
  Mawson: "woden", "Molonglo Valley": "woden", Phillip: "woden", Stirling: "woden", Weston: "woden", Whitlam: "woden",
  // Outside the ACT
  "Tralee NSW": "nearby"
};

const OC = "https://www.act.gov.au/our-canberra/latest-news";
const REGION_OPTS = {
  belconnen: "Belconnen", central: "Central Canberra", gungahlin: "Gungahlin", tuggeranong: "Tuggeranong",
  woden: "Woden, Weston Creek & Molonglo", various: "Across Canberra", nearby: "Further afield", unknown: "Location TBC"
};
const PRICE_OPTS = { free: "Free", paid: "Paid", check: "Price on website" };

window.GUIDES = [
  /* ------------------------------------------------------------------ */
  {
    id: "playgrounds",
    url: `${OC}/2026/february/canberras-favourite-playgrounds`,
    title: "Canberra’s favourite playgrounds",
    date: "2026-02-01",
    emoji: "🛝", color: "#2e7d32",
    intro: "Canberrans voted for their favourite places to play through the WeAreCBR Instagram account. Find one near you.",
    primary: "region",
    filters: [{ key: "region", label: "Where", options: REGION_OPTS }],
    items: [
      ["ruth-park", "Ruth Park Playground", "Coombs", "Holden's Creek Pond, Edgeworth Parade, Coombs", "https://goo.gl/maps/AxvBjRMryZ9SNgWS7?coh=178572&entry=tt"],
      ["ridgeline", "Ridgeline Park", "Denman Prospect", "Ada Norris Ave, Denman Prospect", "https://goo.gl/maps/UrU7txGCkqc9TryD7?coh=178572&entry=tt"],
      ["denman-village", "Denman Village Park", "Denman Prospect", "Felstead Vista, opposite Denman Prospect shops", "https://www.google.com/maps/place/Denman+Village+Park/@-35.298843,149.0205104,1037m/data=!3m2!1e3!4b1!4m6!3m5!1s0x6b17b3003bde930d:0x4c84dba11ceb96c8!8m2!3d-35.2988474!4d149.0230853!16s%2Fg%2F11vz5wm77t"],
      ["whitlam", "Whitlam Playground", "Whitlam", "William Hovell Drive, Whitlam", "https://www.google.com/maps/place/Whitlam+Playground/@-35.2717782,149.0429038,17z/data=!3m1!4b1!4m6!3m5!1s0x6b17b3cc1ffab77f:0x42b760d3970ebed3!8m2!3d-35.2717782!4d149.0429038!16s%2Fg%2F11pb0x6t62"],
      ["chifley", "Chifley Shops Playground", "Chifley", "Chifley Place, Chifley", "https://www.google.com/maps/place/Chifley+Shops+Playground/@-35.3525835,149.0736844,17z"],
      ["farrer", "Farrer Nature Play & Adventure Trail", "Farrer", "Lambrigg Street, Farrer", "https://www.google.com/maps/place/Farrer+Nature+Play+%26+Adventure+Trail/@-35.3778646,149.1008236,16z"],
      ["duffy", "Duffy Shops Playground", "Duffy", "Duffy Place, Duffy", "https://www.google.com/maps/place/Duffy+Shops+Playground/@-35.3366037,149.0303346,17z"],
      ["lyons", "Lyons Oval Playground", "Lyons", "Launceston Street, Lyons", "https://www.google.com/maps/place/Lyons+Play+Ground/@-35.3397562,149.0753287,1036m"],
      ["inner-north", "Inner North Playground", "Watson", "Windeyer Street, Watson", "https://www.google.com/maps/place/Inner+North+Playground/@-35.2397413,149.1500515,367m"],
      ["maliyan", "Maliyan Park", "Watson", "Aspinall St, Watson", "https://www.google.com/maps/place/Maliyan+Park,+Watson+Playground/@-35.2299088,149.1579357,1038m"],
      ["telopea", "Telopea Park Nature Play and Playground", "Barton", "Telopea Park, Barton", "https://goo.gl/maps/nftHUvtmacLyLtXh7"],
      ["boundless", "Boundless Canberra", "Parkes", "Kings Park, Wendouree Dr, Parkes", "https://goo.gl/maps/eDWozngnYqtCFZ7A6"],
      ["pod", "Pod Playground at the National Arboretum", "Molonglo Valley", "Forest Dr, Molonglo Valley", "https://goo.gl/maps/bB8MHR7yxAxjJvmA9", "central"],
      ["point-hut", "Point Hut Pond Gordon District Playground", "Gordon", "Charles Pl, Gordon", "https://goo.gl/maps/o9EeUEYMv5MFZKY17"],
      ["kambah", "Kambah Adventure Park", "Kambah", "Springbett St, Kambah", "https://goo.gl/maps/kYYUdFrD7MSF9km5A"],
      ["chisholm", "Chisholm playground", "Chisholm", "Alston Street, Chisholm", "https://www.google.com.au/maps/place/Chisholm+Oval+Playground/@-35.4212318,149.1193072,17z"],
      ["forde", "Heritage Park Forde Playground", "Forde", "Francis Forde Boulevard, Forde", "https://www.google.com/maps/place/Heritage+Park/@-35.1724434,149.1414288,16z"],
      ["taylor", "Taylor Adventure Playground", "Taylor", "Horse Park Drive, Taylor", "https://www.google.com/maps/place/Taylor+Adventure+Playground/@-35.1509815,149.1000162,16z"],
      ["moncrieff", "Moncrieff Community Recreation Park", "Moncrieff", "Bon Scott Crescent, Moncrieff", "https://www.google.com/maps/place/Moncrieff+Community+Recreation+Park/@-35.1557584,149.1160171,17z"],
      ["joey-park", "Joey Park Playground", "Throsby", "Bettong Avenue, Throsby", "https://www.google.com/maps/place/Joey+Park+Playground/@-35.188017,149.1591596,17z"],
      ["sth-jerra", "South Jerrabomberra Town Park", "Tralee NSW", "Carnation Drive, Tralee NSW", "https://www.google.com/maps/place/1+Carnation+Dr,+Tralee+NSW+2620/@-35.3991701,149.1616308,1036m"]
    ].map(([id, title, suburb, address, map, region]) => ({
      id, title, suburb, address, price: "free", when: "Open every day",
      summary: `Location: ${address}`,
      regions: [region || window.SUBURB_REGION[suburb]],
      links: [{ label: "Open in Google Maps", url: map }]
    })),
    footerLinks: [{ label: "Playgrounds getting upgrades (City Services)", url: "https://www.cityservices.act.gov.au/Infrastructure-Projects/programs/playspace-upgrades" }],
    note: "Our CBR lists the Arboretum’s Pod Playground under Central Canberra, so it’s kept there. No Belconnen playgrounds made the list."
  },

  /* ------------------------------------------------------------------ */
  {
    id: "toddlers",
    url: `${OC}/2026/september/activities-for-toddlers-in-canberra`,
    title: "Activities for toddlers in the ACT",
    date: "2026-09-09",
    emoji: "🧸", color: "#b4235f",
    intro: "Toddler-friendly venues and programs loved by Canberra families.",
    primary: "age",
    filters: [
      { key: "age", label: "Age", options: { babies: "Babies (under 1)", toddlers: "Toddlers (1–3)", preschool: "Preschool (3–5)" } },
      { key: "region", label: "Where", options: REGION_OPTS },
      { key: "price", label: "Price", options: PRICE_OPTS },
      { key: "kind", label: "Type", options: { play: "Play spaces", program: "Classes & programs", museum: "Museums & galleries", outdoor: "Outdoors & animals" } },
      { key: "setting", label: "Setting", options: { indoor: "Indoors", outdoor: "Outdoors" } },
      { key: "booking", label: "Booking", options: { required: "Bookings essential", drop: "No booking mentioned" } }
    ],
    items: [
      { id: "nma-discovery", title: "Discovery Centre at the National Museum", suburb: "Acton", venue: "National Museum of Australia",
        summary: "The Tim and Gina Fairfax Discovery Centre is a play space for children aged 6 and under. Story time and hands-on play in the mini makers corner.",
        details: ["Quiet reading area with books", "Wheelchair-accessible rocking deck", "Platforms, ropes, ramps and stairs to climb", "A slide", "Light projections"],
        when: "Timed sessions", tags: { age: ["babies", "toddlers", "preschool"], price: ["check"], kind: ["play", "museum"], setting: ["indoor"], booking: ["required"] },
        links: [{ label: "Check timing and find out more", url: "https://www.nma.gov.au/whats-on/fairfax-discovery-centre" }] },
      { id: "little-griffins", title: "Little Griffins Play & Learn", suburb: "Parkes", venue: "National Capital Exhibition, Regatta Point",
        summary: "A free event for babies and toddlers up to 4, with a different theme each month: arts and craft, music and more. Next door: the Visitor Information Centre (Questacon activities) and a playground.",
        when: "Last Friday of every month", tags: { age: ["babies", "toddlers", "preschool"], price: ["free"], kind: ["program"], setting: ["indoor"], booking: ["drop"] },
        links: [{ label: "Find out more", url: "https://www.nca.gov.au/events/little-griffins-2026" }] },
      { id: "nga-kids", title: "Art Gang & Babies in Arms at the National Gallery", suburb: "Parkes", venue: "National Gallery of Australia",
        summary: "Art Gang (ages 3–5) mixes gallery play with making in the Learning Studio. Babies in Arms is a free monthly program for parents and carers with babies.",
        details: ["Art Gang: ages 3–5", "Babies in Arms: free, monthly"],
        when: "Regular programs", tags: { age: ["babies", "preschool"], price: ["check"], kind: ["program", "museum"], setting: ["indoor"], booking: ["drop"] },
        links: [{ label: "Find out more", url: "https://nga.gov.au/learn/kids-and-families" }] },
      { id: "little-faces", title: "Little Faces at the National Portrait Gallery", suburb: "Parkes", venue: "National Portrait Gallery",
        summary: "Babies and toddlers explore portraits through play, music and fun.",
        when: "See calendar", tags: { age: ["babies", "toddlers"], price: ["check"], kind: ["program", "museum"], setting: ["indoor"], booking: ["required"] },
        links: [{ label: "Find out more", url: "https://www.portrait.gov.au/calendar" }] },
      { id: "playup", title: "PlayUP at the Museum of Australian Democracy", suburb: "Parkes", venue: "Old Parliament House",
        summary: "Explore the UN Convention on the Rights of the Child through play spaces, role play and story time. Facilitated craft twice a day.",
        when: "Open daily", tags: { age: ["babies", "toddlers", "preschool"], price: ["check"], kind: ["play", "museum"], setting: ["indoor"], booking: ["drop"] },
        links: [{ label: "Find out more", url: "https://www.moadoph.gov.au/visit/whats-on/exhibitions/playup" }] },
      { id: "arboretum-playgroup", title: "Nature playgroup at the National Arboretum", suburb: "Molonglo Valley", venue: "National Arboretum Canberra",
        summary: "Outdoor educators run nature-based playgroups for children aged 18 months to 5. Younger siblings welcome.",
        when: "Twice monthly", tags: { age: ["toddlers", "preschool"], price: ["check"], kind: ["program", "outdoor"], setting: ["outdoor"], booking: ["drop"] },
        links: [{ label: "Find out more", url: "https://www.nationalarboretum.act.gov.au/visit/whats-on/school-holiday-activities/nature-playgroup2" }] },
      { id: "playgrounds", title: "Canberra’s playgrounds", suburb: "", venue: "Across Canberra", regions: ["various"],
        summary: "You’re never far from a playground. Favourites include Ruth Park (Coombs), Farrer Nature Play, Boundless, Pod Playground, Point Hut Pond, Moncrieff and the Inner North Playground.",
        when: "Any day", tags: { age: ["babies", "toddlers", "preschool"], price: ["free"], kind: ["play", "outdoor"], setting: ["outdoor"], booking: ["drop"] },
        links: [{ label: "See Canberra’s favourite playgrounds", url: `${OC}/2026/february/canberras-favourite-playgrounds` }] },
      { id: "yarralumla-play", title: "Yarralumla Play Station", suburb: "Yarralumla", venue: "Weston Park",
        summary: "Catch the mini train for a farm visit, then grab a babycino at the Station Stop Café. Playground and green space across the road.",
        details: ["Weston Park Miniature Railway", "Lake Walter Mini Golf", "A maze", "Mini Farm Friends"],
        when: "See website", tags: { age: ["toddlers", "preschool"], price: ["check"], kind: ["play", "outdoor"], setting: ["outdoor"], booking: ["drop"] },
        links: [{ label: "Find out more", url: "https://www.yarraps.com.au" }] },
      { id: "dinosaur", title: "National Dinosaur Museum", suburb: "", venue: "National Dinosaur Museum", regions: ["unknown"],
        summary: "Indoor exhibitions and an outdoor landscaped dinosaur garden — a fun way to learn about prehistoric history.",
        when: "See website", tags: { age: ["toddlers", "preschool"], price: ["check"], kind: ["museum"], setting: ["indoor", "outdoor"], booking: ["drop"] },
        links: [{ label: "Find out more", url: "https://nationaldinosaurmuseum.com.au" }] },
      { id: "giggle-wiggle", title: "Giggle and Wiggle", suburb: "", venue: "Libraries ACT", regions: ["various"],
        summary: "Free program for babies and toddlers up to 3, focusing on language: singing, dancing and rhymes.",
        when: "Regular sessions", tags: { age: ["babies", "toddlers"], price: ["free"], kind: ["program"], setting: ["indoor"], booking: ["required"] },
        links: [{ label: "Book a session", url: "https://librariesact.spydus.com/cgi-bin/spydus.exe/MSGTRN/OPAC/EVENTS?HOMEPRMS=EVSESPARAMS" }] },
      { id: "story-time", title: "Story Time at Libraries ACT", suburb: "", venue: "Libraries ACT", regions: ["various"],
        summary: "Free, interactive weekly sessions for ages 3–5 that support language, listening and learning through play.",
        when: "Weekly", tags: { age: ["preschool"], price: ["free"], kind: ["program"], setting: ["indoor"], booking: ["drop"] },
        links: [{ label: "Find out more", url: "https://librariesact.spydus.com/cgi-bin/spydus.exe/ENQ/OPAC/EVSESENQ?QRY=%20EVSEVKW%3A%20%28STORY%20%2B%20TIME%29%20%2B%20EVSSTATUS%3A%20A%20%2B%20EVSCFLG%3A%200&QRYTEXT=Story%20Time&SORTS=ESD.SDTE%5DESD.STIM&SEARCH_FORM=%2Fcgi-bin%2Fspydus.exe%2FMSGTRN%2FWPAC%2FEVENTS%3FHOMEPRMS%3DEVSESPARAMS&FORM_DESC=Events" }] },
      { id: "mini-q", title: "Mini Q at Questacon", suburb: "Parkes", venue: "Questacon",
        summary: "Built for curious kids 6 and under. Climb aboard the research vessel InQuestigator to explore oceans and shorelines. Included with general admission; session times may apply in school holidays.",
        when: "Session times in peak periods", tags: { age: ["babies", "toddlers", "preschool"], price: ["paid"], kind: ["play", "museum"], setting: ["indoor"], booking: ["drop"] },
        links: [{ label: "Find out more", url: "https://www.questacon.edu.au/whats-on/exhibitions/mini-q" }] },
      { id: "anbg-toddlers", title: "Australian National Botanic Gardens", suburb: "Acton", venue: "Australian National Botanic Gardens",
        summary: "Space to run, wander and explore. The 30-minute ‘Who Did That?’ discovery walk is designed for kids 8 and under.",
        when: "Any day", tags: { age: ["toddlers", "preschool"], price: ["check"], kind: ["outdoor"], setting: ["outdoor"], booking: ["drop"] },
        links: [{ label: "Find out more", url: "https://www.anbg.gov.au/gardens/education/programs/story-time/bush-magic.html" }] },
      { id: "zoo-toddlers", title: "National Zoo & Aquarium", suburb: "Yarralumla", venue: "National Zoo & Aquarium",
        summary: "AdventureLand Playground has 100+ activities, 35 playable animal sculptures and a toddler area near the baby change room. Plus Zoorassic Park’s animatronic dinosaurs.",
        details: ["Cubby houses and a tree house", "Slides, tunnels, climbers and swings", "2.6 km of walking trails"],
        when: "Any day", tags: { age: ["toddlers", "preschool"], price: ["check"], kind: ["play", "outdoor"], setting: ["outdoor"], booking: ["drop"] },
        links: [{ label: "Find out more", url: "https://nationalzoo.com.au" }] },
      { id: "cmag-makerspace", title: "MakerSpace at CMAG", suburb: "Civic", venue: "Canberra Museum + Gallery",
        summary: "Families explore ideas through making with simple materials. Activities change regularly.",
        when: "See website", tags: { age: ["toddlers", "preschool"], price: ["check"], kind: ["play", "museum"], setting: ["indoor"], booking: ["drop"] },
        links: [{ label: "Find out more", url: "https://www.cmag.com.au/learning/makerspace" }] },
      { id: "playgroups", title: "Local playgroups", suburb: "", venue: "Playgroup ACT", regions: ["various"],
        summary: "A budget-friendly way for kids to discover new interests and for adults to connect. Paint and Play runs weekday mornings across Canberra.",
        when: "Weekday mornings", tags: { age: ["babies", "toddlers", "preschool"], price: ["check"], kind: ["program"], setting: ["indoor"], booking: ["drop"] },
        links: [{ label: "Paint and Play", url: "https://playgroupact.org.au/paint-and-play" }, { label: "Find more playgroups", url: "https://playgroupact.org.au/find-a-playgroup" }] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "sensory",
    url: `${OC}/2026/december/sensory-friendly-activities-in-canberra`,
    title: "Sensory-friendly activities in Canberra",
    date: "2026-12-10",
    emoji: "🎧", color: "#00737e",
    intro: "Places, sessions and events with supports such as quiet hours, sensory kits and social stories. Helpful for people who are autistic, have ADHD, sensory processing needs or anxiety, or prefer less stimulation.",
    primary: "support",
    filters: [
      { key: "support", label: "Supports offered", options: { quiet: "Quiet / low-sensory sessions", headphones: "Noise-cancelling headphones", story: "Social or visual story", space: "Quiet space or staff help", sunflower: "Sunflower lanyards", fenced: "Fully fenced" } },
      { key: "section", label: "Type", options: { museum: "Museums & galleries", family: "Family activities", cinema: "Cinemas", sport: "Sport & active", shopping: "Shopping & services", festival: "Festivals & events" } },
      { key: "region", label: "Where", options: REGION_OPTS },
      { key: "schedule", label: "How often", options: { anytime: "Any visit", weekly: "Weekly", monthly: "Monthly", yearly: "Once a year" } },
      { key: "price", label: "Price", options: PRICE_OPTS }
    ],
    items: [
      { id: "nma-quiet", title: "Discovery Centre Quiet Hours", venue: "National Museum of Australia", suburb: "Acton",
        summary: "For children 6 and under with a parent or carer. Bookings required.", details: ["Less noise", "No screens", "Dimmed lighting", "Noise-cancelling headphones for hire"],
        when: "First Tuesday of each month", tags: { support: ["quiet", "headphones", "story"], section: ["museum"], schedule: ["monthly"], price: ["check"] },
        links: [{ label: "Read more and book", url: "https://www.nma.gov.au/visit/accessibility2/segmented/quiet-hours" }, { label: "Visual story", url: "https://www.nma.gov.au/whats-on/fairfax-discovery-centre/visual-story" }] },
      { id: "npg-kits", title: "Sensory kits at the National Portrait Gallery", venue: "National Portrait Gallery", suburb: "Parkes",
        summary: "Free sensory-friendly kits developed with Aspect (Autism Spectrum Australia), plus Hidden Disabilities Sunflower lanyards for hire.", details: ["Noise-cancelling headphones", "Sunglasses", "Fidget toys", "Breathing prompts"],
        when: "Any visit", tags: { support: ["headphones", "story", "sunflower"], section: ["museum"], schedule: ["anytime"], price: ["free"] },
        links: [{ label: "Read about the kits", url: "https://www.portrait.gov.au/content/sensory-kits" }, { label: "Social story", url: "https://www.portrait.gov.au/content/visual-stories-quiet-time" }] },
      { id: "moad-quiet", title: "Quieter times at MOAD", venue: "Museum of Australian Democracy", suburb: "Parkes",
        summary: "Old Parliament House is often quieter on weekday mornings (9–10 am) and afternoons (3–5 pm). Staff can direct you to quieter areas.",
        when: "Weekdays 9–10 am, 3–5 pm", tags: { support: ["story", "space"], section: ["museum"], schedule: ["anytime"], price: ["check"] },
        links: [{ label: "Sensory guide and videos", url: "https://www.moadoph.gov.au/visit/access" }] },
      { id: "cmag-sensory", title: "Canberra Museum + Gallery", venue: "Canberra Museum + Gallery", suburb: "Civic",
        summary: "A smaller venue that can be quieter than bigger attractions. Staff support individual needs; sometimes low-sensory sessions for exhibitions.",
        when: "Any visit", tags: { support: ["story", "space", "quiet"], section: ["museum"], schedule: ["anytime"], price: ["check"] },
        links: [{ label: "Find out more", url: "https://www.cmag.com.au/about" }, { label: "Social story", url: "https://www.cmag.com.au/learning/social-story" }] },
      { id: "nga-sensory", title: "Art for Wellbeing: Sensory Friendly", venue: "National Gallery of Australia", suburb: "Parkes",
        summary: "Free sessions by request with reduced noise and lighting. Quiet spaces, headphones and Sunflower lanyards available.",
        when: "By request", tags: { support: ["quiet", "space", "headphones", "sunflower"], section: ["museum"], schedule: ["anytime"], price: ["free"] },
        links: [{ label: "See more", url: "https://nga.gov.au/events/sensory-sunday2" }] },
      { id: "questacon-sensory", title: "Questacon sensory supports", venue: "Questacon", suburb: "Parkes",
        summary: "Headphones for hire and staff help to find quieter spaces. Weekday afternoons in term (3–5 pm) are often quieter; occasional Access Days.",
        when: "Any visit", tags: { support: ["headphones", "space", "story"], section: ["museum"], schedule: ["anytime"], price: ["paid"] },
        links: [{ label: "Sensory guides and social stories", url: "https://www.questacon.edu.au/visiting/accessibility-and-inclusion/sensory-sensitivity" }] },
      { id: "mint-quiet", title: "Quiet Mornings at the Mint", venue: "Royal Australian Mint", suburb: "Deakin",
        summary: "Free, with bookings required. Limited numbers, reduced sound and fewer high-stimulation activities; move at your own pace.",
        when: "First Saturday of each month, 9–10 am", tags: { support: ["quiet"], section: ["museum"], schedule: ["monthly"], price: ["free"] },
        links: [{ label: "Book a session", url: "https://www.eventbrite.com/e/quiet-mornings-at-the-mint-tickets-1976535157864?aff=ebdsoporgprofile" }] },
      { id: "aph-tour", title: "Sensory-friendly tour of Parliament House", venue: "Australian Parliament House", suburb: "Capital Hill",
        summary: "A 45-minute tour for neurodivergent visitors of all ages. Bookings required; Sunflower lanyards for hire.",
        when: "First Sunday of each month", tags: { support: ["quiet", "story", "sunflower"], section: ["museum"], schedule: ["monthly"], price: ["check"] },
        links: [{ label: "Find out more", url: "https://parliamenthouse.respax.com/public/aph/tourinformation/SST?site=APH&categoryId=11&tourDate=2026-02-01&tourTimeId=999" }, { label: "Social story (PDF)", url: "https://www.aph.gov.au/-/media/06_Visit_Parliament/Planning_a_Visit/Social_Story.pdf" }] },
      { id: "boundless-sensory", title: "Boundless Playground", venue: "Kings Park", suburb: "Parkes",
        summary: "A fenced, all-abilities playground with accessible equipment for children with a wide range of access needs.",
        when: "Any day", tags: { support: ["fenced"], section: ["family"], schedule: ["anytime"], price: ["free"] },
        links: [{ label: "Learn more (NCA)", url: "https://www.nca.gov.au/attractions/boundless-playground" }] },
      { id: "zoo-sensory", title: "National Zoo & Aquarium", venue: "National Zoo & Aquarium", suburb: "Yarralumla",
        summary: "Accessible pathways, quiet spaces and sensory-friendly resources. Explore at your own pace.",
        when: "Any visit", tags: { support: ["space", "story"], section: ["family"], schedule: ["anytime"], price: ["check"] },
        links: [{ label: "Accessibility", url: "https://www.nationalzoo.com.au/accessibility" }, { label: "Social story (PDF)", url: "https://static1.squarespace.com/static/66e7eb031de7305c5f635228/t/692e581fbae19a4fa5a40384/1764644917592/NZA+Social+Story+-+V2.pdf" }] },
      { id: "reptile-zoo", title: "Canberra Reptile Zoo", venue: "Canberra Reptile Zoo", suburb: "", regions: ["unknown"],
        summary: "Fully fenced. Weekday mornings are usually quietest; staff can help find a calm space and there are sometimes Quiet Hour sessions.",
        when: "Any visit", tags: { support: ["fenced", "space", "quiet"], section: ["family"], schedule: ["anytime"], price: ["check"] },
        links: [{ label: "See more", url: "https://reptilesinc.com.au/zoo.toy?cid=9681046" }] },
      { id: "sensory-cinema", title: "Sensory-friendly cinema screenings", venue: "Limelight and Hoyts cinemas", suburb: "", regions: ["various"],
        summary: "Dimmed lighting, reduced sound and a relaxed space where movement and noise are welcome, with early entry where possible.",
        when: "Regular screenings", tags: { support: ["quiet"], section: ["cinema"], schedule: ["monthly"], price: ["paid"] },
        links: [{ label: "Limelight sensory screenings", url: "https://limelightcinemas.com.au/promotion/sensory-screenings" }, { label: "Hoyts sensory screenings", url: "https://www.hoyts.com.au/events/sensory-screenings" }] },
      { id: "pwdact", title: "Inclusive sport directory", venue: "Canberra PWDACT Sporting Network", suburb: "", regions: ["various"],
        summary: "Inclusive sporting options in the ACT, including all-abilities futsal, athletics and powerlifting. Check each sport’s website.",
        when: "Varies", tags: { support: [], section: ["sport"], schedule: ["weekly"], price: ["check"] },
        links: [{ label: "See the directory", url: "https://pwdact.org.au/canberra-projects/canberra-pwdact-sporting-network" }] },
      { id: "blochaus-fyshwick", title: "Sensory Friendly Sunday — BlocHaus Fyshwick", venue: "BlocHaus Bouldering Fyshwick", suburb: "Fyshwick",
        summary: "First session of the day with natural lighting only and no music. Best to book; age limits apply for kids.",
        when: "Sundays 8–9 am", tags: { support: ["quiet"], section: ["sport"], schedule: ["weekly"], price: ["paid"] },
        links: [{ label: "See more", url: "https://cbr.blochaus.com.au/community" }, { label: "Age limits for kids", url: "https://cbr.blochaus.com.au/family-haus" }] },
      { id: "blochaus-mitchell", title: "Sensory Friendly Sunday — BlocHaus Mitchell", venue: "BlocHaus Bouldering Mitchell", suburb: "Mitchell",
        summary: "First session of the day with natural lighting only and no music. Best to book; age limits apply for kids.",
        when: "Sundays 9–10 am", tags: { support: ["quiet"], section: ["sport"], schedule: ["weekly"], price: ["paid"] },
        links: [{ label: "See more", url: "https://cbr.blochaus.com.au/community" }, { label: "Age limits for kids", url: "https://cbr.blochaus.com.au/family-haus" }] },
      ...[
        ["coles", "Coles quiet hour", "", "various", "https://www.coles.com.au/about/accessibility-and-inclusion/quiet-hour"],
        ["woolworths", "Woolworths quiet hour", "", "various", "https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2025/woolworths-extends-quiet-hour-to-five-days-a-week.html"],
        ["kmart-gungahlin", "Kmart Gungahlin calmer shopping", "Gungahlin", null, "https://www.marketplacegungahlin.com.au/the-hub/july-2025/a-calmer-shopping-experience-at-marketplace/"],
        ["target", "Target quiet shopping", "", "various", "https://www.target.com.au/company/accessibility"],
        ["westfield-belconnen", "Westfield Belconnen quiet time", "Belconnen", "belconnen", "https://www.westfield.com.au/belconnen/news/4zcABpMEXiFx6RjlF52uVE/quiet-time"],
        ["westfield-woden", "Westfield Woden quiet time", "Phillip", null, "https://www.westfield.com.au/woden/news/4zcABpMEXiFx6RjlF52uVE/quiet-time"],
        ["ikea", "IKEA reduced sensory shopping", "Majura", null, "https://www.ikea.com/au/en/stores/events/ikea-canberra/reduced-sensory-shopping-experience--15a86530-2fe4-42ca-8cfa-0f4029f38151/"],
        ["lego", "LEGO Store Canberra Centre quiet hour", "Civic", null, "https://lego.bricksmegastore.com/pages/stores-quiet-hour"]
      ].map(([id, title, suburb, region, url]) => ({
        id, title, venue: title.replace(/ (quiet|calmer|reduced).*/i, ""), suburb, regions: [region || window.SUBURB_REGION[suburb]],
        summary: "Quiet shopping times to reduce sensory overload.", when: "Set quiet times",
        tags: { support: ["quiet"], section: ["shopping"], schedule: ["weekly"], price: ["free"] },
        links: [{ label: "Quiet times", url }]
      })),
      { id: "shoes-sox", title: "Shoes and Sox additional needs appointments", venue: "Shoes and Sox", suburb: "", regions: ["various"],
        summary: "Appointments in quieter times for a calm shoe-buying experience, with an online social story.",
        when: "By appointment", tags: { support: ["quiet", "story"], section: ["shopping"], schedule: ["anytime"], price: ["paid"] },
        links: [{ label: "Book a fitting", url: "https://shoesandsox.com.au/pages/book-a-fitting" }, { label: "Social story (PDF)", url: "https://cdn.shopify.com/s/files/1/0690/5538/1801/files/SNS_2024_20_12_Visual_Story.pdf?v=1742769941" }] },
      { id: "libraries-sensory", title: "Sensory Story Time & Quiet Hour", venue: "Libraries ACT", suburb: "", regions: ["various"],
        summary: "Sensory Story Time combines stories, songs, sensory play, craft and movement. Every library runs a weekly Quiet Hour with dimmed lights and less noise.",
        when: "Weekly (times vary by library)", tags: { support: ["quiet"], section: ["shopping"], schedule: ["weekly"], price: ["free"] },
        links: [{ label: "Sensory Story Time", url: "https://www.library.act.gov.au/whats-on2/sensory-story-time" }, { label: "Quiet Hour times and locations", url: "https://www.library.act.gov.au/whats-new/news-and-events/september-2026/quiet-hour-at-libraries-act" }] },
      { id: "access-canberra", title: "Access Canberra Quiet Hour", venue: "Access Canberra service centres", suburb: "", regions: ["various"],
        summary: "Complete essential transactions in a calmer environment. Staff wear Sunflower supporter pins and can give extra time or help.",
        when: "Wednesdays 10–11 am", tags: { support: ["quiet", "sunflower"], section: ["shopping"], schedule: ["weekly"], price: ["free"] },
        links: [{ label: "Read more", url: "https://www.accesscanberra.act.gov.au/contact-us/accessibility-at-walk-in-service-centres" }] },
      { id: "multicultural", title: "National Multicultural Festival", venue: "National Multicultural Festival", suburb: "Civic",
        summary: "In 2027 the festival will have a Sunflower sensory-friendly space: a calm retreat for visitors with sensory needs.",
        when: "February each year", tags: { support: ["space", "sunflower"], section: ["festival"], schedule: ["yearly"], price: ["free"] },
        links: [{ label: "Find out more", url: "https://www.multiculturalfestival.com.au/accessibility-inclusion" }] },
      { id: "floriade", title: "Floriade Sensory Hour", venue: "Floriade", suburb: "", regions: ["central"],
        summary: "Dedicated Sensory Hour sessions with reduced sound. Most years there’s a sensory space, sensory-friendly signage and headphones for hire.",
        when: "September–October", tags: { support: ["quiet", "space", "headphones"], section: ["festival"], schedule: ["yearly"], price: ["free"] },
        links: [{ label: "Floriade accessibility", url: "https://floriadeaustralia.com/accessibility" }] },
      { id: "handmade", title: "Handmade Canberra Low Sensory Hour", venue: "Handmade Canberra Market", suburb: "", regions: ["unknown"],
        summary: "Limited numbers with reduced lights and music. Registration required. The market runs four times a year.",
        when: "Market Sundays, 9–10 am", tags: { support: ["quiet"], section: ["festival"], schedule: ["yearly"], price: ["free"] },
        links: [{ label: "See more", url: "https://handmadecanberra.com.au/low-sensory-shopping" }] }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "eat-with-kids",
    url: `${OC}/2026/august/canberras-best-places-to-eat-with-kids`,
    title: "Canberra’s best places to eat with kids",
    date: "2026-08-07",
    emoji: "🍟", color: "#c2571a",
    intro: "Kids’ menus, play areas, outdoor spaces and family deals. Some club deals are for members only — check with the venue.",
    primary: "region",
    filters: [
      { key: "region", label: "Where", options: REGION_OPTS },
      { key: "freeday", label: "Kids eat free on…", options: { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sun: "Sunday", daily: "Every day" } },
      { key: "feature", label: "Features", options: { indoorplay: "Indoor play area", outdoorplay: "Outdoor playground", fenced: "Fenced play", arcade: "Arcade or games room", grass: "Room to run", deal: "Kids’ meal deal" } },
      { key: "kind", label: "Type", options: { club: "Clubs & pubs", cafe: "Cafes & restaurants", adventurous: "For adventurous eaters" } }
    ],
    items: [
      // [id, venue, suburb, kind, summary, features, freedays, url]
      ["ainslie-fc", "Ainslie Football Club", "Ainslie", "club", "Kids eat free on Monday nights with an adult main meal.", ["deal"], ["mon"], "https://ainsliegroup.com.au"],
      ["lanyon-vikings", "Lanyon Vikings", "Conder", "club", "Indoor play area and a $5 kids’ lunch menu on Sundays.", ["indoorplay", "deal"], [], "https://www.vikings.com.au/lanyon"],
      ["statesman", "The Statesman Hotel", "Curtin", "club", "A family-friendly atmosphere; every kids’ meal comes with ice-cream and topping.", ["deal"], [], "https://statesmanhotel.com.au/eat-and-drink"],
      ["cscc-tuggeranong", "Canberra Southern Cross Club Tuggeranong", "Greenway", "club", "Henry’s restaurant and an indoor play area. Kids eat free on Tuesdays with an adult main meal.", ["indoorplay", "deal"], ["tue"], "https://www.cscc.com.au/our-venues/"],
      ["eastlake", "Eastlake Gungahlin", "Gungahlin", "club", "Indoor play area in the dining and bistro section. Kids eat free on Tuesday nights with an adult main meal.", ["indoorplay", "deal"], ["tue"], "https://www.eastlakefc.com.au/gungahlin"],
      ["raiders-gungahlin", "Raiders Gungahlin", "Gungahlin", "club", "A kids-only area with a playground and arcade games.", ["indoorplay", "arcade"], [], "https://www.raidersgungahlin.com.au/Facilities/kids.aspx"],
      ["raiders-belconnen", "Raiders Belconnen", "Holt", "club", "Indoor playground in the bistro’s kids’ area. Kids eat free on Monday nights with an adult main meal.", ["indoorplay", "deal"], ["mon"], "https://www.raidersbelconnen.com.au"],
      ["old-canberra-inn", "The Old Canberra Inn", "Lyneham", "club", "Plenty of outdoor space and a play area, with seating nearby so parents can keep watch.", ["outdoorplay", "grass"], [], "https://www.oldcanberrainn.com.au"],
      ["cscc-jamison", "Canberra Southern Cross Club Jamison", "Macquarie", "club", "Henry’s restaurant, arcade room, outdoor play area and free lawn games in a fenced space. Kids eat free on Tuesdays.", ["outdoorplay", "fenced", "arcade", "deal"], ["tue"], "https://www.cscc.com.au/our-venues/"],
      ["mawson-club", "The Mawson Club", "Mawson", "club", "A Raiders club with an indoor kids’ playroom.", ["indoorplay"], [], "https://mawsonclub.com.au"],
      ["george-harcourt", "The George Harcourt Inn", "Nicholls", "club", "A large outdoor grassed area for kids who need to move while waiting for their meal.", ["grass"], [], "https://www.georgeharcourt.com"],
      ["gungahlin-lakes", "Gungahlin Lakes Golf and Community Club", "Nicholls", "club", "Games room for older kids. Kids eat free on Monday nights with an adult main meal.", ["arcade", "deal"], ["mon"], "https://ainsliegroup.com.au/venues/gungahlin-lakes-club"],
      ["cscc-woden", "Canberra Southern Cross Club Woden", "Phillip", "club", "Henry’s soft play area visible from the family dining area, plus an arcade. Kids eat free on Wednesdays.", ["indoorplay", "arcade", "deal"], ["wed"], "https://www.cscc.com.au/our-venues/"],
      ["hellenic", "Hellenic Club Woden", "Phillip", "club", "Arcadia family arcade and a gelato bar. Under-5s eat free at the Kivotos buffet on Sundays.", ["arcade", "deal"], ["sun"], "https://www.hellenicclub.com.au"],
      ["weston-creek-labor", "Weston Creek Labor Club", "Stirling", "club", "Outdoor playground and bowling greens. Free kids’ meal when ordering from the Grill on Thursday or Friday nights.", ["outdoorplay", "deal"], ["thu", "fri"], "https://westoncreeklaborclub.com.au"],
      ["erindale-vikings", "Erindale Vikings", "Wanniassa", "club", "Indoor and outdoor kids’ play areas near the bistro.", ["indoorplay", "outdoorplay"], [], "https://www.vikings.com.au/erindale"],
      ["raiders-weston", "Raiders Weston", "Weston", "club", "Features a kids’ play area.", ["indoorplay"], [], "https://clubsact.com.au/club/raiders-group-weston/"],
      ["snapper", "Snapper & Co", "Yarralumla", "club", "Kid-sized fish and chips, lake views, plenty of grass and a relaxed family atmosphere.", ["grass"], [], "https://www.cscc.com.au/our-venues/"],
      ["pollen", "Pollen Café", "Acton", "cafe", "In the Botanic Gardens, with plenty to do after you eat, including a children’s discovery walk.", ["grass"], [], "https://www.pollencafe.com.au"],
      ["two-before-ten", "Two Before Ten Aranda", "Aranda", "cafe", "Kids can explore the onsite urban farm with fruit trees, vegie and herb gardens.", ["grass"], [], "https://www.twobeforeten.com.au/cafes/aranda"],
      ["first-edition", "First Edition", "Canberra City", "cafe", "In the Novotel. Table activities for kids, all kids’ meals come with a drink, and plain spaghetti for fussy eaters.", ["deal"], [], "https://www.firsteditioncanberra.com.au"],
      ["irvine", "The Irvine Café and Bar", "Florey", "cafe", "An enclosed playground outside. Free kids’ meal on Thursdays with any full-priced adult main.", ["outdoorplay", "fenced", "deal"], ["thu"], "https://www.theirvine.com.au"],
      ["wildflour", "Wildflour", "Fyshwick", "cafe", "Great for younger kids: a fenced play space with swings, ride-on cars and more.", ["outdoorplay", "fenced"], [], "https://wildflour.com.au"],
      ["pulp", "Pulp Book Café", "Gold Creek", "cafe", "Kids’ books and a play area with a cubby and play kitchen, plus a small play space outside.", ["indoorplay"], [], "https://www.instagram.com/pulp.bookcafe"],
      ["little-luxton", "Little Luxton", "Gordon", "cafe", "Courtyard, sandpit, cubby and colouring-in sheets designed by local high school students.", ["outdoorplay"], [], "https://www.littleluxton.com"],
      ["toots", "Toots Café and Play Space", "Kambah", "cafe", "Dress-ups, colouring-in and more for kids; barista coffee and light snacks for grown-ups.", ["indoorplay"], [], "https://www.aquaharmony.com.au/toots-cafe-playspace"],
      ["arboretum-cafe", "Café at the Arboretum", "Molonglo Valley", "cafe", "Steps from Pod Playground, the Children’s Garden and the amphitheatre hill.", ["outdoorplay", "grass"], [], "https://www.nationalarboretum.act.gov.au/visit/village-centre"],
      ["blossom", "Blossom Café", "Ngunnawal", "cafe", "A play corner for little ones and kid-sized hot and cold drinks. Platypus Park is in the same shopping centre.", ["indoorplay"], [], "https://www.instagram.com/blossom_cafe_ngunnawal/?hl=en"],
      ["rosas", "Rosa’s at the Lawns", "Parkes", "cafe", "Relaxed pizza overlooking the National Rose Gardens — room for kids to run while staying in sight.", ["grass"], [], "https://www.instagram.com/rosascbr/?hl=en"],
      ["rodneys", "Kitchen Garden at Rodney’s", "Pialligo", "cafe", "A playground right next to the outdoor café tables, with lots of space to play.", ["outdoorplay", "grass"], [], "https://www.kitchengardenrodneys.com.au"],
      ["tulips", "Tulips Café", "Pialligo", "cafe", "A great enclosed playground for young kids — and maybe a roving peacock.", ["outdoorplay", "fenced"], [], "https://www.instagram.com/tulipscafe/?hl=en"],
      ["kodo", "Kodo Café", "Throsby", "cafe", "At the Mulligans Flat Woodland Sanctuary visitor centre, with a fenced play area. Closed during winter.", ["outdoorplay", "fenced", "grass"], [], "https://cafekodo.com.au/menu#cafe-menu"],
      ["oaks", "The Oaks Brasserie", "Yarralumla", "cafe", "Beside the Heritage Nursery with plenty of green space, close to Weston Park.", ["grass"], [], "https://www.ygob.com.au"],
      ["lazy-su", "Lazy Su", "Braddon", "adventurous", "Sharing plates, wontons, gyoza and bao, with some dishes made less spicy on request.", [], [], "https://www.lazy-su.com.au/menu"],
      ["akiba", "Akiba", "Canberra City", "adventurous", "Booths and communal tables, dumplings, Japanese fried chicken and share plates. Come early to beat the rush.", [], [], "https://akiba.com.au/menu"],
      ["agostinis", "Agostinis Italian Restaurant", "Griffith", "adventurous", "Authentic pizza and pasta in a relaxed atmosphere, plus gelato and sorbet.", [], [], "https://www.instagram.com/agostinisitalian/?hl=en"],
      ["caribou", "Caribou", "Kingston", "adventurous", "Canadian-themed: poutine and beaver tails, plus ordinary kids’ meals served with a drink.", ["deal"], [], "https://www.cariboukingston.com.au/menu"],
      ["kickin-inn", "Kickin’Inn", "Phillip", "adventurous", "Messy, hands-on seafood. Kids under 8 eat free every day with a full-paying adult.", ["deal"], ["daily"], "https://www.kickininn.com.au/our-menu"]
    ].map(([id, title, suburb, kind, summary, feature, freeday, url]) => ({
      id, title, venue: title, suburb, summary,
      when: freeday.length ? "Kids eat free: " + freeday.map(d => ({ mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sun: "Sun", daily: "every day" }[d])).join(", ") : ({ club: "Club or pub", cafe: "Cafe", adventurous: "Adventurous eats" }[kind]),
      tags: { kind: [kind], feature, freeday },
      links: [{ label: "Visit website", url }]
    }))
  },

  /* ------------------------------------------------------------------ */
  {
    id: "summer-of-sport",
    url: `${OC}/2026/november/canberras-exciting-summer-of-sport`,
    title: "Canberra’s exciting summer of sport",
    date: "2026-11-24",
    emoji: "🏟️", color: "#2d3a8c",
    intro: "Rugby, basketball, cricket, soccer, tennis and more at GIO Stadium, Manuka Oval, the AIS Arena, McKellar Park and Tennis World Canberra. Past games are hidden.",
    primary: "sport",
    datedItems: true,
    filters: [
      { key: "sport", label: "Sport", options: { union: "Rugby union", league: "Rugby league", cricket: "Cricket", basketball: "Basketball", soccer: "Soccer", tennis: "Tennis", golf: "Golf" } },
      { key: "month", label: "Month", options: { "2026-12": "December", "2027-01": "January", "2027-02": "February", "2027-03": "March", "2027-04": "April" } },
      { key: "venue", label: "Venue", options: { gio: "GIO Stadium Canberra", manuka: "Manuka Oval", ais: "AIS Arena", mckellar: "McKellar Park", tennis: "Tennis World Canberra" } },
      { key: "womens", label: "Competition", options: { women: "Women’s sport", family: "Kids & family" } },
      { key: "region", label: "Where", options: REGION_OPTS }
    ],
    items: (() => {
      const V = {
        gio: ["GIO Stadium Canberra", "Bruce", "https://giostadiumcanberra.com.au/events", "GIO Stadium events"],
        manuka: ["Corroboree Group Oval Manuka", "Griffith", "https://manukaoval.com.au/events", "Manuka Oval events calendar"],
        ais: ["AIS Arena", "Bruce", "https://www.ausport.gov.au/ais/visit/ais-arena/upcoming-events", "AIS upcoming events"],
        mckellar: ["McKellar Park", "Kaleen", "https://canberraunited.com.au/a-league-women/matches/?venue=mckellar-park", "Canberra United matches"],
        tennis: ["Tennis World Canberra (Canberra Tennis Centre)", "Lyneham", "https://www.tennis.com.au/canberra-international/tickets", "Tennis Australia tickets"]
      };
      // [date, endDate|null, time, title, venueKey, sport, comp, women?]
      const F = [
        ["2027-01-22", null, "Various times", "Stadium Golf: Kids Edition", "gio", "golf", "Kids’ golf sessions", "family"],
        ["2027-02-12", null, "7:45 pm", "ACT Brumbies v Waratahs", "gio", "union", "Super Rugby"],
        ["2027-02-27", null, "7:35 pm", "ACT Brumbies v Highlanders", "gio", "union", "Super Rugby"],
        ["2027-03-06", null, "7:35 pm", "ACT Brumbies v Drua", "gio", "union", "Super Rugby"],
        ["2027-03-07", null, "6:15 pm", "Raiders v Rabbitohs", "gio", "league", "NRL"],
        ["2026-12-16", null, "7:15 pm", "Sydney Thunder v Adelaide Strikers", "manuka", "cricket", "BBL"],
        ["2027-01-03", null, "7:15 pm", "Sydney Sixers v Adelaide Strikers", "manuka", "cricket", "BBL"],
        ["2027-01-11", null, "7:15 pm", "Sydney Thunder v Melbourne Stars", "manuka", "cricket", "BBL"],
        ["2027-03-06", null, "2:50 pm", "Women’s ODI: Australia v New Zealand", "manuka", "cricket", "International", "women"],
        ["2026-12-17", null, "", "Sydney Kings v Cairns Taipans", "ais", "basketball", "NBL"],
        ["2026-12-15", null, "", "UC Capitals v Sydney Flames", "ais", "basketball", "WNBL", "women"],
        ["2027-01-03", null, "", "UC Capitals v Southside Melbourne Flyers", "ais", "basketball", "WNBL", "women"],
        ["2027-01-12", null, "", "UC Capitals v Geelong Venom", "ais", "basketball", "WNBL", "women"],
        ["2027-01-29", null, "", "UC Capitals v Perth Lynx", "ais", "basketball", "WNBL", "women"],
        ["2027-02-19", null, "", "NBL Ignite Cup – semi finals", "ais", "basketball", "NBL"],
        ["2027-02-21", null, "", "NBL Ignite Cup – grand final", "ais", "basketball", "NBL"],
        ["2026-12-19", null, "", "Canberra United v Newcastle Jets", "mckellar", "soccer", "A-League Women", "women"],
        ["2027-01-02", null, "", "Canberra United v Melbourne Victory", "mckellar", "soccer", "A-League Women", "women"],
        ["2027-01-31", null, "", "Canberra United v Central Coast Mariners", "mckellar", "soccer", "A-League Women", "women"],
        ["2027-02-13", null, "", "Canberra United v Sydney FC", "mckellar", "soccer", "A-League Women", "women"],
        ["2027-03-20", null, "", "Canberra United v Adelaide United", "mckellar", "soccer", "A-League Women", "women"],
        ["2027-04-03", null, "", "Canberra United v Melbourne City", "mckellar", "soccer", "A-League Women", "women"],
        ["2027-04-10", null, "", "Canberra United v Perth Glory", "mckellar", "soccer", "A-League Women", "women"],
        ["2027-01-03", "2027-01-09", "", "Workday Canberra International", "tennis", "tennis", "Tennis"]
      ];
      return F.map(([start, end, time, title, vk, sport, comp, extra], i) => {
        const [venue, suburb, url, label] = V[vk];
        return {
          id: `fx-${i}`, title, venue, suburb, start, end: end || start, time,
          summary: `${comp} at ${venue}${time ? ", " + time : ""}.`,
          note: title.startsWith("Stadium Golf") ? "The school holidays article lists Stadium Golf on 30 January. Check the GIO website for the confirmed date." : "",
          tags: { sport: [sport], month: [start.slice(0, 7)], venue: [vk], womens: extra ? [extra] : [] },
          links: [{ label, url }]
        };
      });
    })()
  },

  /* ------------------------------------------------------------------ */
  {
    id: "holidaying-at-home",
    url: `${OC}/2026/december/your-guide-to-holidaying-at-home-this-summer`,
    title: "Your guide to holidaying at home this summer",
    date: "2026-12-14",
    emoji: "🏡", color: "#6b3fa0",
    intro: "Live music, markets, bushwalks, food and more — enjoy a Canberra holiday, then sleep in your own bed.",
    primary: "topic",
    filters: [
      { key: "topic", label: "Topic", options: { events: "Events & exhibitions", ideas: "Activity guides", food: "Food", around: "Getting around", travel: "If you’re travelling" } },
      { key: "region", label: "Where", options: REGION_OPTS }
    ],
    items: [
      { id: "vic", title: "Canberra Visitor Information Centre", venue: "Regatta Point", suburb: "Parkes", topic: "ideas",
        summary: "Suggestions, bookings and even bike hire. The shop has local produce, handcrafted gifts, hampers and souvenirs.",
        links: [{ label: "Visitor Information Centre", url: "https://visitcanberra.com.au/traveller-information/visitor-information-centre" }] },
      { id: "warriors", title: "Terracotta Warriors", venue: "National Museum of Australia", suburb: "Acton", topic: "events", summary: "One of the biggest exhibitions to come to Canberra.",
        links: [{ label: "Exhibition details", url: "https://www.nma.gov.au/warriors" }] },
      { id: "hot-summer-nights", title: "Hot Summer Nights at the NFSA", venue: "National Film and Sound Archive", suburb: "Acton", topic: "events", summary: "Summer evenings at the National Film and Sound Archive.",
        links: [{ label: "See event", url: "https://events.canberra.com.au/whats-on/6af2867cfd6743816e5d87c9/hot-summer-nights-at-the-nfsa" }] },
      { id: "full-throttle", title: "Full Throttle", venue: "National Gallery of Australia", suburb: "Parkes", topic: "events", summary: "Exhibition at the National Gallery of Australia.",
        links: [{ label: "Exhibition details", url: "https://nga.gov.au/exhibitions/full-throttle" }] },
      { id: "summernats", title: "Summernats 39", venue: "Summernats", suburb: "", regions: ["unknown"], topic: "events", summary: "Canberra’s summer car festival.",
        links: [{ label: "Summernats website", url: "https://summernats.com.au" }] },
      { id: "greetings", title: "Greetings From Canberra: Wish You Were Here!", venue: "Canberra Museum + Gallery", suburb: "Civic", topic: "events", summary: "The most fitting exhibition for a holiday at home.",
        links: [{ label: "Exhibition details", url: "https://www.cmag.com.au/exhibitions/greetings-from-canberra-wish-you-were-here" }] },
      { id: "events-act", title: "Full list of upcoming events", venue: "Events ACT", suburb: "", regions: ["various"], topic: "events", summary: "Everything coming up in Canberra.",
        links: [{ label: "Events ACT what’s on", url: "https://events.canberra.com.au/whats-on" }] },
      { id: "budget", title: "Budget-friendly activities for kids", venue: "Our CBR guide", suburb: "", regions: ["various"], topic: "ideas", summary: "Free or affordable family-friendly fun.",
        links: [{ label: "Budget-friendly activities", url: `${OC}/2026/march/budget-friendly-activities-to-keep-the-kids-busy` }] },
      { id: "accessible", title: "Accessible family activities", venue: "Our CBR guide", suburb: "", regions: ["various"], topic: "ideas", summary: "For loved ones with physical and sensory access needs.",
        links: [{ label: "Accessible family activities", url: `${OC}/2026/march/accessible-family-activities-in-canberra` }, { label: "Sensory-friendly activities", url: `${OC}/2026/december/sensory-friendly-activities-in-canberra` }] },
      { id: "markets", title: "The ultimate Canberra markets guide", venue: "Our CBR guide", suburb: "", regions: ["various"], topic: "ideas", summary: "The market scene across the ACT.",
        links: [{ label: "Markets guide", url: `${OC}/2026/february/the-ultimate-canberra-markets-guide` }] },
      { id: "live-music", title: "Live music in Canberra", venue: "Our CBR guide", suburb: "", regions: ["various"], topic: "ideas", summary: "Great local venues, plus Choirboys, Baker Boy, Ruby Fields, Hermitude and more this summer.",
        links: [{ label: "Guide to live music", url: `${OC}/2025/may/your-guide-to-live-music-in-canberra` }] },
      { id: "walks", title: "Running tracks and lesser-known walks", venue: "Our CBR guides", suburb: "", regions: ["various"], topic: "ideas", summary: "See more of the city on foot.",
        links: [{ label: "The Canberran’s guide to running", url: `${OC}/2025/november/the-canberrans-guide-to-running` }, { label: "10 lesser-known walks", url: `${OC}/2025/june/10-lesser-known-walks-to-try-in-the-act` }] },
      { id: "sport", title: "Canberra’s summer of sport", venue: "Our CBR guide", suburb: "", regions: ["various"], topic: "events", summary: "Super Rugby, Big Bash League, WNBL and A-League Women matches.",
        links: [{ label: "Summer of sport", url: `${OC}/2026/november/canberras-exciting-summer-of-sport` }] },
      { id: "visit-canberra", title: "More ideas from Visit Canberra", venue: "Visit Canberra", suburb: "", regions: ["various"], topic: "ideas", summary: "More things to see and do.",
        links: [{ label: "Visit Canberra", url: "https://visitcanberra.com.au" }] },
      { id: "new-eateries", title: "30+ new places to eat", venue: "Our CBR guide", suburb: "", regions: ["various"], topic: "food", summary: "Canberra’s cafés, shops and local businesses are open all summer.",
        links: [{ label: "30 new places to eat", url: `${OC}/2026/june/30-new-places-to-eat-in-2026` }] },
      { id: "eat-for-less", title: "Eating out for less", venue: "Our CBR guide", suburb: "", regions: ["various"], topic: "food", summary: "Some of Canberra’s best meal deals.",
        links: [{ label: "Best meal deals", url: `${OC}/2026/march/your-guide-to-eating-out-for-less-in-canberra` }] },
      { id: "plant-based", title: "50+ vegan and vegetarian options", venue: "Our CBR guide", suburb: "", regions: ["various"], topic: "food", summary: "Plant-based dining across the ACT.",
        links: [{ label: "Plant-based eats", url: `${OC}/2026/march/your-guide-to-plant-based-eats-in-canberra` }] },
      { id: "ice-cream", title: "Canberra’s best frozen treats", venue: "Our CBR guide", suburb: "", regions: ["various"], topic: "food", summary: "Beat the heat, as voted by you.",
        links: [{ label: "Best ice creams", url: `${OC}/2025/2026/canberras-best-ice-creams,-as-voted-by-you` }] },
      { id: "journey-planner", title: "Transport Canberra Journey Planner", venue: "Transport Canberra", suburb: "", regions: ["various"], topic: "around", summary: "Plan trips by bus, light rail, walking and cycling. 22 Park and Ride locations; some need a permit in your MyWay+ account.",
        links: [{ label: "Journey Planner", url: "https://www.transport.act.gov.au/home" }, { label: "MyWay+ account", url: "https://www.transport.act.gov.au/tickets-and-myway/account" }] },
      { id: "parking", title: "Where to park in the city centre", venue: "Our CBR guide", suburb: "Civic", topic: "around", summary: "If you’re driving into town.",
        links: [{ label: "Parking guide", url: `${OC}/2026/october/where-to-park-in-canberra-city-centre` }] },
      { id: "road-safety", title: "Summer road safety", venue: "Travelling away", suburb: "", regions: ["various"], topic: "travel", summary: "Double demerit points, overtaking safely, towing boats, trailers and caravans, and staying safe on busier roads.",
        links: [] },
      { id: "fuelcheck", title: "FuelCheck app", venue: "ACT & NSW fuel prices", suburb: "", regions: ["various"], topic: "travel", summary: "Real-time fuel prices across the ACT and NSW, by fuel type or brand, with alerts when prices drop.",
        links: [{ label: "App Store", url: "https://apps.apple.com/au/app/nsw-fuelcheck/id1266569551" }, { label: "Google Play", url: "https://play.google.com/store/apps/details?id=au.gov.nsw.onegov.fuelcheckapp&hl=en" }] }
    ].map(it => ({ ...it, when: { events: "This summer", ideas: "Ideas", food: "Food", around: "Getting around", travel: "Travel tips" }[it.topic], tags: { topic: [it.topic] } }))
  }
];

// Fill in districts from suburbs, and the region tag every guide filters on.
window.GUIDES.forEach(g => g.items.forEach(it => {
  it.regions = it.regions || [window.SUBURB_REGION[it.suburb] || "unknown"];
  it.tags = { ...(it.tags || {}), region: it.regions };
  if (it.price && !it.tags.price) it.tags.price = [it.price];
}));
