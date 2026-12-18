// SEO landing pages (hand-maintained; added 2026-12-10 at the owner's request).
// Every page filters the REAL inventory in projects.js — no project, price or
// RERA number is invented here. Pages with few/zero matches say so plainly and
// show clearly-labelled nearest alternatives instead of a padded list.
import { PROJECTS } from "./projects.js";

const STATUS_ORDER = { "New Launch": 0, Ongoing: 1, Completed: 2 };
const byStatus = (a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status];

// Bedroom counts mentioned in a config string, e.g.
// "2 & 3 BR Apartments" -> {2,3}; "2–4 BR Apartments" -> {2,3,4};
// "3 BHK Residential Apartments" -> {3}; "Premium Residences" -> {}.
export function bhkSet(config) {
  const set = new Set();
  const range = config.match(/(\d)\s*[–-]\s*(\d)\s*(?:BR|BHK)/i);
  if (range) {
    for (let n = Number(range[1]); n <= Number(range[2]); n++) set.add(n);
    return set;
  }
  for (const m of config.matchAll(/(\d)\s*(?:&|BR|BHK)/gi)) set.add(Number(m[1]));
  return set;
}

const isNewLaunch = (p) => p.status === "New Launch";
const isLive = (p) => p.status === "New Launch" || p.status === "Ongoing";
const inArea = (area) => (p) => p.area === area;
const hasBhk = (n) => (p) => bhkSet(p.config).has(n);
// The inventory has no type field: every listed Eldeco project here is
// residential (apartments / residences / homes / studio / penthouses).
const isResidential = () => true;
const isCommercial = () => false;

function pick(filter) {
  return PROJECTS.filter(filter).sort(byStatus);
}

// Visible FAQs on the 2 BHK Flats in Noida page — also used for its
// FAQPage schema in routes.jsx, so the two always match.
export const NOIDA_2BHK_FAQS = [
  {
    q: "What is the price of a 2 BHK flat in Noida?",
    a: "The price of a 2 BHK flat in Noida varies based on the location, project, configuration and possession status. For the latest price and availability, you can get in touch with our team on 8799756026.",
  },
  {
    q: "Which sectors are best for buying a 2 BHK flat in Noida?",
    a: "Sector 150, Sector 119 and the Noida Expressway belt (including Sector 93A) are the locations where Eldeco 2 BHK options are available on this page. The right sector depends on your budget, workplace connectivity and whether you want an ongoing or a ready-to-move home.",
  },
  {
    q: "Are ready-to-move 2 BHK flats available in Noida?",
    a: "Yes — completed Eldeco projects in Sector 119 and Sector 93A may have ready-to-move or resale 2 BHK options, subject to current availability. Call or WhatsApp 8799756026 to check before planning a visit.",
  },
  {
    q: "Which Eldeco projects offer 2 BHK apartments in Noida?",
    a: "Eldeco Live By The Greens (Sector 150, ongoing), Eldeco Aamantran, Eldeco Edge and Eldeco Inspire (Sector 119, completed) and Eldeco Olympia (Sector 93A Expressway, completed) offer 2 BHK configurations.",
  },
  {
    q: "What are the key things to check before buying a 2 BHK apartment?",
    a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession or occupancy status, maintenance charges and connectivity to metro, schools and hospitals.",
  },
];

// Visible FAQs on the 3 BHK Flats in Noida page — also used for its
// FAQPage schema in routes.jsx, so the two always match.
export const NOIDA_3BHK_FAQS = [
  {
    q: "What is the price of a 3 BHK flat in Noida?",
    a: "The price of a 3 BHK flat in Noida varies based on the location, project, configuration and possession status. Prices on this page are on request — for the latest price and availability, get in touch with our team on 8799756026.",
  },
  {
    q: "Which sectors are best for buying a 3 BHK flat in Noida?",
    a: "Sector 150 (ongoing Live By The Greens), Sector 119 (completed Aamantran and Inspire) and Sector 93A Expressway (completed Olympia and Sylvan View) are the locations where Eldeco 3 BHK options are available on this page.",
  },
  {
    q: "Are ready-to-move 3 BHK flats available in Noida?",
    a: "Yes — completed Eldeco projects in Sector 119 and Sector 93A may have ready-to-move or resale 3 BHK options, subject to current availability. Call or WhatsApp 8799756026 to check before planning a visit.",
  },
  {
    q: "Which Eldeco projects offer 3 BHK apartments in Noida?",
    a: "Eldeco Live By The Greens (Sector 150, ongoing), Eldeco Aamantran and Eldeco Inspire (Sector 119, completed), and Eldeco Sylvan View and Eldeco Olympia (Sector 93A Expressway, completed) offer 3 BHK configurations.",
  },
  {
    q: "What are the key things to check before buying a 3 BHK apartment?",
    a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession or occupancy status, maintenance charges and connectivity to metro, schools and hospitals.",
  },
];

