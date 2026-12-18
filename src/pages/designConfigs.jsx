import React from "react";

// Configs for the approved coded landing design (first approved on
// 2 BHK Flats in Noida, then both 3 BHK pages) extended to the 4 BHK,
// residential and area pages at the owner's request on 2026-12-18.
// Every project name, sector, status and configuration below matches
// src/data/projects.js / landing.js — nothing is invented, prices stay
// "On Request". Images are each flagship project's own official
// hero/gallery assets already in the repo (no baked-in text).

const FEATS_GREEN = [["leaf", "Green Surroundings"], ["road", "Smooth Connectivity"], ["building", "Modern Communities"]];
const FEATS_SOCIAL = [["cap", "Reputed Schools"], ["shield", "Healthcare Facilities"], ["building", "Retail & Daily Needs"]];
const FEATS_GROWTH = [["road", "Expressway Access"], ["refresh", "Quick Connectivity"], ["chart", "High Growth Potential"]];

const loc = (name, badge, img, alt, text, href, filter, feats) => ({
  name, badge, img, alt, text, href, filter: filter || null, feats: feats || FEATS_GREEN,
});

const BENEFITS = {
  connectivity: ["road", "Excellent Connectivity", "Seamless access to metro, expressways and major roads."],
  green: ["leaf", "Green & Planned Sectors", "Well-developed, low-density residential neighbourhoods."],
  social: ["cap", "Top Social Infrastructure", "Reputed schools, hospitals, malls and everyday conveniences."],
  value: ["chart", "Strong Investment Value", "Growing demand for quality homes and long-term appreciation."],
  family: ["sofa", "Room for the Whole Family", "Spacious layouts for parents, kids and work from home."],
  choice: ["building", "Choice of Projects", "New launch, ongoing and completed options on one page."],
  airport: ["road", "Near Jewar Airport", "Sector 22D sits on the Yamuna Expressway growth corridor."],
  trust: ["shield", "Trusted Developer", "Eldeco Group projects with details verifiable on RERA."],
};

// Five visible FAQs per page; routes.jsx reuses the same arrays for
// FAQPage schema so the two always match.
function faqs({ subject, city, sectors, projects, statusQ, statusA }) {
  return [
    {
      q: `What is the price of ${subject} in ${city}?`,
      a: `The price of ${subject} in ${city} varies based on the location, project, configuration and possession status. Prices on this page are on request — for the latest price and availability, get in touch with our team on 8799756026.`,
    },
    {
      q: `Which locations are best for buying ${subject} in ${city}?`,
      a: sectors,
    },
    { q: statusQ, a: statusA },
    {
      q: `Which Eldeco projects are covered on this page?`,
      a: projects,
    },
    {
      q: `What are the key things to check before buying a home in ${city}?`,
      a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession or occupancy status, maintenance charges and connectivity to metro, schools and hospitals.",
    },
  ];
}

