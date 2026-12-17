// Prototype data: hand-structured from Our CBR,
// "What's on these summer school holidays" (14 December 2026).
// Source: https://www.act.gov.au/our-canberra/latest-news/2026/december/whats-on-these-summer-school-holidays
//
// Fields the article did not state (venue suburb, exact dates, price) are left as
// "check the website" rather than guessed. HOLS_START/HOLS_END mark the summer break
// for listings that run "these holidays" with no fixed date.

window.SOURCE = {
  title: "What’s on these summer school holidays",
  publisher: "Our CBR",
  date: "2026-12-14",
  url: "https://www.act.gov.au/our-canberra/latest-news/2026/december/whats-on-these-summer-school-holidays"
};

const HOLS_START = "2026-12-18";
const HOLS_END = "2027-01-31";

window.EVENTS = [
  {
    id: "nma-warriors",
    title: "Terracotta Warriors family activities",
    venue: "National Museum of Australia", suburb: "Acton", region: "central",
    summary: "Celebrate one of the biggest exhibitions to come to Canberra with family-friendly sessions.",
    details: ["Chinese fan-making", "Clay taotie-making", "Tomb-trappers workshop for teens"],
    url: "https://www.nma.gov.au/warriors/events", linkLabel: "Check session times",
    price: "check", ages: ["kids", "teens"], type: "workshop", interests: ["history", "art"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Sessions across the holidays"
  },
  {
    id: "nma-vr",
    title: "Discover Australia in VR",
    venue: "National Museum of Australia", suburb: "Acton", region: "central",
    summary: "Virtual reality experiences: Life in the Great Barrier Reef or The Great Kimberley Wilderness.",
    details: ["Life in the Great Barrier Reef", "The Great Kimberley Wilderness"],
    url: "https://www.nma.gov.au/whats-on/family-visits", linkLabel: "Book tickets",
    price: "paid", ages: ["kids", "teens", "family"], type: "experience", interests: ["tech", "nature"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Across the holidays"
  },
  {
    id: "ctc-holidays",
    title: "Canberra Theatre Centre holiday shows",
    venue: "Canberra Theatre Centre", suburb: "Civic", region: "central",
    summary: "A holiday lineup to suit all ages — perfect for the dino-obsessed.",
    details: ["Dinosaur World Live", "The Bubble Spectacular", "Abracadabra", "Hook’s Neverland", "Cirque Nouvelle"],
    url: "https://canberratheatrecentre.com.au/whats-on", linkLabel: "Book tickets",
    price: "paid", ages: ["toddler", "kids", "family"], type: "show", interests: ["performance"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Various shows and dates"
  },
  {
    id: "cinemas",
    title: "Kids’ films at the cinema",
    venue: "Cinemas across Canberra", suburb: "Various", region: "various",
    summary: "Keep cool with big-name kids’ films. Family passes make it more affordable (conditions apply).",
    details: ["Disney’s Hexed", "The Angry Birds Movie 3", "Jumanji: Open World", "The Cat in the Hat"],
    url: "https://www.hoyts.com.au/save-with-family-tickets", linkLabel: "Hoyts Family Tickets",
    extraLinks: [
      // The Dendy link on the source page is broken (relative "Family Saver"); linked to Dendy's site instead.
      { label: "Dendy Family Saver", url: "https://www.dendy.com.au/" },
      { label: "Palace Electric Family Film Pass", url: "https://www.palacecinemas.com.au/offers/family-film-pass" },
      { label: "Limelight Family Pass", url: "https://limelightcinemas.com.au/promotion/family-pass-tuggs" }
    ],
    price: "paid", ages: ["toddler", "kids", "family"], type: "film", interests: ["performance"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Screening all summer"
  },
  {
    id: "treetops",
    title: "Treetops Adventure",
    venue: "Majura Pines", suburb: "Majura", region: "central",
    summary: "More than 90 aerial obstacles and 16 ziplines of high-ropes fun for kids aged three and up.",
    details: ["Networld", "Add-on zipline express course", "Guided kids’ club sessions"],
    url: "https://treetopsadventure.com.au/", linkLabel: "Book now",
    price: "paid", ages: ["toddler", "kids", "teens"], ageNote: "Ages 3+", type: "outdoor", interests: ["active", "nature"],
    indoor: false, start: HOLS_START, end: HOLS_END, dateNote: "Open through the holidays"
  },
  {
    id: "playgrounds",
    title: "Find your new favourite playground",
    venue: "Playgrounds across Canberra", suburb: "Various", region: "various",
    summary: "Canberra is packed with amazing playgrounds. Find a new local or venture further afield.",
    details: [],
    url: "https://www.act.gov.au/our-canberra/latest-news/2026/february/canberras-favourite-playgrounds", linkLabel: "See the playground list",
    price: "free", ages: ["toddler", "kids", "family"], type: "outdoor", interests: ["active", "nature"],
    indoor: false, start: HOLS_START, end: HOLS_END, dateNote: "Any day"
  },
  {
    id: "arboretum",
    title: "Creative workshops at the Arboretum",
    venue: "National Arboretum Canberra", suburb: "Molonglo Valley", region: "woden",
    summary: "Various workshops during January.",
    details: ["Kite-making", "Rock art", "Make a mini succulent garden"],
    url: "https://www.nationalarboretum.act.gov.au/visit/whats-on", linkLabel: "Find out more",
    price: "check", ages: ["kids", "family"], type: "workshop", interests: ["art", "nature"],
    indoor: false, start: "2027-01-01", end: "2027-01-31", dateNote: "During January"
  },
  {
    id: "red-shed",
    title: "Rowing school holiday program",
    venue: "Red Shed", suburb: "Lake Burley Griffin", region: "central",
    summary: "For teens new to rowing or looking to refine their technique. Years 7 to 12.",
    details: [],
    url: "https://redshed.org.au/youth-school-programs/school-holiday-programs", linkLabel: "Find out more",
    price: "paid", ages: ["teens"], ageNote: "Years 7–12", type: "sport", interests: ["active", "water"],
    indoor: false, start: HOLS_START, end: HOLS_END, dateNote: "Holiday program"
  },
  {
    id: "glassworks",
    title: "Mini glass artist workshops",
    venue: "Canberra Glassworks", suburb: "Kingston", region: "central",
    summary: "Book the kids in to make glass pops, hot rods and more.",
    details: ["Glass pops", "Hot rods"],
    url: "https://canberraglassworks.com/holiday-program", linkLabel: "Book a place",
    price: "paid", ages: ["kids", "teens"], type: "workshop", interests: ["art"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Holiday program"
  },
  {
    id: "cmag",
    title: "Kids’ workshops at CMAG",
    venue: "Canberra Museum + Gallery", suburb: "Civic", region: "central",
    summary: "Two kids’ workshops these holidays, plus a LEGO exhibition.",
    details: ["Hands-on diorama workshop", "Trashtopia Build-A-Thon"],
    url: "https://www.cmag.com.au/whats-on", linkLabel: "See more",
    extraLinks: [{ label: "RELICS: A New World Rises (LEGO exhibition)", url: "https://events.canberra.com.au/whats-on/6a2f956ada66c7d37b7cbb0e/relics-a-new-world-rises" }],
    price: "check", ages: ["kids"], type: "workshop", interests: ["art", "history"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Workshops these holidays"
  },
  {
    id: "relics-lego",
    title: "RELICS: A New World Rises — LEGO exhibition",
    venue: "Canberra Museum + Gallery", suburb: "Civic", region: "central",
    summary: "A LEGO exhibition on at CMAG until the end of January.",
    details: [],
    url: "https://events.canberra.com.au/whats-on/6a2f956ada66c7d37b7cbb0e/relics-a-new-world-rises", linkLabel: "See event",
    price: "check", ages: ["kids", "teens", "family"], type: "exhibition", interests: ["art"],
    indoor: true, start: HOLS_START, end: "2027-01-31", dateNote: "Until end of January"
  },
  {
    id: "stadium-golf",
    title: "Stadium Golf – Kids Edition",
    venue: "GIO Stadium Canberra", suburb: "Bruce", region: "belconnen",
    summary: "Play golf on the field your favourite teams play on. Five 60-minute sessions for kids and their parents or carers.",
    details: ["Five 60-minute sessions"],
    url: "https://giostadiumcanberra.com.au/events/stadium-golf/kids-edition", linkLabel: "Session times and prices",
    price: "paid", ages: ["kids", "family"], ageNote: "Ages 4–14", type: "sport", interests: ["active"],
    indoor: false, start: "2027-01-30", end: "2027-01-30", dateNote: "Sat 30 January",
    note: "Our CBR’s summer of sport guide lists this on 22 January. Check the GIO website for the confirmed date."
  },
  {
    id: "kids-tennis",
    title: "Kids Tennis Day",
    venue: "Canberra Tennis Centre", suburb: "Lyneham", region: "central",
    summary: "Free for kids during the Workday Canberra International: activities, entertainment and chances to play.",
    details: [],
    url: "https://events.canberra.com.au/whats-on/6af127395d6e964c4bc30f18/kids-tennis-day-workday-canberra-international", linkLabel: "See more",
    price: "free", ages: ["kids", "family"], type: "sport", interests: ["active"],
    indoor: false, start: "2027-01-06", end: "2027-01-07", dateNote: "6–7 January"
  },
  {
    id: "npg",
    title: "Holiday Space at the National Portrait Gallery",
    venue: "National Portrait Gallery", suburb: "Parkes", region: "central",
    summary: "Discover sport and storytelling through art and play.",
    details: ["Sports-themed creative activities", "Outdoor swing tennis and arcade basketball"],
    url: "https://portrait.gov.au/calendar.php?from=2026-12-11&until=2028-12-11&category=16", linkLabel: "Find details",
    price: "check", ages: ["kids", "family"], type: "exhibition", interests: ["art", "active"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Over summer"
  },
  {
    id: "anbg",
    title: "Flora Explorer bus tours & Snakes Alive!",
    venue: "Australian National Botanic Gardens", suburb: "Acton", region: "central",
    summary: "Travel the open-air bus, explore the gardens and finish at the Paperbark Treehouse. Snakes Alive! sessions in January.",
    details: ["Open-air bus tour", "Paperbark Treehouse", "Snakes Alive! (January)"],
    url: "https://visit.anbg.gov.au/things-do/walks-tours/flora-explorer-bus-tours", linkLabel: "Find out more",
    price: "check", ages: ["toddler", "kids", "family"], type: "tour", interests: ["nature"],
    indoor: false, start: HOLS_START, end: HOLS_END, dateNote: "Tours over summer"
  },
  {
    id: "moad",
    title: "School holiday activities at MOAD",
    venue: "Museum of Australian Democracy", suburb: "Parkes", region: "central",
    summary: "Crafts, a book reading and balloon show, and more at Old Parliament House. PlayUP is open daily.",
    details: ["Craft a suncatcher", "Book reading and balloon show", "Learn to twist balloons", "Yoga class"],
    url: "https://www.moadoph.gov.au/visit/whats-on/events/school-holiday-activities", linkLabel: "Learn more",
    extraLinks: [{ label: "PlayUP (open daily)", url: "https://www.moadoph.gov.au/visit/whats-on/exhibitions/playup" }],
    price: "check", ages: ["toddler", "kids", "family"], type: "workshop", interests: ["art", "history"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Across the holidays"
  },
  {
    id: "ymca-sailing",
    title: "Learn to sail on Lake Burley Griffin",
    venue: "YMCA Canberra Sailing Club", suburb: "Lake Burley Griffin", region: "central",
    summary: "Five-day school holiday program. Finish with a skipper qualification.",
    details: ["5-day program", "Skipper qualification"],
    url: "https://www.revolutionise.com.au/ymcacanberrasailingc/learn-to-sail/school-holiday-courses", linkLabel: "Find out more",
    price: "paid", ages: ["kids", "teens"], ageNote: "Ages 8–17", type: "sport", interests: ["active", "water"],
    indoor: false, start: HOLS_START, end: HOLS_END, dateNote: "5-day courses"
  },
  {
    id: "hockey",
    title: "Hockey ACT holiday programs",
    venue: "Hockey ACT", suburb: "Check website", region: "unknown",
    summary: "Learn the basics (ages 5–12) or join the Holiday Skills Academy for experienced players (12–16).",
    details: ["School Holiday Program (5–12)", "Holiday Skills Academy (12–16)"],
    url: "https://www.hockeyact.org.au/play-hockey/holiday-clinics", linkLabel: "Find out more",
    price: "paid", ages: ["kids", "teens"], ageNote: "Ages 5–16", type: "sport", interests: ["active"],
    indoor: false, start: HOLS_START, end: HOLS_END, dateNote: "Holiday clinics"
  },
  {
    id: "aqua-park",
    title: "Canberra Aqua Park",
    venue: "Black Mountain Peninsula", suburb: "Acton", region: "central",
    summary: "Slides, ladders and a jumping pillow on the lake for kids aged five and over.",
    details: [],
    url: "https://canberraaquapark.com/", linkLabel: "Find details",
    price: "paid", ages: ["kids", "teens", "family"], ageNote: "Ages 5+", type: "outdoor", interests: ["water", "active"],
    indoor: false, start: HOLS_START, end: HOLS_END, dateNote: "Open over summer"
  },
  {
    id: "nga-rosalie",
    title: "Rosalie’s studio — free drop-in art-making",
    venue: "National Gallery of Australia", suburb: "Parkes", region: "central",
    summary: "Create and play with materials from the studio of artist Rosalie Gascoigne.",
    details: [],
    url: "https://nga.gov.au/events/rosalies-studio", linkLabel: "Discover more",
    price: "free", ages: ["toddler", "kids", "family"], type: "workshop", interests: ["art"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Drop in these holidays"
  },
  {
    id: "zoo",
    title: "Holiday activities at the zoo",
    venue: "National Zoo & Aquarium", suburb: "Yarralumla", region: "central",
    summary: "Extra holiday fun on top of a day at the zoo.",
    details: ["Lawn games and a jumping castle", "Themed keeper talks", "Hayrides", "Special event days"],
    url: "https://www.nationalzoo.com.au/weekly-activities", linkLabel: "Check details",
    price: "paid", ages: ["toddler", "kids", "family"], type: "outdoor", interests: ["nature"],
    indoor: false, start: HOLS_START, end: HOLS_END, dateNote: "Weekly activities"
  },
  {
    id: "circus-city",
    title: "Circus in the City",
    venue: "Garema Place, Glebe Park, Hobart Place & Braddon", suburb: "Civic & Braddon", region: "central",
    summary: "Free circus workshops, shows and roving family-friendly entertainment.",
    details: [],
    url: "https://www.inthecity.com.au/whats-on/circus-in-the-city", linkLabel: "See dates and times",
    price: "free", ages: ["toddler", "kids", "family"], type: "festival", interests: ["performance"],
    indoor: false, start: HOLS_START, end: HOLS_END, dateNote: "Various dates"
  },
  {
    id: "robin-hood",
    title: "Robin Hood and Maid Marian – The Musical",
    venue: "Canberra REP Theatre", suburb: "Acton", region: "central",
    summary: "A fun live-theatre production full of original songs. Ideal for ages five and up.",
    details: [],
    url: "https://events.canberra.com.au/whats-on/6a9de5598f3eab1d32bd1f30/robin-hood-and-maid-marian-the-musical", linkLabel: "Check dates",
    price: "paid", ages: ["kids", "family"], ageNote: "Ages 5+", type: "show", interests: ["performance"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Check dates"
  },
  {
    id: "slidefest",
    title: "Kami Kazi SlideFest 2027",
    venue: "Check website", suburb: "Check website", region: "unknown",
    summary: "11 big days with one of Australia’s biggest inflatable slides, 15+ other inflatables, street food and more.",
    details: ["Giant inflatable slide", "15+ other inflatables", "Street food and market stalls", "Family entertainment and competitions"],
    url: "https://events.canberra.com.au/whats-on/6a61d5b76df434e30263f0dc/kami-kazi-slidefest", linkLabel: "Find out more",
    price: "paid", ages: ["kids", "teens", "family"], type: "festival", interests: ["active"],
    indoor: false, start: HOLS_START, end: HOLS_END, dateNote: "11 days — check dates"
  },
  {
    id: "nla-storytime",
    title: "Drop-in summer storytime",
    venue: "National Library of Australia", suburb: "Parkes", region: "central",
    summary: "School holiday drop-in storytime at the National Library.",
    details: [],
    url: "https://events.canberra.com.au/whats-on/6afe2b7966af0bf6352f70b2/school-holiday-activity-drop-in-summer-storytime", linkLabel: "See event",
    price: "check", ages: ["toddler", "kids"], type: "workshop", interests: ["books"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Drop in"
  },
  {
    id: "splatterfest",
    title: "Splatterfest",
    venue: "Check website", suburb: "Check website", region: "unknown",
    summary: "Listed in Our CBR’s ‘more events to consider’.",
    details: [],
    url: "https://events.canberra.com.au/whats-on/6ab72572096d93166a53ba0e/splatterfest", linkLabel: "See event",
    price: "check", ages: ["kids", "family"], type: "festival", interests: ["art"],
    indoor: null, start: HOLS_START, end: HOLS_END, dateNote: "Check dates"
  },
  {
    id: "tay-tay",
    title: "The Tay Tay Tribute Show",
    venue: "Check website", suburb: "Check website", region: "unknown",
    summary: "Listed in Our CBR’s ‘more events to consider’.",
    details: [],
    url: "https://events.canberra.com.au/whats-on/6afe6029a733135e59cc3718/tay-tay-tribute-show", linkLabel: "See event",
    price: "paid", ages: ["kids", "teens", "family"], type: "show", interests: ["performance"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Check dates"
  },
  {
    id: "metaphysica",
    title: "Metaphysica holiday program",
    venue: "Metaphysica", suburb: "Check website", region: "unknown",
    summary: "School holiday program.",
    details: [],
    url: "https://www.metaphysica.com.au/holidayprogram", linkLabel: "See program",
    price: "paid", ages: ["kids", "teens"], type: "experience", interests: ["tech"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Holiday program"
  },
  {
    id: "vr-canberra",
    title: "VR Canberra PixelPlay",
    venue: "VR Canberra", suburb: "Check website", region: "unknown",
    summary: "School holiday virtual reality program.",
    details: [],
    url: "https://vrcanberra.com.au/pixelplay", linkLabel: "See program",
    price: "paid", ages: ["kids", "teens"], type: "experience", interests: ["tech"],
    indoor: true, start: HOLS_START, end: HOLS_END, dateNote: "Holiday program"
  },
  {
    id: "nye",
    title: "New Year’s Eve at Lake Burley Griffin",
    venue: "Lake Burley Griffin", suburb: "Central Canberra", region: "central",
    summary: "Ring in 2027 by the lake.",
    details: [],
    url: "https://nye.events.canberra.com.au/", linkLabel: "See event",
    price: "free", ages: ["family", "kids", "teens"], type: "festival", interests: ["performance"],
    indoor: false, start: "2026-12-31", end: "2026-12-31", dateNote: "Thu 31 December"
  },
  {
    id: "flight-drones",
    title: "FLIGHT Drone SkyShow",
    venue: "Commonwealth Place", suburb: "Parkes", region: "central",
    summary: "1,000 drones light up the sky above Lake Burley Griffin — almost double previous years. Free entry, no booking needed. Bring a chair or picnic blanket.",
    details: ["9 pm sky show: Country Speaks", "10 pm sky show: A Day to Share", "Carnival hub with rides, live music and entertainment, 6–11 pm", "Food and drink stalls from 6 pm, or bring a picnic"],
    url: "https://www.nca.gov.au/events/flight-drone-skyshow-2027", linkLabel: "Updates on the NCA website",
    extraLinks: [
      { label: "Register for event updates", url: "https://app4.vision6.com.au/em/forms/subscribe.php?db=915215&s=846216&a=123725&k=1%2CIhtb-afmFRdfP1z8VY90NtAGt4ulmEIGXxDxrQ4RADM" },
      { label: "Our CBR: FLIGHT returns in 2027", url: "https://www.act.gov.au/our-canberra/latest-news/2026/december/flight-drone-show-and-carnival-returns-in-2027" }
    ],
    price: "free", ages: ["family", "kids", "teens"], type: "festival", interests: ["tech", "performance"],
    indoor: false, start: "2027-01-25", end: "2027-01-26", dateNote: "25–26 January"
  }
];

window.TAXONOMY = {
  regions: {
    belconnen: "Belconnen", central: "Central Canberra", gungahlin: "Gungahlin",
    tuggeranong: "Tuggeranong", woden: "Woden, Weston Creek & Molonglo",
    various: "Across Canberra", unknown: "Location TBC"
  },
  ages: { toddler: "Under 5s", kids: "Kids 5–12", teens: "Teens 13–17", family: "Whole family" },
  types: {
    workshop: "Workshops", show: "Theatre & shows", film: "Film", exhibition: "Exhibitions",
    outdoor: "Outdoor & adventure", sport: "Sport", festival: "Festivals & events",
    tour: "Tours", experience: "Experiences"
  },
  interests: {
    art: "Art & craft", nature: "Nature & animals", history: "History & culture",
    active: "Active", performance: "Music & performance", tech: "Tech & VR",
    water: "Water", books: "Books & reading"
  },
  price: { free: "Free", paid: "Paid", check: "Price on website" },
  related: [
    { label: "Your guide to holidaying at home this summer", url: "https://www.act.gov.au/our-canberra/latest-news/2026/december/your-guide-to-holidaying-at-home-this-summer" },
    { label: "Activities for toddlers in the ACT", url: "https://www.act.gov.au/our-canberra/latest-news/2026/september/activities-for-toddlers-in-canberra" },
    { label: "Sensory-friendly activities in Canberra", url: "https://www.act.gov.au/our-canberra/latest-news/2026/december/sensory-friendly-activities-in-canberra" },
    { label: "Canberra’s best places to eat with kids", url: "https://www.act.gov.au/our-canberra/latest-news/2026/august/canberras-best-places-to-eat-with-kids" },
    { label: "Canberra’s exciting summer of sport", url: "https://www.act.gov.au/our-canberra/latest-news/2026/november/canberras-exciting-summer-of-sport" }
  ]
};