// Visible FAQs on the 3 BHK Flats in Greater Noida page — also used for
// its FAQPage schema in routes.jsx, so the two always match.
export const GREATER_NOIDA_3BHK_FAQS = [
  {
    q: "What is the price of a 3 BHK flat in Greater Noida?",
    a: "The price of a 3 BHK flat in Greater Noida varies based on the location, project, configuration and possession status. Prices on this page are on request — for the latest price and availability, get in touch with our team on 8799756026.",
  },
  {
    q: "Which Eldeco 3 BHK projects are new launches in Greater Noida?",
    a: "Eldeco 7 Peaks Residences in Omicron 1A and Eldeco Quintessence in Sigma 3 are the new launch 3 BHK projects on this page. Eldeco La Vida Bella in Sector 12 is ongoing.",
  },
  {
    q: "Are ready-to-move 3 BHK flats available in Greater Noida?",
    a: "Yes — completed Eldeco projects in Sector Omicron 1 and Sector Pi may have ready-to-move or resale 3 BHK options, subject to current availability. Call or WhatsApp 8799756026 to check before planning a visit.",
  },
  {
    q: "Which Eldeco projects offer 3 BHK apartments in Greater Noida?",
    a: "Eldeco 7 Peaks Residences (Omicron 1A, new launch), Eldeco Quintessence (Sigma 3, new launch), Eldeco La Vida Bella (Sector 12, ongoing), Eldeco Mystic Greens (Sector Omicron 1, completed), and Eldeco The Castle and Eldeco Riviera (Sector Pi, completed) offer 3 BHK configurations.",
  },
  {
    q: "What are the key things to check before buying a 3 BHK apartment?",
    a: "Check the project's RERA registration at up-rera.in, carpet area, total cost including stamp duty and registration, possession or occupancy status, maintenance charges and connectivity to metro, schools and hospitals.",
  },
];