function cfg(o) {
  return {
    strip: [["building", "Premium Apartments"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    benefits: [BENEFITS.connectivity, BENEFITS.green, BENEFITS.social, BENEFITS.value],
    ongoingLabel: "New Launch & Ongoing",
    ...o,
  };
}

const P = (slug, file) => `/assets/images/projects/${slug}/${file}`;

export const NEW_DESIGN_PAGES = {
  // ---- Area pages -------------------------------------------------------
  "areas/yamuna-expressway": cfg({
    city: "Yamuna Expressway",
    areaHref: "/areas/yamuna-expressway.html",
    crumb: "Projects in Yamuna Expressway",
    eyebrow: "New Launch Homes on Yamuna Expressway",
    h1: "Projects in Yamuna Expressway",
    lead: "Explore Eldeco's 3 new launch residential projects in Sector 22D, Yamuna Expressway — 3 BHK homes near the upcoming Jewar Airport corridor.",
    heroImg: P("eldeco-echoes-of-eden", "hero.webp"),
    heroAlt: "Eldeco Echoes Of Eden, Sector 22D, Yamuna Expressway",
    strip: [["building", "3 New Launch Projects"], ["pin", "Sector 22D"], ["road", "Expressway Connectivity"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home on Yamuna Expressway",
    whyTitle: "Why Choose a Project on Yamuna Expressway?",
    whyImg: P("eldeco-whispers-of-wonder", "gallery-2.webp"),
    whyAlt: "Eldeco Whispers Of Wonder, Sector 22D, Yamuna Expressway",
    whyBody: (
      <>
        Looking for <strong>projects in Yamuna Expressway</strong>? Eldeco has{" "}
        <strong>3 new launch residential projects in Sector 22D</strong> — Echoes Of Eden, Whispers Of Wonder and
        Ballads Of Bliss — each offering <strong>3 BHK homes</strong> on the expressway corridor towards Jewar
        Airport. All three are RERA-registered, with the RERA number on each project page.
      </>
    ),
    benefits: [BENEFITS.airport, BENEFITS.green, BENEFITS.trust, BENEFITS.value],
    popular: [
      ["Projects in Yamuna Expressway", "#projects", "all"],
      ["New Launch Projects in Yamuna Expressway", "#projects", "ongoing"],
      ["3 BHK Flats in Yamuna Expressway", "#projects", "all"],
      ["Yamuna Expressway Flat Price", "#noida-price", null],
      ["Buy a Home in Sector 22D", "#enquire", null],
    ],
    featuredTitle: "Featured Projects in Yamuna Expressway",
    featuredBody: (
      <>
        Discover Eldeco's <strong>new launch projects in Yamuna Expressway</strong>, all in Sector 22D, with modern
        amenities, trusted development and a quality living environment.
      </>
    ),
    locationsTitle: "Best Locations to Buy in Yamuna Expressway",
    locationsBody: "All three Eldeco projects sit in Sector 22D on the Yamuna Expressway — compare them below and pick the home that fits your family.",
    locations: [
      loc("Echoes Of Eden", "Sector 22D, Yamuna Expressway", P("eldeco-echoes-of-eden", "hero.webp"),
        "Eldeco Echoes Of Eden towers, Sector 22D, Yamuna Expressway",
        "3 BHK VRV air-conditioned homes in Sector 22D, a new launch on the Yamuna Expressway corridor.",
        "/projects/eldeco-echoes-of-eden.html", null, FEATS_GREEN),
      loc("Whispers Of Wonder", "Sector 22D, Yamuna Expressway", P("eldeco-whispers-of-wonder", "hero.webp"),
        "Eldeco Whispers Of Wonder towers, Sector 22D, Yamuna Expressway",
        "3 BHK VRV air-conditioned homes in Sector 22D, with RERA details on the project page.",
        "/projects/eldeco-whispers-of-wonder.html", null, FEATS_SOCIAL),
      loc("Ballads Of Bliss", "Sector 22D, Yamuna Expressway", P("eldeco-ballads-of-bliss", "hero.webp"),
        "Eldeco Ballads Of Bliss towers, Sector 22D, Yamuna Expressway",
        "3 BHK air-conditioned premium residences in Sector 22D, the third Eldeco new launch here.",
        "/projects/eldeco-ballads-of-bliss.html", null, FEATS_GROWTH),
    ],
    priceTitle: "Project Price in Yamuna Expressway",
    priceBody: (
      <>Compare the three Sector 22D new launches by project and configuration to find a <strong>3 BHK home</strong> that fits your needs.</>
    ),
    priceTableTitle: "Projects in Yamuna Expressway – Price Overview",
    priceRows: [
      ["Echoes Of Eden, Sector 22D", "New Launch", true, "3 BHK"],
      ["Whispers Of Wonder, Sector 22D", "New Launch", true, "3 BHK"],
      ["Ballads Of Bliss, Sector 22D", "New Launch", true, "3 BHK"],
    ],
    priceNote: <>Prices and availability are subject to change. Get the latest details for <strong>projects in Yamuna Expressway</strong> by connecting with our team.</>,
    ready: {
      img: P("eldeco-ballads-of-bliss", "gallery-1.webp"),
      alt: "Eldeco Ballads Of Bliss, Sector 22D, Yamuna Expressway",
      title: "New Launch Homes in Sector 22D",
      body: "All three Eldeco projects here are new launches — enquire for floor plans, payment plan and a site visit.",
      btn: "Check Availability →",
    },
    faqSub: "Get answers to common queries about Eldeco projects in Yamuna Expressway, pricing, RERA and buying process.",
    faqs: faqs({
      subject: "a flat", city: "Yamuna Expressway",
      sectors: "Sector 22D is where all three Eldeco projects on the Yamuna Expressway are located — Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss, each offering 3 BHK homes on the expressway corridor towards Jewar Airport.",
      projects: "Eldeco Echoes Of Eden, Eldeco Whispers Of Wonder and Eldeco Ballads Of Bliss — all new launch 3 BHK projects in Sector 22D, Yamuna Expressway.",
      statusQ: "Are these Yamuna Expressway projects RERA registered?",
      statusA: "Yes — all three Sector 22D projects are RERA-registered. The RERA number of each project is given on its detail page and can be verified at up-rera.in before booking.",
    }),
    formProject: "Projects in Yamuna Expressway",
    enquireSlug: "eldeco-echoes-of-eden",
    ctaTitle: "Explore Projects in Yamuna Expressway",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Sector 22D.",
    ctaImg: P("eldeco-ballads-of-bliss", "gallery-4.webp"),
    ctaAlt: "Sports courts and greens at Eldeco Ballads Of Bliss, Sector 22D",
  }),

  "areas/noida": cfg({
    city: "Noida",
    areaHref: "/areas/noida.html",
    crumb: "Projects in Noida",
    eyebrow: "Discover Your Ideal Home in Noida",
    h1: "Projects in Noida",
    lead: "Explore all 11 Eldeco residential projects in Noida — the ongoing Live By The Greens in Sector 150 plus completed homes in Sector 119, Sector 93A Expressway and Sector 48.",
    heroImg: P("eldeco-live-by-the-greens", "gallery-2.webp"),
    heroAlt: "Central greens at Eldeco Live By The Greens, Sector 150, Noida",
    whyEyebrow: "Your Next Home in Noida",
    whyTitle: "Why Choose an Eldeco Project in Noida?",
    whyImg: P("eldeco-live-by-the-greens", "gallery-4.webp"),
    whyAlt: "Eldeco Live By The Greens, Sector 150, Noida",
    whyBody: (
      <>
        Looking for <strong>projects in Noida</strong>? Eldeco has <strong>11 residential projects in Noida</strong>{" "}
        on our list — the ongoing <strong>Live By The Greens in Sector 150</strong> and 10 completed projects across{" "}
        <strong>Sector 119, Sector 93A Expressway and Sector 48</strong>, from studio apartments to duplex
        penthouses. Every card below shows the project status clearly.
      </>
    ),
    benefits: [BENEFITS.connectivity, BENEFITS.choice, BENEFITS.social, BENEFITS.value],
    popular: [
      ["Projects in Noida", "#projects", "all"],
      ["Ongoing Projects in Noida", "#projects", "ongoing"],
      ["Ready-to-Move Flats in Noida", "#projects", "completed"],
      ["Noida Flat Price", "#noida-price", null],
      ["Buy a Flat in Noida", "#enquire", null],
    ],
    featuredTitle: "Featured Projects in Noida",
    featuredBody: (
      <>
        Discover Eldeco's <strong>residential projects in Noida</strong> across prime locations, with modern
        amenities, trusted development and a quality living environment.
      </>
    ),
    ongoingLabel: "Ongoing Projects",
    locationsTitle: "Best Locations to Buy Projects in Noida",
    locationsBody: "Choose from Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: [
      loc("Sector 150", "Sector 150, Noida", P("eldeco-live-by-the-greens", "gallery-1.webp"),
        "Eldeco Live By The Greens entrance, Sector 150, Noida",
        "A green, low-density sector with the ongoing Live By The Greens — wide roads and easy expressway access.",
        "/projects/eldeco-live-by-the-greens.html", null, FEATS_GREEN),
      loc("Sector 119", "Sector 119, Noida", P("eldeco-aamantran", "hero.webp"),
        "Eldeco Aamantran, Sector 119, Noida",
        "A well-established residential hub with four completed Eldeco projects and a peaceful living environment.",
        "#projects", "completed", FEATS_SOCIAL),
      loc("Sector 93A Expressway", "Sector 93A, Noida", P("eldeco-olympia", "hero.webp"),
        "Eldeco Olympia, Sector 93A Expressway, Noida",
        "An expressway-facing corridor with five completed Eldeco projects, close to Sector 18 and Mahamaya Flyover.",
        "#projects", "completed", FEATS_GROWTH),
    ],
    priceTitle: "Project Price in Noida",
    priceBody: (
      <>Compare residential options across key locations, project status and configurations to find a <strong>home in Noida</strong> that fits your needs.</>
    ),
    priceTableTitle: "Projects in Noida – Price Overview",
    priceRows: [
      ["Sector 150, Noida", "Ongoing Project", true, "2 & 3 BHK"],
      ["Sector 119, Noida", "Completed Project", false, "1 – 4 BHK"],
      ["Sector 93A, Noida", "Completed Project", false, "Studio – 4 BHK"],
      ["Sector 48, Noida", "Completed Project", false, "Premium Homes"],
    ],
    priceNote: <>Prices and availability are subject to change. Get the latest details for <strong>projects in Noida</strong> by connecting with our team.</>,
    ready: {
      img: P("eldeco-live-by-the-greens", "gallery-5.webp"),
      alt: "Eldeco Live By The Greens, Sector 150, Noida",
      title: "Ready-to-Move Projects in Noida",
      body: "Explore 10 completed Eldeco projects in Sector 119, Sector 93A and Sector 48 with resale and immediate possession options.",
      btn: "Check Availability →",
    },
    faqSub: "Get answers to common queries about Eldeco projects in Noida, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a flat", city: "Noida",
      sectors: "Sector 150 (ongoing Live By The Greens), Sector 119 and Sector 93A Expressway (completed projects) and Sector 48 are the locations where Eldeco projects in Noida are available on this page.",
      projects: "11 Eldeco projects in Noida — Live By The Greens (Sector 150, ongoing) and completed Aamantran, Edge, Inspire and Magnolia Park (Sector 119), The Studio, Sylvan View, Olympia, Utopia and The Klasse (Sector 93A), and Ananda (Sector 48).",
      statusQ: "Are ready-to-move Eldeco projects available in Noida?",
      statusA: "Yes — 10 completed Eldeco projects in Sector 119, Sector 93A Expressway and Sector 48 may have ready-to-move or resale options, subject to current availability. Call or WhatsApp 8799756026 to check before planning a visit.",
    }),
    formProject: "Projects in Noida",
    enquireSlug: "eldeco-live-by-the-greens",
    ctaTitle: "Explore Projects in Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Noida.",
    ctaImg: P("eldeco-aamantran", "hero.webp"),
    ctaAlt: "Eldeco Aamantran, Sector 119, Noida",
  }),

  "areas/greater-noida": cfg({
    city: "Greater Noida",
    areaHref: "/areas/greater-noida.html",
    crumb: "Projects in Greater Noida",
    eyebrow: "Discover Your Ideal Home in Greater Noida",
    h1: "Projects in Greater Noida",
    lead: "Explore all 9 Eldeco residential projects in Greater Noida — new launches in Omicron 1A and Sigma 3, ongoing La Vida Bella in Sector 12, plus completed homes in Sector Pi, Omicron 1 and Omega 1.",
    heroImg: P("eldeco-7-peaks-residences", "gallery-1.webp"),
    heroAlt: "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
    strip: [["building", "New Launch Options"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Greater Noida",
    whyTitle: "Why Choose an Eldeco Project in Greater Noida?",
    whyImg: P("eldeco-quintessence", "gallery-3.webp"),
    whyAlt: "Eldeco Quintessence, Sigma 3, Greater Noida",
    whyBody: (
      <>
        Looking for <strong>projects in Greater Noida</strong>? Eldeco has{" "}
        <strong>9 residential projects in Greater Noida</strong> on our list — two{" "}
        <strong>new launches, 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3</strong>, the ongoing{" "}
        <strong>La Vida Bella in Sector 12</strong>, and completed projects in Sector Pi, Omicron 1 and Omega 1.
      </>
    ),
    benefits: [BENEFITS.connectivity, BENEFITS.green, BENEFITS.choice, BENEFITS.value],
    popular: [
      ["Projects in Greater Noida", "#projects", "all"],
      ["New Launch Projects in Greater Noida", "#projects", "ongoing"],
      ["Ready-to-Move Flats in Greater Noida", "#projects", "completed"],
      ["Greater Noida Flat Price", "#noida-price", null],
      ["Buy a Flat in Greater Noida", "#enquire", null],
    ],
    featuredTitle: "Featured Projects in Greater Noida",
    featuredBody: (
      <>
        Discover Eldeco's <strong>residential projects in Greater Noida</strong> across prime locations, with modern
        amenities, trusted development and a quality living environment.
      </>
    ),
    locationsTitle: "Best Locations to Buy Projects in Greater Noida",
    locationsBody: "Choose from Greater Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: [
      loc("Omicron 1A", "Omicron 1A, Greater Noida", P("eldeco-7-peaks-residences", "gallery-4.webp"),
        "Pool deck at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
        "Home to the new launch 7 Peaks Residences, near the Pari Chowk side of Greater Noida.",
        "/projects/eldeco-7-peaks-residences.html", null, FEATS_GREEN),
      loc("Sigma 3", "Sigma 3, Greater Noida", P("eldeco-quintessence", "gallery-3.webp"),
        "Eldeco Quintessence, Sigma 3, Greater Noida",
        "The new launch Eldeco Quintessence brings 3 & 4 BHK apartments to Sigma 3, close to Pari Chowk.",
        "/projects/eldeco-quintessence.html", null, FEATS_SOCIAL),
      loc("Sector Pi", "Sector Pi, Greater Noida", P("eldeco-riviera", "hero.webp"),
        "Eldeco Riviera, Sector Pi, Greater Noida",
        "An established sector with four completed Eldeco projects and settled social infrastructure.",
        "#projects", "completed", FEATS_GROWTH),
    ],
    priceTitle: "Project Price in Greater Noida",
    priceBody: (
      <>Compare residential options across key locations, project status and configurations to find a <strong>home in Greater Noida</strong> that fits your needs.</>
    ),
    priceTableTitle: "Projects in Greater Noida – Price Overview",
    priceRows: [
      ["Omicron 1A, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sector 12, Greater Noida", "Ongoing Project", true, "3 & 4 BHK"],
      ["Sector Pi, Greater Noida", "Completed Project", false, "2 – 3 BHK"],
    ],
    priceNote: <>Prices and availability are subject to change. Get the latest details for <strong>projects in Greater Noida</strong> by connecting with our team.</>,
    ready: {
      img: P("eldeco-la-vida-bella", "gallery-1.webp"),
      alt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
      title: "New Launch & Ready-to-Move Options",
      body: "Explore the new launches 7 Peaks and Quintessence, ongoing La Vida Bella, plus completed options in Sector Pi.",
      btn: "Check Availability →",
    },
    faqSub: "Get answers to common queries about Eldeco projects in Greater Noida, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a flat", city: "Greater Noida",
      sectors: "Omicron 1A and Sigma 3 (new launches), Sector 12 (ongoing) and Sector Pi, Omicron 1 and Omega 1 (completed) are the locations where Eldeco projects in Greater Noida are available on this page.",
      projects: "9 Eldeco projects in Greater Noida — 7 Peaks Residences (Omicron 1A) and Quintessence (Sigma 3) new launches, La Vida Bella (Sector 12, ongoing), and completed Mystic Greens, Golf View Apartments, The Castle, Riviera, Residency Greens and Green Meadows.",
      statusQ: "Which Eldeco projects in Greater Noida are new launches?",
      statusA: "Eldeco 7 Peaks Residences in Omicron 1A and Eldeco Quintessence in Sigma 3 are the new launch projects on this page. Eldeco La Vida Bella in Sector 12 is ongoing.",
    }),
    formProject: "Projects in Greater Noida",
    enquireSlug: "eldeco-7-peaks-residences",
    ctaTitle: "Explore Projects in Greater Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Greater Noida.",
    ctaImg: P("eldeco-7-peaks-residences", "gallery-3.webp"),
    ctaAlt: "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
  }),

  // ---- 4 BHK pages ------------------------------------------------------
  "4-bhk-flats-in-noida": cfg({
    city: "Noida",
    areaHref: "/areas/noida.html",
    crumb: "4 BHK Flats in Noida",
    eyebrow: "Discover Your Ideal Home in Noida",
    h1: "4 BHK Flats in Noida",
    lead: "Explore Eldeco 4 BHK options in Noida — Aamantran in Sector 119 and Sylvan View duplex penthouses in Sector 93A Expressway, both completed and ready-to-move.",
    heroImg: P("eldeco-sylvan-view", "hero.webp"),
    heroAlt: "Eldeco Sylvan View duplex penthouses, Sector 93A Expressway, Noida",
    strip: [["building", "Spacious 4 BHK Homes"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Noida",
    whyTitle: "Why Choose a 4 BHK Flat in Noida?",
    whyImg: P("eldeco-aamantran", "hero.webp"),
    whyAlt: "Eldeco Aamantran, Sector 119, Noida",
    whyBody: (
      <>
        Looking to buy a <strong>4 BHK flat in Noida</strong>? Eldeco has{" "}
        <strong>2 projects in Noida with a 4 BHK option</strong> — Aamantran in Sector 119 and Sylvan View duplex
        penthouses in Sector 93A Expressway. <strong>Both are completed</strong>, so a 4 BHK here is a
        ready-to-move or resale home, subject to availability. For a fresh 4 BHK booking, see the new launch
        options in Greater Noida below.
      </>
    ),
    benefits: [BENEFITS.family, BENEFITS.connectivity, BENEFITS.social, BENEFITS.value],
    popular: [
      ["4 BHK Flats in Noida", "#projects", "all"],
      ["4 BHK Apartments in Noida", "#projects", "all"],
      ["Buy 4 BHK Flat in Noida", "#enquire", null],
      ["Noida 4 BHK Flat Price", "#noida-price", null],
      ["4 BHK Ready-to-Move Flats in Noida", "#projects", "completed"],
    ],
    featuredTitle: "Featured 4 BHK Projects in Noida",
    featuredBody: (
      <>
        Discover Eldeco's residential projects offering <strong>4 BHK flats in Noida</strong>, with modern
        amenities, trusted development and a quality living environment.
      </>
    ),
    ongoingLabel: "Ongoing Projects",
    locationsTitle: "Best Locations to Buy 4 BHK Flats in Noida",
    locationsBody: "Eldeco 4 BHK options in Noida are in Sector 119 and Sector 93A Expressway — with fresh 4 BHK bookings open in Greater Noida.",
    locations: [
      loc("Sector 119", "Sector 119, Noida", P("eldeco-aamantran", "hero.webp"),
        "Eldeco Aamantran, Sector 119, Noida",
        "Aamantran offers 2–4 BHK apartments in this well-established, peaceful residential hub.",
        "/projects/eldeco-aamantran.html", null, FEATS_SOCIAL),
      loc("Sector 93A Expressway", "Sector 93A, Noida", P("eldeco-sylvan-view", "hero.webp"),
        "Eldeco Sylvan View, Sector 93A Expressway, Noida",
        "Sylvan View offers 3–4 BHK duplex penthouses on the expressway corridor, close to Sector 18.",
        "/projects/eldeco-sylvan-view.html", null, FEATS_GROWTH),
      loc("Greater Noida 4 BHK", "Greater Noida", P("eldeco-7-peaks-residences", "hero.webp"),
        "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
        "Want a fresh booking? New launch and ongoing 4 BHK options are open in Greater Noida.",
        "/4-bhk-flats-in-greater-noida.html", null, FEATS_GREEN),
    ],
    priceTitle: "4 BHK Flat Price in Noida",
    priceBody: (
      <>Compare residential options across key locations, project status and configurations to find a <strong>4 BHK home</strong> that fits your needs.</>
    ),
    priceTableTitle: "4 BHK Flats in Noida – Price Overview",
    priceRows: [
      ["Sector 119, Noida", "Completed Project", false, "2 – 4 BHK"],
      ["Sector 93A, Noida", "Completed Project", false, "3 – 4 BHK Duplex"],
    ],
    priceNote: <>Prices and availability are subject to change. Get the latest details for <strong>4 BHK flats in Noida</strong> by connecting with our team.</>,
    ready: {
      img: P("eldeco-olympia", "hero.webp"),
      alt: "Eldeco Olympia, Sector 93A Expressway, Noida",
      title: "Ready-to-Move 4 BHK Flats in Noida",
      body: "Both Eldeco 4 BHK projects in Noida are completed — check current resale and ready-to-move availability.",
      btn: "Check Availability →",
    },
    faqSub: "Get answers to common queries about 4 BHK flats in Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a 4 BHK flat", city: "Noida",
      sectors: "Sector 119 (Aamantran) and Sector 93A Expressway (Sylvan View duplex penthouses) are the locations where Eldeco 4 BHK options in Noida are available on this page.",
      projects: "Eldeco Aamantran (Sector 119, completed, 2–4 BHK) and Eldeco Sylvan View (Sector 93A Expressway, completed, 3–4 BHK duplex penthouses) offer 4 BHK configurations in Noida.",
      statusQ: "Is there an ongoing or new launch 4 BHK project in Noida?",
      statusA: "There is currently no ongoing or new-launch Eldeco project in Noida offering 4 BHK — both Noida options are completed. For a fresh 4 BHK booking, Eldeco's new launches in Greater Noida are the nearest alternatives; call 8799756026 for details.",
    }),
    formProject: "4 BHK Flats in Noida",
    enquireSlug: "eldeco-aamantran",
    ctaTitle: "Explore 4 BHK Flats in Noida",
    ctaBody: "Get the latest price, availability and site visit assistance for Eldeco 4 BHK homes in Noida.",
    ctaImg: P("eldeco-sylvan-view", "hero.webp"),
    ctaAlt: "Eldeco Sylvan View, Sector 93A Expressway, Noida",
  }),

  "4-bhk-flats-in-greater-noida": cfg({
    city: "Greater Noida",
    areaHref: "/areas/greater-noida.html",
    crumb: "4 BHK Flats in Greater Noida",
    eyebrow: "Discover Your Ideal Home in Greater Noida",
    h1: "4 BHK Flats in Greater Noida",
    lead: "Explore new launch and ongoing 4 BHK apartments by Eldeco in Greater Noida — 7 Peaks Residences in Omicron 1A, Quintessence in Sigma 3 and La Vida Bella in Sector 12.",
    heroImg: P("eldeco-la-vida-bella", "gallery-3.webp"),
    heroAlt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
    strip: [["building", "New Launch 4 BHK"], ["pin", "Prime Locations"], ["sofa", "Spacious Layouts"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Greater Noida",
    whyTitle: "Why Choose a 4 BHK Flat in Greater Noida?",
    whyImg: P("eldeco-quintessence", "gallery-2.webp"),
    whyAlt: "Eldeco Quintessence, Sigma 3, Greater Noida",
    whyBody: (
      <>
        Looking to buy a <strong>4 BHK flat in Greater Noida</strong>? All{" "}
        <strong>3 Eldeco projects with a 4 BHK option here are live projects</strong> — new launches{" "}
        <strong>7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3</strong>, plus the ongoing{" "}
        <strong>La Vida Bella in Sector 12</strong>. That means fresh bookings with a choice of floors and layouts.
      </>
    ),
    benefits: [BENEFITS.family, BENEFITS.connectivity, BENEFITS.green, BENEFITS.value],
    popular: [
      ["4 BHK Flats in Greater Noida", "#projects", "all"],
      ["4 BHK Apartments in Greater Noida", "#projects", "all"],
      ["Buy 4 BHK Flat in Greater Noida", "#enquire", null],
      ["Greater Noida 4 BHK Flat Price", "#noida-price", null],
      ["4 BHK New Launch in Greater Noida", "#projects", "ongoing"],
    ],
    featuredTitle: "Featured 4 BHK Projects in Greater Noida",
    featuredBody: (
      <>
        Discover Eldeco's residential projects offering <strong>4 BHK flats in Greater Noida</strong>, with modern
        amenities, trusted development and a quality living environment.
      </>
    ),
    locationsTitle: "Best Locations to Buy 4 BHK Flats in Greater Noida",
    locationsBody: "Choose from Greater Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: [
      loc("Omicron 1A", "Omicron 1A, Greater Noida", P("eldeco-7-peaks-residences", "gallery-4.webp"),
        "Pool deck at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
        "Home to the new launch 7 Peaks Residences with 3 & 4 BHK residences, near Pari Chowk.",
        "/projects/eldeco-7-peaks-residences.html", null, FEATS_GREEN),
      loc("Sigma 3", "Sigma 3, Greater Noida", P("eldeco-quintessence", "gallery-3.webp"),
        "Eldeco Quintessence, Sigma 3, Greater Noida",
        "The new launch Eldeco Quintessence brings 3 & 4 BHK apartments to Sigma 3.",
        "/projects/eldeco-quintessence.html", null, FEATS_SOCIAL),
      loc("Sector 12", "Sector 12, Greater Noida", P("eldeco-la-vida-bella", "hero.webp"),
        "Eldeco La Vida Bella, Sector 12, Greater Noida",
        "An established sector with the ongoing La Vida Bella 3 & 4 BHK premium residences.",
        "/projects/eldeco-la-vida-bella.html", null, FEATS_GROWTH),
    ],
    priceTitle: "4 BHK Flat Price in Greater Noida",
    priceBody: (
      <>Compare residential options across key locations, project status and configurations to find a <strong>4 BHK home</strong> that fits your needs.</>
    ),
    priceTableTitle: "4 BHK Flats in Greater Noida – Price Overview",
    priceRows: [
      ["Omicron 1A, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sector 12, Greater Noida", "Ongoing Project", true, "3 & 4 BHK"],
    ],
    priceNote: <>Prices and availability are subject to change. Get the latest details for <strong>4 BHK flats in Greater Noida</strong> by connecting with our team.</>,
    ready: {
      img: P("eldeco-la-vida-bella", "gallery-4.webp"),
      alt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
      title: "New Launch 4 BHK Flats in Greater Noida",
      body: "Explore the new launch 7 Peaks Residences and Quintessence, plus ongoing La Vida Bella in Sector 12.",
      btn: "Check Availability →",
    },
    faqSub: "Get answers to common queries about 4 BHK flats in Greater Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a 4 BHK flat", city: "Greater Noida",
      sectors: "Omicron 1A (7 Peaks Residences), Sigma 3 (Quintessence) and Sector 12 (La Vida Bella) are the locations where Eldeco 4 BHK options in Greater Noida are available on this page.",
      projects: "Eldeco 7 Peaks Residences (Omicron 1A, new launch), Eldeco Quintessence (Sigma 3, new launch) and Eldeco La Vida Bella (Sector 12, ongoing) offer 4 BHK configurations in Greater Noida.",
      statusQ: "Are ready-to-move 4 BHK flats available in Greater Noida?",
      statusA: "There is no completed Eldeco project in Greater Noida with a 4 BHK configuration on our list — all three options are new launch or ongoing, so these are fresh bookings. Call or WhatsApp 8799756026 for price and floor plans.",
    }),
    formProject: "4 BHK Flats in Greater Noida",
    enquireSlug: "eldeco-7-peaks-residences",
    ctaTitle: "Explore 4 BHK Flats in Greater Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco 4 BHK homes in Greater Noida.",
    ctaImg: P("eldeco-la-vida-bella", "gallery-2.webp"),
    ctaAlt: "Pool deck at Eldeco La Vida Bella, Sector 12, Greater Noida",
  }),

  // ---- Residential pages --------------------------------------------------
  "residential-projects-in-noida": cfg({
    city: "Noida",
    areaHref: "/areas/noida.html",
    crumb: "Residential Projects in Noida",
    eyebrow: "Discover Your Ideal Home in Noida",
    h1: "Residential Projects in Noida",
    lead: "Explore all 11 Eldeco residential projects in Noida — ongoing Live By The Greens in Sector 150 and completed homes in Sector 119, Sector 93A Expressway and Sector 48.",
    heroImg: P("eldeco-live-by-the-greens", "hero.webp"),
    heroAlt: "Eldeco Live By The Greens towers, Sector 150, Noida",
    whyEyebrow: "Your Next Home in Noida",
    whyTitle: "Why Choose a Residential Project in Noida?",
    whyImg: P("eldeco-live-by-the-greens", "gallery-6.webp"),
    whyAlt: "Swimming pool at Eldeco Live By The Greens, Sector 150, Noida",
    whyBody: (
      <>
        Looking for <strong>residential projects in Noida</strong>? Eldeco has{" "}
        <strong>11 residential projects in Noida</strong> on our list — the ongoing{" "}
        <strong>Live By The Greens in Sector 150</strong> with 2 &amp; 3 BHK apartments, and 10 completed
        residential projects across <strong>Sector 119, Sector 93A Expressway and Sector 48</strong>, covering
        studio apartments to duplex penthouses.
      </>
    ),
    benefits: [BENEFITS.connectivity, BENEFITS.choice, BENEFITS.social, BENEFITS.value],
    popular: [
      ["Residential Projects in Noida", "#projects", "all"],
      ["Ongoing Residential Projects in Noida", "#projects", "ongoing"],
      ["Ready-to-Move Homes in Noida", "#projects", "completed"],
      ["Noida Residential Project Price", "#noida-price", null],
      ["Buy a Home in Noida", "#enquire", null],
    ],
    featuredTitle: "Featured Residential Projects in Noida",
    featuredBody: (
      <>
        Discover Eldeco's <strong>residential projects in Noida</strong> across prime locations, with modern
        amenities, trusted development and a quality living environment.
      </>
    ),
    ongoingLabel: "Ongoing Projects",
    locationsTitle: "Best Locations for Residential Projects in Noida",
    locationsBody: "Choose from Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: [
      loc("Sector 150", "Sector 150, Noida", P("eldeco-live-by-the-greens", "gallery-2.webp"),
        "Central greens at Eldeco Live By The Greens, Sector 150, Noida",
        "A green, low-density sector with the ongoing Live By The Greens and easy expressway access.",
        "/projects/eldeco-live-by-the-greens.html", null, FEATS_GREEN),
      loc("Sector 119", "Sector 119, Noida", P("eldeco-inspire", "hero.webp"),
        "Eldeco Inspire, Sector 119, Noida",
        "A well-established residential hub with four completed Eldeco projects.",
        "#projects", "completed", FEATS_SOCIAL),
      loc("Sector 93A Expressway", "Sector 93A, Noida", P("eldeco-utopia", "hero.webp"),
        "Eldeco Utopia, Sector 93A Expressway, Noida",
        "An expressway-facing corridor with five completed Eldeco residential projects.",
        "#projects", "completed", FEATS_GROWTH),
    ],
    priceTitle: "Residential Project Price in Noida",
    priceBody: (
      <>Compare residential options across key locations, project status and configurations to find a <strong>home in Noida</strong> that fits your needs.</>
    ),
    priceTableTitle: "Residential Projects in Noida – Price Overview",
    priceRows: [
      ["Sector 150, Noida", "Ongoing Project", true, "2 & 3 BHK"],
      ["Sector 119, Noida", "Completed Project", false, "1 – 4 BHK"],
      ["Sector 93A, Noida", "Completed Project", false, "Studio – 4 BHK"],
      ["Sector 48, Noida", "Completed Project", false, "Premium Homes"],
    ],
    priceNote: <>Prices and availability are subject to change. Get the latest details for <strong>residential projects in Noida</strong> by connecting with our team.</>,
    ready: {
      img: P("eldeco-olympia", "hero.webp"),
      alt: "Eldeco Olympia, Sector 93A Expressway, Noida",
      title: "Ready-to-Move Homes in Noida",
      body: "Explore 10 completed Eldeco residential projects with resale and immediate possession options.",
      btn: "Check Availability →",
    },
    faqSub: "Get answers to common queries about residential projects in Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a residential project", city: "Noida",
      sectors: "Sector 150 (ongoing Live By The Greens), Sector 119 and Sector 93A Expressway (completed projects) and Sector 48 are the locations where Eldeco residential projects in Noida are available on this page.",
      projects: "11 Eldeco residential projects in Noida — Live By The Greens (Sector 150, ongoing) and completed Aamantran, Edge, Inspire and Magnolia Park (Sector 119), The Studio, Sylvan View, Olympia, Utopia and The Klasse (Sector 93A), and Ananda (Sector 48).",
      statusQ: "Are ready-to-move residential projects available in Noida?",
      statusA: "Yes — 10 completed Eldeco residential projects in Sector 119, Sector 93A Expressway and Sector 48 may have ready-to-move or resale options, subject to current availability. Call or WhatsApp 8799756026 to check before planning a visit.",
    }),
    formProject: "Residential Projects in Noida",
    enquireSlug: "eldeco-live-by-the-greens",
    ctaTitle: "Explore Residential Projects in Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco residential projects in Noida.",
    ctaImg: P("eldeco-live-by-the-greens", "gallery-1.webp"),
    ctaAlt: "Eldeco Live By The Greens entrance, Sector 150, Noida",
  }),

  "residential-projects-in-greater-noida": cfg({
    city: "Greater Noida",
    areaHref: "/areas/greater-noida.html",
    crumb: "Residential Projects in Greater Noida",
    eyebrow: "Discover Your Ideal Home in Greater Noida",
    h1: "Residential Projects in Greater Noida",
    lead: "Explore all 9 Eldeco residential projects in Greater Noida — new launches in Omicron 1A and Sigma 3, ongoing La Vida Bella in Sector 12, plus completed homes in Sector Pi, Omicron 1 and Omega 1.",
    heroImg: P("eldeco-quintessence", "gallery-3.webp"),
    heroAlt: "Eldeco Quintessence, Sigma 3, Greater Noida",
    strip: [["building", "New Launch Options"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Greater Noida",
    whyTitle: "Why Choose a Residential Project in Greater Noida?",
    whyImg: P("eldeco-la-vida-bella", "gallery-2.webp"),
    whyAlt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
    whyBody: (
      <>
        Looking for <strong>residential projects in Greater Noida</strong>? Eldeco has{" "}
        <strong>9 residential projects in Greater Noida</strong> on our list — two{" "}
        <strong>new launches, 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3</strong>, the ongoing{" "}
        <strong>La Vida Bella in Sector 12</strong>, and completed homes in Sector Pi, Omicron 1 and Omega 1.
      </>
    ),
    benefits: [BENEFITS.connectivity, BENEFITS.green, BENEFITS.choice, BENEFITS.value],
    popular: [
      ["Residential Projects in Greater Noida", "#projects", "all"],
      ["New Launch Residential Projects", "#projects", "ongoing"],
      ["Ready-to-Move Homes in Greater Noida", "#projects", "completed"],
      ["Greater Noida Residential Price", "#noida-price", null],
      ["Buy a Home in Greater Noida", "#enquire", null],
    ],
    featuredTitle: "Featured Residential Projects in Greater Noida",
    featuredBody: (
      <>
        Discover Eldeco's <strong>residential projects in Greater Noida</strong> across prime locations, with
        modern amenities, trusted development and a quality living environment.
      </>
    ),
    locationsTitle: "Best Locations for Residential Projects in Greater Noida",
    locationsBody: "Choose from Greater Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: [
      loc("Omicron 1A", "Omicron 1A, Greater Noida", P("eldeco-7-peaks-residences", "hero.webp"),
        "Eldeco 7 Peaks Residences towers, Omicron 1A, Greater Noida",
        "Home to the new launch 7 Peaks Residences, near the Pari Chowk side of Greater Noida.",
        "/projects/eldeco-7-peaks-residences.html", null, FEATS_GREEN),
      loc("Sigma 3", "Sigma 3, Greater Noida", P("eldeco-quintessence", "gallery-2.webp"),
        "Eldeco Quintessence, Sigma 3, Greater Noida",
        "The new launch Eldeco Quintessence brings 3 & 4 BHK apartments to Sigma 3.",
        "/projects/eldeco-quintessence.html", null, FEATS_SOCIAL),
      loc("Sector Pi", "Sector Pi, Greater Noida", P("eldeco-the-castle", "hero.webp"),
        "Eldeco The Castle, Sector Pi, Greater Noida",
        "An established sector with four completed Eldeco residential projects.",
        "#projects", "completed", FEATS_GROWTH),
    ],
    priceTitle: "Residential Project Price in Greater Noida",
    priceBody: (
      <>Compare residential options across key locations, project status and configurations to find a <strong>home in Greater Noida</strong> that fits your needs.</>
    ),
    priceTableTitle: "Residential Projects in Greater Noida – Price Overview",
    priceRows: [
      ["Omicron 1A, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sector 12, Greater Noida", "Ongoing Project", true, "3 & 4 BHK"],
      ["Sector Pi, Greater Noida", "Completed Project", false, "2 – 3 BHK"],
    ],
    priceNote: <>Prices and availability are subject to change. Get the latest details for <strong>residential projects in Greater Noida</strong> by connecting with our team.</>,
    ready: {
      img: P("eldeco-7-peaks-residences", "gallery-5.webp"),
      alt: "Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
      title: "New Launch & Ready-to-Move Options",
      body: "Explore the new launches 7 Peaks and Quintessence, ongoing La Vida Bella, plus completed options in Sector Pi.",
      btn: "Check Availability →",
    },
    faqSub: "Get answers to common queries about residential projects in Greater Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: faqs({
      subject: "a residential project", city: "Greater Noida",
      sectors: "Omicron 1A and Sigma 3 (new launches), Sector 12 (ongoing) and Sector Pi, Omicron 1 and Omega 1 (completed) are the locations where Eldeco residential projects in Greater Noida are available on this page.",
      projects: "9 Eldeco residential projects in Greater Noida — 7 Peaks Residences (Omicron 1A) and Quintessence (Sigma 3) new launches, La Vida Bella (Sector 12, ongoing), and completed Mystic Greens, Golf View Apartments, The Castle, Riviera, Residency Greens and Green Meadows.",
      statusQ: "Which residential projects in Greater Noida are new launches?",
      statusA: "Eldeco 7 Peaks Residences in Omicron 1A and Eldeco Quintessence in Sigma 3 are the new launch residential projects on this page. Eldeco La Vida Bella in Sector 12 is ongoing.",
    }),
    formProject: "Residential Projects in Greater Noida",
    enquireSlug: "eldeco-7-peaks-residences",
    ctaTitle: "Explore Residential Projects in Greater Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco residential projects in Greater Noida.",
    ctaImg: P("eldeco-la-vida-bella", "hero.webp"),
    ctaAlt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
  }),

  "residential-projects-in-yamuna-expressway": cfg({
    city: "Yamuna Expressway",
    areaHref: "/areas/yamuna-expressway.html",
    crumb: "Residential Projects in Yamuna Expressway",
    eyebrow: "New Launch Homes on Yamuna Expressway",
    h1: "Residential Projects in Yamuna Expressway",
    lead: "Explore Eldeco's 3 new launch residential projects in Sector 22D, Yamuna Expressway — 3 BHK homes near the upcoming Jewar Airport corridor.",
    heroImg: P("eldeco-ballads-of-bliss", "hero.webp"),
    heroAlt: "Eldeco Ballads Of Bliss towers, Sector 22D, Yamuna Expressway",
    strip: [["building", "3 New Launch Projects"], ["pin", "Sector 22D"], ["road", "Expressway Connectivity"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home on Yamuna Expressway",
    whyTitle: "Why Choose a Residential Project on Yamuna Expressway?",
    whyImg: P("eldeco-echoes-of-eden", "gallery-2.webp"),
    whyAlt: "Eldeco Echoes Of Eden, Sector 22D, Yamuna Expressway",
    whyBody: (
      <>
        Looking for <strong>residential projects in Yamuna Expressway</strong>? Eldeco has{" "}
        <strong>3 new launch residential projects in Sector 22D</strong> — Echoes Of Eden, Whispers Of Wonder and
        Ballads Of Bliss — each offering <strong>3 BHK homes</strong>. All three are RERA-registered, with the RERA
        number on each project page.
      </>
    ),
    benefits: [BENEFITS.airport, BENEFITS.green, BENEFITS.trust, BENEFITS.value],
    popular: [
      ["Residential Projects in Yamuna Expressway", "#projects", "all"],
      ["New Launch Homes in Sector 22D", "#projects", "ongoing"],
      ["3 BHK Flats in Yamuna Expressway", "#projects", "all"],
      ["Yamuna Expressway Home Price", "#noida-price", null],
      ["Buy a Home in Sector 22D", "#enquire", null],
    ],
    featuredTitle: "Featured Residential Projects in Yamuna Expressway",
    featuredBody: (
      <>
        Discover Eldeco's <strong>new launch residential projects in Yamuna Expressway</strong>, all in Sector 22D,
        with modern amenities, trusted development and a quality living environment.
      </>
    ),
    locationsTitle: "Best Locations for Residential Projects in Yamuna Expressway",
    locationsBody: "All three Eldeco residential projects sit in Sector 22D on the Yamuna Expressway — compare them below and pick the home that fits your family.",
    locations: [
      loc("Echoes Of Eden", "Sector 22D, Yamuna Expressway", P("eldeco-echoes-of-eden", "gallery-3.webp"),
        "Eldeco Echoes Of Eden, Sector 22D, Yamuna Expressway",
        "3 BHK VRV air-conditioned homes in Sector 22D, a new launch on the expressway corridor.",
        "/projects/eldeco-echoes-of-eden.html", null, FEATS_GREEN),
      loc("Whispers Of Wonder", "Sector 22D, Yamuna Expressway", P("eldeco-whispers-of-wonder", "gallery-3.webp"),
        "Eldeco Whispers Of Wonder, Sector 22D, Yamuna Expressway",
        "3 BHK VRV air-conditioned homes in Sector 22D, with RERA details on the project page.",
        "/projects/eldeco-whispers-of-wonder.html", null, FEATS_SOCIAL),
      loc("Ballads Of Bliss", "Sector 22D, Yamuna Expressway", P("eldeco-ballads-of-bliss", "gallery-2.webp"),
        "Eldeco Ballads Of Bliss, Sector 22D, Yamuna Expressway",
        "3 BHK air-conditioned premium residences in Sector 22D, the third Eldeco new launch here.",
        "/projects/eldeco-ballads-of-bliss.html", null, FEATS_GROWTH),
    ],
    priceTitle: "Residential Project Price in Yamuna Expressway",
    priceBody: (
      <>Compare the three Sector 22D new launches by project and configuration to find a <strong>3 BHK home</strong> that fits your needs.</>
    ),
    priceTableTitle: "Residential Projects in Yamuna Expressway – Price Overview",
    priceRows: [
      ["Echoes Of Eden, Sector 22D", "New Launch", true, "3 BHK"],
      ["Whispers Of Wonder, Sector 22D", "New Launch", true, "3 BHK"],
      ["Ballads Of Bliss, Sector 22D", "New Launch", true, "3 BHK"],
    ],
    priceNote: <>Prices and availability are subject to change. Get the latest details for <strong>residential projects in Yamuna Expressway</strong> by connecting with our team.</>,
    ready: {
      img: P("eldeco-whispers-of-wonder", "gallery-6.webp"),
      alt: "Eldeco Whispers Of Wonder, Sector 22D, Yamuna Expressway",
      title: "New Launch Homes in Sector 22D",
      body: "All three Eldeco residential projects here are new launches — enquire for floor plans and a site visit.",
      btn: "Check Availability →",
    },
    faqSub: "Get answers to common queries about residential projects in Yamuna Expressway, pricing, RERA and buying process.",
    faqs: faqs({
      subject: "a residential project", city: "Yamuna Expressway",
      sectors: "Sector 22D is where all three Eldeco residential projects on the Yamuna Expressway are located — Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss, each offering 3 BHK homes.",
      projects: "Eldeco Echoes Of Eden, Eldeco Whispers Of Wonder and Eldeco Ballads Of Bliss — all new launch 3 BHK residential projects in Sector 22D, Yamuna Expressway.",
      statusQ: "Are these residential projects RERA registered?",
      statusA: "Yes — all three Sector 22D residential projects are RERA-registered. The RERA number of each project is given on its detail page and can be verified at up-rera.in before booking.",
    }),
    formProject: "Residential Projects in Yamuna Expressway",
    enquireSlug: "eldeco-whispers-of-wonder",
    ctaTitle: "Explore Residential Projects in Yamuna Expressway",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco residential projects in Sector 22D.",
    ctaImg: P("eldeco-echoes-of-eden", "hero.webp"),
    ctaAlt: "Eldeco Echoes Of Eden towers, Sector 22D, Yamuna Expressway",
  }),
};
