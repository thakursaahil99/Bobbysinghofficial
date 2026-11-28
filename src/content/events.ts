export type UpcomingEvent = {
  slug: string;
  region: string;
  title: string;
  subtitle: string;
  hook: string;
  /** ISO date (IST); the countdown and "upcoming" checks read it. */
  date: string;
  day: string;
  venue: string;
  city: string;
  address: string;
  phones: string[];
  posters: { src: string; alt: string }[];
  agenda: { title: string; body: string }[];
  forWho: string[];
};

/** Upcoming events, soonest first. Shown on the homepage band and /events-media. */
export const upcoming: UpcomingEvent[] = [
  {
    slug: "mega-contract-kitchen-event-lucknow-2026",
    region: "Northern India, get ready",
    title: "Mega Contract Kitchen Event 2026",
    subtitle: "Kitchen Industry Event: the biggest contract food business mega event.",
    hook: "From hospitals to factories: learn how kitchen contracts really work, then build a company of your own.",
    date: "2026-12-18",
    day: "Friday",
    venue: "Lemon Tree Hotel",
    city: "Lucknow",
    address: "Shaheed Path Chauraha, Bagh No. 2 Road, Kanpur–Lucknow Road, Lucknow",
    phones: ["+91 86998 06646", "+91 89685 46646"],
    posters: [
      {
        src: "/images/events/lucknow-poster-1.webp",
        alt: "Kitchen Industry Event poster: Friday 18 December 2026, Lemon Tree Hotel, Lucknow",
      },
      {
        src: "/images/events/lucknow-poster-2.webp",
        alt: "Mega Contract Kitchen Event 2026 poster: 18 December 2026, Lemon Tree Hotel, Lucknow",
      },
    ],
    agenda: [
      {
        title: "How kitchen contracts work",
        body: "Hospitals, corporates, institutions and factories: how contracts are won, priced and run.",
      },
      {
        title: "Your own company, not someone else's",
        body: "The IFO path from employee to Independent Food Operator, on Red Bean's systems.",
      },
      {
        title: "SAP + KAP, live",
        body: "Sales Auto Pilot and Kitchen Auto Pilot: the two systems behind every Red Bean site.",
      },
      {
        title: "First kitchen with us, the next four together",
        body: "How Red Bean supports your first contract end to end, then backs you as you grow.",
      },
    ],
    forWho: [
      "Caterers & canteen operators",
      "Hospitality professionals",
      "First-time founders",
      "Kitchen & café owners",
    ],
  },
];

/** The last big event: photo recap. */
export const recap = {
  title: "Contract Mega Kitchen Event 2026",
  theme: "Building Tomorrow's Kitchen Business",
  date: "31 October 2026",
  body: "A full ballroom of food entrepreneurs, Red Bean Consultants and first-time founders. Bobby Singh took the room through how contract kitchens are won and run, the vendor problems that sink most operators, and the IFO path: first kitchen with Red Bean, the next ones together.",
  highlights: [
    { value: "Full house", label: "Ballroom of operators & founders" },
    { value: "SAP + KAP", label: "Both systems walked through live" },
    { value: "1 → 5", label: "Kitchen growth roadmap" },
  ],
  photos: [
    { src: "/images/events/cmke-hall.webp", alt: "A full ballroom facing the stage at the Contract Mega Kitchen Event 2026", w: 1800, h: 1200 },
    { src: "/images/events/cmke-keynote.webp", alt: "Bobby Singh speaking in front of the Building Tomorrow's Kitchen Business screen", w: 1800, h: 1200 },
    { src: "/images/events/cmke-floor.webp", alt: "Bobby Singh talking with attendees standing on the floor", w: 1800, h: 1200 },
    { src: "/images/events/cmke-five-kitchens.webp", alt: "Bobby Singh presenting the five-kitchen growth roadmap", w: 1800, h: 1200 },
    { src: "/images/events/cmke-stage.webp", alt: "Bobby Singh on the Red Bean Hospitality stage", w: 1800, h: 1200 },
    { src: "/images/events/cmke-table-1.webp", alt: "Attendees at a round table during the event", w: 1800, h: 1200 },
    { src: "/images/events/cmke-speaking.webp", alt: "Bobby Singh making a point on stage", w: 1800, h: 1200 },
    { src: "/images/events/cmke-team.webp", alt: "The Red Bean team in front of the event backdrop", w: 1800, h: 1008 },
    { src: "/images/events/cmke-consultants.webp", alt: "Red Bean Consultants called up on stage", w: 1800, h: 1200 },
    { src: "/images/events/cmke-table-2.webp", alt: "Attendees listening at their tables", w: 1800, h: 1200 },
    { src: "/images/events/cmke-costing.webp", alt: "Bobby Singh walking through a kitchen costing sheet", w: 1800, h: 1200 },
    { src: "/images/events/cmke-guest.webp", alt: "Bobby Singh with a guest on stage", w: 1800, h: 1200 },
    { src: "/images/events/cmke-crowd.webp", alt: "Attendees gathered at the front of the hall", w: 1800, h: 1200 },
    { src: "/images/events/cmke-welcome-kit.webp", alt: "A guest receiving a Red Bean Hospitality welcome kit", w: 1800, h: 2700 },
  ],
};