export const LANDING_PAGES = [
  {
    slug: "eldeco-new-launch-projects-in-greater-noida",
    label: "Eldeco New Launch Projects in Greater Noida",
    h1: "Eldeco New Launch Projects in Greater Noida",
    title:
      "Eldeco New Launch Projects in Greater Noida — 7 Peaks & Quintessence | Authorized Channel Partner",
    desc: "Eldeco new launch projects in Greater Noida — 7 Peaks Residences in Omicron 1A (RERA UPRERAPRJ106523/01/2026) and Eldeco Quintessence, 3 & 4 BHK apartments in Sigma 3. Price on request; enquire on WhatsApp for floor plans and site visits.",
    lead: "The latest Eldeco Group launches in Greater Noida, with official details and price on request.",
    matches: () => pick((p) => isNewLaunch(p) && inArea("Greater Noida")(p)),
    matchHeading: "New Launch Eldeco Projects in Greater Noida",
    intro: (m) =>
      `<p>Right now there are <strong>${m.length} Eldeco new launch projects in Greater Noida</strong> on our list — <strong>Eldeco 7 Peaks Residences</strong> in Omicron 1A, offering 3 &amp; 4 BR residences (launched 28 January 2026, RERA UPRERAPRJ106523/01/2026), and <strong>Eldeco Quintessence</strong> in Sigma 3, offering 3 &amp; 4 BHK apartments (price and RERA details are not published on the official page yet). Prices are on request — call or WhatsApp us on <strong>8799756026</strong> for the latest price, floor plans, payment plan and a site visit.</p>` +
      `<p>We list only real, officially announced Eldeco projects on this page. If a new Eldeco launch is announced in Greater Noida, it will appear here; meanwhile, the ongoing Greater Noida project and the new launches on the Yamuna Expressway below are the closest alternatives.</p>`,
    alternatives: () =>
      pick((p) => (p.status === "Ongoing" && inArea("Greater Noida")(p)) || (isNewLaunch(p) && inArea("Yamuna Expressway")(p))),
    altHeading: "Also Worth a Look — Ongoing in Greater Noida & New Launches on Yamuna Expressway",
  },
  {
    slug: "eldeco-new-launch-projects-in-noida",
    label: "Eldeco New Launch Projects in Noida",
    h1: "Eldeco New Launch Projects in Noida",
    title:
      "Eldeco New Launch Projects in Noida — Latest Status & Nearest Options | Authorized Channel Partner",
    desc: "Looking for an Eldeco new launch in Noida? There is no Eldeco new-launch project in Noida right now — see the ongoing Live By The Greens in Sector 150 and new launches in Greater Noida & Yamuna Expressway. Price on request.",
    lead: "An honest status update on Eldeco new launches in Noida — and the nearest real options.",
    matches: () => pick((p) => isNewLaunch(p) && inArea("Noida")(p)),
    matchHeading: "New Launch Eldeco Projects in Noida",
    emptyText:
      "There is no Eldeco new-launch project in Noida at the moment. The most recent Eldeco project in Noida is the ongoing Live By The Greens in Sector 150, and Eldeco's current new launches are in Greater Noida and on the Yamuna Expressway — all of them are listed below. Call or WhatsApp 8799756026 and we will inform you as soon as a new Eldeco launch is announced in Noida.",
    intro: () =>
      `<p>Many buyers ask us for an <strong>Eldeco new launch in Noida</strong>. To be straightforward: <strong>Eldeco does not have a new-launch project in Noida right now.</strong> Rather than fill this page with unrelated projects, we have listed the nearest real Eldeco options below — the ongoing project in Noida itself, and the current new launches in Greater Noida and on the Yamuna Expressway.</p>` +
      `<p>Prices for all of these are on request. Call or WhatsApp <strong>8799756026</strong> for prices, floor plans and site visits, or to be notified when Eldeco announces its next Noida launch.</p>`,
    alternatives: () =>
      pick((p) => (p.status === "Ongoing" && inArea("Noida")(p)) || isNewLaunch(p)),
    altHeading: "Nearest Alternatives — Ongoing in Noida & Current New Launches Nearby",
  },
  {
    slug: "eldeco-new-launch-projects-in-yamuna-expressway",
    label: "Eldeco New Launch Projects in Yamuna Expressway",
    h1: "Eldeco New Launch Projects in Yamuna Expressway",
    title:
      "Eldeco New Launch Projects in Yamuna Expressway — Sector 22D Flats near Jewar Airport | Authorized Channel Partner",
    desc: "3 Eldeco new launch projects on Yamuna Expressway — Echoes Of Eden, Whispers Of Wonder & Ballads Of Bliss, 3 BR homes in Sector 22D. RERA details, price on request, enquire on WhatsApp.",
    lead: "3 Eldeco Group new-launch projects in Sector 22D, Yamuna Expressway — with official RERA details and price on request.",
    matches: () => pick((p) => isNewLaunch(p) && inArea("Yamuna Expressway")(p)),
    matchHeading: "New Launch Eldeco Projects on Yamuna Expressway",
    intro: (m) =>
      `<p>Eldeco Group has <strong>${m.length} new launch projects on the Yamuna Expressway</strong>, all in Sector 22D — <strong>Echoes Of Eden</strong>, <strong>Whispers Of Wonder</strong> and <strong>Ballads Of Bliss</strong>, each offering 3 BR homes with VRV air conditioning. All three are RERA-registered; the RERA number of each project is given on its detail page and can be verified at up-rera.in.</p>` +
      `<p>Prices are on request. Call or WhatsApp <strong>8799756026</strong> for the latest price, floor plans, payment plan and a site visit to Sector 22D.</p>`,
    alternatives: () =>
      pick((p) => isLive(p) && !inArea("Yamuna Expressway")(p)),
    altHeading: "Also Worth a Look — Eldeco Ongoing & New Launch Projects in Noida and Greater Noida",
  },
  {
    slug: "3-bhk-flats-in-noida",
    label: "3 BHK Flats in Noida",
    h1: "3 BHK Flats in Noida  ",
    title:
      "3 BHK Flats in Noida   — Sector 150, 119 & 93A Options | Authorized Channel Partner",
    desc: "Eldeco 3 BHK flats in Noida — ongoing Live By The Greens in Sector 150 plus completed 3 BHK options in Sector 119 and Sector 93A Expressway. Price on request; enquire on WhatsApp.",
    lead: "Every Eldeco project in Noida that offers a 3 BHK configuration — ongoing first, then completed.",
    matches: () => pick((p) => inArea("Noida")(p) && hasBhk(3)(p)),
    matchHeading: "Eldeco Projects in Noida with 3 BHK Flats",
    intro: (m) => {
      const live = m.filter(isLive).length;
      return (
        `<p>There are <strong>${m.length} Eldeco projects in Noida with a 3 BHK option</strong> on our list. Of these, <strong>${live} is ongoing</strong> — Live By The Greens in Sector 150 (2 &amp; 3 BR) — and the remaining ${m.length - live} are completed projects in Sector 119 and Sector 93A Expressway, where 3 BHK units may be available in resale or ready-to-move inventory. Each card below shows the project status clearly.</p>` +
        `<p>Prices are on request and availability in completed projects changes often — call or WhatsApp <strong>8799756026</strong> to check current 3 BHK availability and price before planning a visit.</p>`
      );
    },
    alternatives: () =>
      pick((p) => isLive(p) && !inArea("Noida")(p) && hasBhk(3)(p)),
    altHeading: "Also Worth a Look — Ongoing & New Launch 3 BHK Options in Greater Noida and Yamuna Expressway",
  },
  {
    slug: "4-bhk-flats-in-noida",
    label: "4 BHK Flats in Noida",
    h1: "4 BHK Flats in Noida  ",
    title:
      "4 BHK Flats in Noida   — Sector 119 & 93A Options | Authorized Channel Partner",
    desc: "Eldeco 4 BHK flats in Noida — Aamantran in Sector 119 and Sylvan View duplex penthouses in Sector 93A, both completed, plus ongoing 4 BR options in Greater Noida. Price on request; enquire on WhatsApp.",
    lead: "Every Eldeco project in Noida that offers a 4 BHK configuration, with the nearest ongoing alternatives.",
    matches: () => pick((p) => inArea("Noida")(p) && hasBhk(4)(p)),
    matchHeading: "Eldeco Projects in Noida with 4 BHK Flats",
    intro: (m) =>
      `<p>There are <strong>${m.length} Eldeco projects in Noida with a 4 BHK option</strong> on our list — Aamantran in Sector 119 (2–4 BR) and Sylvan View in Sector 93A Expressway (3–4 BR duplex penthouses). <strong>Both are completed projects</strong>, so a 4 BHK here would be a ready-to-move or resale unit, subject to availability. There is currently no ongoing or new-launch Eldeco project in Noida offering 4 BHK.</p>` +
      `<p>If you want a fresh 4 BHK booking, the ongoing and new-launch 4 BR options in Greater Noida below are the nearest alternatives. Prices are on request — call or WhatsApp <strong>8799756026</strong> to check 4 BHK availability.</p>`,
    alternatives: () =>
      pick((p) => isLive(p) && !inArea("Noida")(p) && hasBhk(4)(p)),
    altHeading: "Nearest Alternatives — Ongoing & New Launch 4 BHK Options in Greater Noida",
  },
  {
    slug: "residential-projects-in-noida",
    label: "Residential Projects in Noida",
    h1: "Residential Projects in Noida  ",
    title:
      "Residential Projects in Noida   Group — All 11 Projects | Authorized Channel Partner",
    desc: "All 11 Eldeco residential projects in Noida — ongoing Live By The Greens in Sector 150 and completed homes in Sector 119, Sector 93A Expressway & Sector 48. RERA details, price on request, enquire on WhatsApp.",
    lead: "All 11 Eldeco Group residential projects in Noida — ongoing first, then completed.",
    matches: () => pick((p) => inArea("Noida")(p) && isResidential(p)),
    matchHeading: "All Eldeco Residential Projects in Noida",
    intro: (m) => {
      const live = m.filter(isLive).length;
      return (
        `<p>Eldeco Group has <strong>${m.length} residential projects in Noida</strong> on our list. <strong>${live} is ongoing</strong> — Live By The Greens in Sector 150, with 2 &amp; 3 BR apartments — and the other ${m.length - live} are completed residential projects across Sector 119, Sector 93A Expressway and Sector 48, covering studio apartments to duplex penthouses.</p>` +
        `<p>Every project below links to its detail page with configuration, amenities and location advantages. Prices are on request — call or WhatsApp <strong>8799756026</strong> for price, availability and site visits.</p>`
      );
    },
    alternatives: null,
    altHeading: null,
  },
  {
    slug: "2-bhk-flats-in-noida",
    label: "2 BHK Flats in Noida",
    h1: "2 BHK Flats in Noida  ",
    title:
      "2 BHK Flats in Noida   — Sector 150, 119 & 93A Options | Authorized Channel Partner",
    desc: "Eldeco 2 BHK flats in Noida — ongoing Live By The Greens in Sector 150 plus completed 2 BHK options in Sector 119 and Sector 93A Expressway. Price on request; enquire on WhatsApp.",
    lead: "Every Eldeco project in Noida that offers a 2 BHK configuration — ongoing first, then completed.",
    matches: () => pick((p) => inArea("Noida")(p) && hasBhk(2)(p)),
    matchHeading: "Eldeco Projects in Noida with 2 BHK Flats",
    intro: (m) => {
      const live = m.filter(isLive).length;
      return (
        `<p>There are <strong>${m.length} Eldeco projects in Noida with a 2 BHK option</strong> on our list. Of these, <strong>${live} is ongoing</strong> — Live By The Greens in Sector 150 (2 &amp; 3 BR) — and the remaining ${m.length - live} are completed projects in Sector 119 and Sector 93A Expressway, where 2 BHK units may be available in resale or ready-to-move inventory. Each card below shows the project status clearly.</p>` +
        `<p>Prices are on request and availability in completed projects changes often — call or WhatsApp <strong>8799756026</strong> to check current 2 BHK availability and price before planning a visit.</p>`
      );
    },
    alternatives: () =>
      pick((p) => isLive(p) && !inArea("Noida")(p) && hasBhk(2)(p)),
    altHeading: "Also Worth a Look — Ongoing & New Launch 2 BHK Options Nearby",
  },
  {
    slug: "3-bhk-flats-in-greater-noida",
    label: "3 BHK Flats in Greater Noida",
    h1: "3 BHK Flats in Greater Noida  ",
    title:
      "3 BHK Flats in Greater Noida   — New Launch, Ongoing & Completed | Authorized Channel Partner",
    desc: "Eldeco 3 BHK flats in Greater Noida — new launches 7 Peaks Residences (Omicron 1A) and Quintessence (Sigma 3), ongoing La Vida Bella, plus completed options. Price on request; enquire on WhatsApp.",
    lead: "Every Eldeco project in Greater Noida that offers a 3 BHK configuration — new launch first, then ongoing and completed.",
    matches: () => pick((p) => inArea("Greater Noida")(p) && hasBhk(3)(p)),
    matchHeading: "Eldeco Projects in Greater Noida with 3 BHK Flats",
    intro: (m) => {
      const nl = m.filter(isNewLaunch).length;
      const live = m.filter(isLive).length;
      return (
        `<p>There are <strong>${m.length} Eldeco projects in Greater Noida with a 3 BHK option</strong> on our list. <strong>${nl} are new launches</strong> — 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3 — <strong>${live - nl} is ongoing</strong> (La Vida Bella, Sector 12), and the remaining ${m.length - live} are completed projects in Omicron 1 and Sector Pi, where 3 BHK units may be available in resale or ready-to-move inventory.</p>` +
        `<p>Prices are on request — call or WhatsApp <strong>8799756026</strong> for the latest 3 BHK price, floor plans, payment plan and a site visit.</p>`
      );
    },
    alternatives: () =>
      pick((p) => isLive(p) && !inArea("Greater Noida")(p) && hasBhk(3)(p)),
    altHeading: "Also Worth a Look — Ongoing & New Launch 3 BHK Options in Noida and Yamuna Expressway",
  },
  {
    slug: "4-bhk-flats-in-greater-noida",
    label: "4 BHK Flats in Greater Noida",
    h1: "4 BHK Flats in Greater Noida  ",
    title:
      "4 BHK Flats in Greater Noida   — 7 Peaks, Quintessence & La Vida Bella | Authorized Channel Partner",
    desc: "Eldeco 4 BHK flats in Greater Noida — new launches 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3, plus ongoing La Vida Bella in Sector 12. Price on request; enquire on WhatsApp.",
    lead: "Every Eldeco project in Greater Noida that offers a 4 BHK configuration — new launch first, then ongoing.",
    matches: () => pick((p) => inArea("Greater Noida")(p) && hasBhk(4)(p)),
    matchHeading: "Eldeco Projects in Greater Noida with 4 BHK Flats",
    intro: (m) => {
      const nl = m.filter(isNewLaunch).length;
      return (
        `<p>There are <strong>${m.length} Eldeco projects in Greater Noida with a 4 BHK option</strong> on our list, and all of them are live projects — <strong>${nl} new launches</strong> (7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3) and the ongoing La Vida Bella in Sector 12. There is no completed Eldeco project in Greater Noida with a 4 BHK configuration on our list.</p>` +
        `<p>Prices are on request — call or WhatsApp <strong>8799756026</strong> for the latest 4 BHK price, floor plans, payment plan and a site visit.</p>`
      );
    },
    alternatives: () =>
      pick((p) => isLive(p) && !inArea("Greater Noida")(p) && hasBhk(4)(p)),
    altHeading: "Also Worth a Look — Ongoing & New Launch 4 BHK Options Nearby",
  },
  {
    slug: "residential-projects-in-greater-noida",
    label: "Residential Projects in Greater Noida",
    h1: "Residential Projects in Greater Noida",
    title:
      "Residential Projects in Greater Noida — Eldeco New Launch, Ongoing & Completed Homes | Authorized Channel Partner",
    desc: "All 9 Eldeco residential projects in Greater Noida — new launches 7 Peaks Residences (Omicron 1A) and Quintessence (Sigma 3), ongoing La Vida Bella in Sector 12, plus completed homes in Sector Pi, Omicron 1 & Omega 1. Price on request; enquire on WhatsApp.",
    lead: "All 9 Eldeco Group residential projects in Greater Noida — new launch and ongoing first, then completed.",
    matches: () => pick((p) => inArea("Greater Noida")(p) && isResidential(p)),
    matchHeading: "All Eldeco Residential Projects in Greater Noida",
    intro: (m) => {
      const nl = m.filter(isNewLaunch).length;
      const live = m.filter(isLive).length;
      return (
        `<p>Eldeco Group has <strong>${m.length} residential projects in Greater Noida</strong> on our list. <strong>${nl} are new launches</strong> — 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3 — <strong>${live - nl} is ongoing</strong> (La Vida Bella, Sector 12), and the other ${m.length - live} are completed residential projects across Sector Pi, Sector Omicron 1 and Sector Omega 1.</p>` +
        `<p>Every project below links to its detail page with configuration, amenities and location advantages. Prices are on request — call or WhatsApp <strong>8799756026</strong> for price, availability and site visits.</p>`
      );
    },
    alternatives: null,
    altHeading: null,
  },
  {
    slug: "residential-projects-in-yamuna-expressway",
    label: "Residential Projects in Yamuna Expressway",
    h1: "Residential Projects in Yamuna Expressway",
    title:
      "Residential Projects in Yamuna Expressway — Eldeco New Launch Homes in Sector 22D | Authorized Channel Partner",
    desc: "Eldeco residential projects on Yamuna Expressway — 3 new launch 3 BHK homes in Sector 22D: Echoes Of Eden, Whispers Of Wonder & Ballads Of Bliss, near Jewar Airport. RERA details, price on request; enquire on WhatsApp.",
    lead: "All 3 Eldeco Group residential projects on the Yamuna Expressway — new launch 3 BHK homes in Sector 22D.",
    matches: () => pick((p) => inArea("Yamuna Expressway")(p) && isResidential(p)),
    matchHeading: "All Eldeco Residential Projects on Yamuna Expressway",
    intro: (m) =>
      `<p>Eldeco Group has <strong>${m.length} residential projects on the Yamuna Expressway</strong> on our list, all new launches in Sector 22D — <strong>Echoes Of Eden</strong>, <strong>Whispers Of Wonder</strong> and <strong>Ballads Of Bliss</strong>, each offering 3 BHK homes. All three are RERA-registered; the RERA number of each project is given on its detail page and can be verified at up-rera.in.</p>` +
      `<p>Every project below links to its detail page with configuration, amenities and location advantages. Prices are on request — call or WhatsApp <strong>8799756026</strong> for price, floor plans and a site visit to Sector 22D.</p>`,
    alternatives: null,
    altHeading: null,
  },
  {
    slug: "upcoming-eldeco-projects-2027",
    label: "Upcoming Eldeco Projects 2027",
    h1: "Upcoming Eldeco Projects to Watch in 2027",
    title:
      "Upcoming Eldeco Projects 2027 — New Launches in Greater Noida & Yamuna Expressway | Authorized Channel Partner",
    desc: "Upcoming Eldeco projects to watch in 2027 — current new launches 7 Peaks Residences, Quintessence, Echoes Of Eden, Whispers Of Wonder and Ballads Of Bliss. Price on request; enquire on WhatsApp.",
    lead: "Eldeco's current new-launch projects in Greater Noida and on the Yamuna Expressway — the upcoming options to watch in 2027.",
    matches: () => pick(isNewLaunch),
    matchHeading: "Eldeco New Launch Projects to Watch in 2027",
    intro: (m) =>
      `<p>If you are planning a home purchase in <strong>2027</strong>, these are the <strong>${m.length} Eldeco new-launch projects</strong> currently on our list — <strong>7 Peaks Residences</strong> (Omicron 1A, Greater Noida), <strong>Eldeco Quintessence</strong> (Sigma 3, Greater Noida), and <strong>Echoes Of Eden</strong>, <strong>Whispers Of Wonder</strong> and <strong>Ballads Of Bliss</strong> in Sector 22D on the Yamuna Expressway.</p>` +
      `<p>To be straightforward: Eldeco has not officially announced a separate list of 2027 launches, and we do not publish rumoured launch dates. The projects below are the real, officially listed new launches you can enquire about today; if Eldeco announces a new project for 2027, it will be added here. Prices are on request and RERA details are given on each project page where officially published — call or WhatsApp <strong>8799756026</strong> for price, floor plans and site visits, or to be notified of the next Eldeco launch.</p>`,
    alternatives: () => pick((p) => p.status === "Ongoing"),
    altHeading: "Also Worth a Look — Ongoing Eldeco Projects",
  },
  {
    slug: "commercial-projects",
    label: "Commercial Projects",
    h1: "Eldeco Commercial Projects",
    title:
      "Eldeco Commercial Projects in Noida, Greater Noida & Yamuna Expressway | Authorized Channel Partner",
    desc: "Eldeco commercial projects — we currently have no commercial project listed in Noida, Greater Noida or Yamuna Expressway. Call or WhatsApp 8799756026 for commercial requirements, or explore Eldeco residential options.",
    lead: "An honest update on Eldeco commercial projects in Noida, Greater Noida and Yamuna Expressway.",
    matches: () => pick(isCommercial),
    matchHeading: "Eldeco Commercial Projects",
    emptyText:
      "We currently have no Eldeco commercial project listed in Noida, Greater Noida or on the Yamuna Expressway. All 23 Eldeco projects on this website are residential. If you have a commercial requirement — shop, office or showroom space — call or WhatsApp 8799756026 and we will check what is available and get back to you. The residential options below are listed only as alternatives in case they are useful.",
    intro: () =>
      `<p>Buyers regularly ask us about <strong>Eldeco commercial projects</strong> — shops, offices and showroom space in Noida, Greater Noida and on the Yamuna Expressway. To be straightforward: <strong>we do not have any Eldeco commercial project on our list at the moment.</strong> Every Eldeco project featured on this website is residential, and we would rather tell you that plainly than fill this page with unrelated listings.</p>` +
      `<p>If you share your commercial requirement with us on call or WhatsApp at <strong>8799756026</strong> — location, size and budget — we will check current availability and inform you. Meanwhile, Eldeco's ongoing and new-launch residential projects are listed below.</p>`,
    alternatives: () => pick(isLive),
    altHeading: "Residential Alternatives — Eldeco Ongoing & New Launch Projects",
  },
];

export const landingBySlug = Object.fromEntries(LANDING_PAGES.map((p) => [p.slug, p]));