export const events = {
  kicker: "Events & Media",
  title: "On stage, on air, and on the record.",
  intro:
    "Workshops, keynotes and media on hospital kitchens, café businesses and the contract-food industry.",
  featured: [
    {
      title: "Redbean wins three healthcare awards — Six Sigma 2024",
      length: "0:50",
      views: "1.8M views",
      note: "Three awards at the Six Sigma Healthcare Excellence Awards 2024.",
      href: "https://www.youtube.com/watch?v=wTrqwERrCrE",
      thumb: "/images/award-sixsigma.webp",
    },
    {
      title: "Redbean's new RFC — Red Bean Food Business Consultant",
      length: "3:59",
      views: "950K views",
      note: "7 Days of Experience with Bobby Sir — the full journey, on YouTube.",
      href: "https://www.youtube.com/watch?v=QlPmkRyv8AI",
      thumb: "https://img.youtube.com/vi/QlPmkRyv8AI/hqdefault.jpg",
    },
  ],
  speaking: [
    {
      title: "Contract Mega Kitchen Event 2026",
      venue: "Hosted by Red Bean Hospitality",
      date: "31 October 2026",
      topic: "Building Tomorrow's Kitchen Business: contracts, SAP + KAP and the five-kitchen roadmap",
      audience: "A full ballroom of food entrepreneurs",
    },
    {
      title: "Redbean Hospitality Event — Radisson Blu",
      venue: "Radisson Blu, Delhi",
      date: "15 March 2024",
      topic: "The Future of Hospital Nutrition: Technology Meets Compassion",
      audience: "100+ healthcare leaders",
    },
    {
      title: "Business Development Programme — Redbean Hospitality",
      venue: "Park Plaza, Zirakpur, Punjab",
      date: "15 February 2021",
      topic: "Building a contract-food consultancy from the ground up",
      audience: "Aspiring consultants",
    },
    {
      title: "Chandigarh Event — CGP",
      venue: "Chandigarh",
      date: "15 April 2025",
      topic: "The IFO growth roadmap",
      audience: "Red Bean Business Consultants",
    },
  ],
  philosophy:
    "Contract catering isn't just about food — it's about the experience around it. Standardised, high-quality F&B should be a given across healthcare, corporate and institutional settings.",
  insights: [
    { title: "Kitchen Setup Masterclass", href: "https://www.youtube.com/watch?v=Sa3qs6lzgWM", id: "Sa3qs6lzgWM" },
    { title: "Café Branding Tips", href: "https://www.youtube.com/watch?v=bUJnC346kng", id: "bUJnC346kng" },
    { title: "Boost Your Food Business", href: "https://www.youtube.com/watch?v=xbSSeYqD5u0", id: "xbSSeYqD5u0" },
    { title: "Innovation in Kitchens", href: "https://www.youtube.com/watch?v=wVdHulyIw1o", id: "wVdHulyIw1o" },
  ],
  podcast: {
    show: "Healthcare Leaders Podcast",
    title: "Nutrition as Medicine: Bobby Singh's Healthcare Revolution",
    date: "October 2023",
    length: "45 minutes",
    platforms: "Spotify · Apple Podcasts · Google Podcasts",
    href: "https://spotify.com/healthcare-leaders-bobby-singh",
  },
};
