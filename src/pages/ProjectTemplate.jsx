import React, { useEffect, useRef, useState } from "react";
import { PROJECTS } from "../data/projects.js";
import { PHONE, WA } from "../config.js";
import { enquiryWhatsAppUrl, sendEnquiryEmail, showToast, trackConversion } from "../lib/site.js";
import { LG_CSS, LG_ICONS as I, LG_FAQS } from "./LiveGreensPage.jsx";

// Reusable project-page template generalized from the approved Eldeco Live
// By The Greens design (18 Dec 2026). Every fact comes from projects.js:
// no invented price / RERA / amenities / distances. Completed projects have
// no amenities, landmarks or gallery in the data, so those sections render
// honest completed/resale content instead. LeadPopup is off on project
// pages (two forms on the page); new header/footer apply to project pages.

const bySlug = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const LG_IMG = "/assets/images/live-greens";
const isLG = (p) => p.slug === "eldeco-live-by-the-greens";
const isCompleted = (p) => p.status === "Completed";

const EXTRA_CSS = `
.lg-amen-list{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px;justify-content:center}
.lg-amen-list span{border:1.5px solid var(--line);background:#fff;border-radius:999px;padding:9px 18px;font-weight:600;font-size:.95rem}
.lg-amen-done{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:30px;align-items:center}
.lg-amen-done img{width:100%;height:380px;object-fit:cover;border-radius:14px}
.lg-amen-done p{font-size:1.06rem;line-height:1.65}
.lg-amen-done ul{line-height:1.9;font-size:1.02rem;padding-left:20px}
.lg-loc-text p{line-height:1.65;font-size:1.03rem;color:#33463c}
@media(max-width:1024px){.lg-amen-done{grid-template-columns:minmax(0,1fr)}}
`;

export function configOptions(p) {
  if (isLG(p)) return ["2 BHK", "3 BHK"];
  const c = p.config || "";
  const range = c.match(/(\d)\s*[–-]\s*(\d)\s*(BR|BHK)/i);
  if (range) {
    const out = [];
    for (let n = Number(range[1]); n <= Number(range[2]); n++) out.push(`${n} ${range[3].toUpperCase()}`);
    return out;
  }
  const list = c.match(/([\d&\s,+]+?)\s*(BR|BHK)/i);
  if (list) {
    const nums = list[1].match(/\d/g) || [];
    if (nums.length) return [...new Set(nums)].map((n) => `${n} ${list[2].toUpperCase()}`);
  }
  if (/studio/i.test(c)) return ["Studio Apartment"];
  return [c];
}

function stripHtml(html) {
  if (!html || typeof html !== "string") return [];
  return html
    .replace(/<h2[^>]*>.*?<\/h2>/gis, "")
    .split(/<\/p>/i)
    .map((s) => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim())
    .filter((s) => s.length > 40);
}

export function projectFaqs(p) {
  if (isLG(p)) return LG_FAQS;
  const faqs = [...(p.faqs || [])];
  const has = (re) => faqs.some((f) => re.test(f.q));
  if (!has(/rera/i)) {
    faqs.push({
      q: `How can I check the RERA registration details of ${p.name}?`,
      a: p.rera
        ? `${p.name} is registered with UP RERA as ${p.rera}. Please verify the registration and possession details independently at up-rera.in before booking.`
        : `No RERA registration number is published for ${p.name} in the details available with us${isCompleted(p) ? " — it is a completed project" : " yet"}. Please verify the latest registration status at up-rera.in before booking, or call or WhatsApp +91 8799756026 for the current update.`,
    });
  }
  if (!has(/floor plan|brochure/i)) {
    faqs.push({
      q: `How can I get the floor plans and brochure of ${p.name}?`,
      a: `Use the Get Floor Plans on WhatsApp or Request Brochure buttons on this page, or call +91 8799756026 — available layouts and project documents for ${p.name} (${p.config}) are shared on enquiry.`,
    });
  }
  if (!has(/site visit|arrange a visit|book a/i)) {
    faqs.push({
      q: `How can I book a site visit to ${p.name}?`,
      a: isCompleted(p)
        ? `Fill the Book Your Site Visit form on this page or call/WhatsApp +91 8799756026. ${p.name} is a completed project, so visits are arranged against resale or rental units currently available — availability is subject to confirmation.`
        : `Fill the Book Your Site Visit form on this page with your preferred date, or call/WhatsApp +91 8799756026, and our team will arrange and accompany your visit to ${p.location}. Visit appointments and unit availability are subject to confirmation.`,
    });
  }
  return faqs;
}

function LeadForm({ p, kind }) {
  const ref = useRef(null);
  const [sending, setSending] = useState(false);
  const visit = kind === "visit";
  const options = configOptions(p);
  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(ref.current);
    const config = (fd.get("interest") || "").toString();
    const date = (fd.get("visitDate") || "").toString();
    const d = {
      name: (fd.get("name") || "").toString(),
      phone: (fd.get("phone") || "").toString(),
      email: (fd.get("email") || "").toString(),
      interest: `${p.name} — ${config || "General"}`,
      message: [
        visit ? "Site visit request." : "Project details request.",
        config ? `Preferred Configuration: ${config}.` : "",
        date ? `Preferred Visit Date: ${date}.` : "",
        fd.get("consent") ? "Consent: Yes — call/SMS/email/WhatsApp." : "",
      ].filter(Boolean).join(" "),
    };
    setSending(true);
    const ok = await sendEnquiryEmail(p.name, d);
    if (ok) {
      trackConversion("generate_lead", { project: p.name });
      showToast("Thank you! Your enquiry has been sent — our team will contact you shortly.");
      ref.current.reset();
    } else {
      trackConversion("generate_lead", { project: p.name });
      showToast("Couldn't send online — opening WhatsApp…");
      window.open(enquiryWhatsAppUrl(p.name, d), "_blank");
    }
    setSending(false);
  }
  return (
    <form ref={ref} className="lg-form" data-project={p.name} onSubmit={onSubmit}>
      <label>Full Name<input type="text" name="name" required placeholder="Enter your full name" autoComplete="name" /></label>
      <label>Mobile Number<input type="tel" name="phone" required pattern="[0-9]{10}" title="Please enter a 10-digit mobile number" inputMode="numeric" maxLength="10" placeholder="Enter your mobile number" autoComplete="tel" /></label>
      {visit ? <label>Email (Optional)<input type="email" name="email" placeholder="Enter your email address" autoComplete="email" /></label> : null}
      <label>Preferred Configuration
        <select name="interest" defaultValue="">
          <option value="">{isLG(p) ? (visit ? "Select 2 BHK / 3 BHK" : "Select 2 or 3 BHK") : "Select configuration"}</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      {!visit ? <label>Email (Optional)<input type="email" name="email" placeholder="Enter your email address" autoComplete="email" /></label> : null}
      {visit ? <label>Preferred Visit Date (Optional)<input type="date" name="visitDate" /></label> : null}
      <label className="consent"><input type="checkbox" name="consent" required /><span>I agree to be contacted about this property enquiry.</span></label>
      <button type="submit" className="btn btn-solid" disabled={sending}>{sending ? "Sending…" : visit ? "Request a Site Visit" : "Request Details"}</button>
      {!visit ? <a className="btn wa-btn" href={wa(`Hi, I am interested in ${p.name}, ${p.location}. Please share price, floor plans and site visit details.`)} target="_blank" rel="noopener">Chat on WhatsApp</a> : null}
      <p className="fine">{visit ? (isCompleted(p) ? "Visits are arranged against currently available resale/rental units, subject to confirmation." : "Visit appointments and unit availability are subject to confirmation.") : "Enquiries handled by an authorized channel partner."}</p>
    </form>
  );
}

const SUBNAV = [["Overview", "#overview"], ["Highlights", "#highlights"], ["Amenities", "#amenities"], ["Floor Plans", "#floorplans"], ["Price", "#price"], ["Location", "#location"], ["Gallery", "#gallery"], ["FAQs", "#faq"]];

function landmarkIcon(name) {
  const n = name.toLowerCase();
  if (/school|university|vidyalaya|knowledge/.test(n)) return I.cap;
  if (/metro|station/.test(n)) return I.train;
  if (/airport/.test(n)) return I.plane;
  if (/expressway|road|circuit|link/.test(n)) return I.road;
  return I.pin;
}

function highlights(p) {
  if (isLG(p)) return [
    [I.building, "2 & 3 BHK Apartments", "Home configurations for different family needs."],
    [I.pin, "Sports City Location", "Located in Sector 150, Noida."],
    [I.tree, "Landscaped Greens", "Outdoor spaces for relaxation and recreation."],
    [I.bat, "Cricket-Oriented Lifestyle", "A cricket pitch and nearby cricket academy."],
    [I.club, "Clubhouse & Recreation", "Spaces for fitness and leisure."],
    [I.layers, "Phase-wise Development", "Check registration, progress and possession for your selected phase."],
  ];
  const done = isCompleted(p);
  const items = [
    [I.building, p.config, `Home configurations offered at ${p.name}.`],
    [I.pin, p.location, `Located in ${p.area}.`],
    [I.helmet, done ? "Completed Project" : `${p.status} Project`, done
      ? "Delivered homes — resale and rental options come up from time to time."
      : p.launch ? `Launched on ${p.launch} as per the official Eldeco page.` : "Current status as listed on the official Eldeco page — confirm availability on enquiry."],
  ];
  if (p.amenities?.length) {
    for (const a of p.amenities.slice(0, 3)) items.push([I.club, a, "Listed among the project amenities on the official Eldeco page."]);
  } else {
    items.push(
      [I.club, "Established Neighbourhood", "A delivered society in a settled residential sector — confirm society amenities on your visit."],
      [I.coins, "Resale & Rental Options", "Homes change hands through resale; availability changes frequently."],
      [I.doc, "Verify Before You Buy", "Check title, society dues and registration details independently before booking."],
    );
  }
  return items.slice(0, 6);
}

export default function ProjectTemplate({ p }) {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("#overview");
  const options = configOptions(p);
  const planTabs = [...(p.images?.extra ? ["Master Plan"] : []), ...options.map((o) => `${o} Floor Plan`)];
  const [plan, setPlan] = useState(planTabs[0]);
  const gallery = p.images?.gallery?.length ? p.images.gallery : [p.images.hero];
  const galTabs = isLG(p)
    ? ["All Photos", "Exterior", "Clubhouse", "Amenities"]
    : ["All Photos", "Hero View", ...(gallery.length > 1 ? ["More Views"] : [])];
  const [galTab, setGalTab] = useState("All Photos");
  const [galAll, setGalAll] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const done = isCompleted(p);
  const faqs = projectFaqs(p);
  const related = (isLG(p)
    ? ["eldeco-aamantran", "eldeco-edge", "eldeco-inspire", "eldeco-olympia"]
    : (p.related || []).slice(0, 4)
  ).map((s) => bySlug[s]).filter(Boolean);
  const overviewExtra = stripHtml(p.completedHtml?.overviewExtra);
  const localityText = stripHtml(p.completedHtml?.locality?.html);

  useEffect(() => {
    const onScroll = () => {
      let cur = "#overview";
      for (const [, href] of SUBNAV) {
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top <= 180) cur = href;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const LG_GALLERY = [
    { src: `${LG_IMG}/gal-main.webp`, cat: "Exterior", alt: "Cricket pitch and towers — illustrative preview", big: true },
    { src: `${LG_IMG}/gal-clubhouse.webp`, cat: "Clubhouse", alt: "Clubhouse — illustrative preview" },
    { src: `${LG_IMG}/gal-pool.webp`, cat: "Amenities", alt: "Swimming pool — illustrative preview" },
    { src: `${LG_IMG}/gal-lobby.webp`, cat: "Clubhouse", alt: "Clubhouse lounge — illustrative preview" },
    { src: `${LG_IMG}/gal-seating.webp`, cat: "Amenities", alt: "Grass sloped seating — illustrative preview" },
  ];
  const galItems = isLG(p)
    ? LG_GALLERY.filter((g) => galTab === "All Photos" || g.cat === galTab)
    : (galTab === "Hero View" ? gallery.slice(0, 1) : galTab === "More Views" ? gallery.slice(1) : gallery.slice(0, 5))
        .map((src, i) => ({ src, alt: `${p.name} official project image ${i + 1}`, big: galTab === "All Photos" && i === 0 && gallery.length > 2 }));
  const amenityPhotos = isLG(p)
    ? [
        [`${LG_IMG}/amen-cricket.webp`, "Cricket Pitch", true],
        [`${LG_IMG}/amen-clubhouse.webp`, "Clubhouse"],
        [`${LG_IMG}/amen-pool.webp`, "Swimming Pool"],
        [`${LG_IMG}/amen-gym.webp`, "Gym"],
        [`${LG_IMG}/amen-tennis.webp`, "Lawn Tennis Court"],
      ]
    : gallery.slice(0, 5).map((src, i) => [src, null, i === 0 && gallery.length > 2]);

  return (
    <div className="lg">
      <style>{LG_CSS + EXTRA_CSS}</style>
      <header className="lg-head">
        <div className="wrap">
          <a className="lg-logo" href="/"><b>ELDECO PROPERTY GUIDE</b><span>Authorized Channel Partner</span></a>
          <button className="lg-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
          <nav className={`lg-nav${menu ? " open" : ""}`}>
            <a href="/">Home</a><a href="/projects.html">Projects</a>
            <a href="/areas/noida.html">Noida</a><a href="/areas/greater-noida.html">Greater Noida</a>
            <a href="/areas/yamuna-expressway.html">Yamuna Expressway</a><a href="/blogs.html">Blogs</a>
            <a href="/contact.html">Contact</a>
            <a className="btn btn-solid" href="#enquire">Enquire Now</a>
          </nav>
        </div>
      </header>

      <section className="lg-hero" style={{ padding: 0 }}>
        <div className="lg-hero-grid">
          <div className="lg-hero-copy">
            <div className="lg-loc">{I.pin} {p.location}</div>
            <h1>{p.name}</h1>
            <div className="gold-rule"></div>
            {isLG(p)
              ? <p>Discover <strong>2 &amp; 3 BHK flats in Sector 150, Noida</strong>, with landscaped greens, sports facilities and clubhouse amenities.</p>
              : <p>Discover <strong>{p.config}</strong> at {p.location} — a {done ? "completed" : p.status.toLowerCase()} Eldeco Group residential project. Price on request; enquire for current availability.</p>}
            <div className="lg-price"><a href="#price">Price on Request</a></div>
            <div className="lg-hero-btns">
              <a className="btn btn-solid" href="#enquire">Get Price Details</a>
              <a className="btn" href="#floorplans">View Floor Plans</a>
            </div>
            <a className="lg-call" href={`tel:+91${PHONE}`}>📞 +91 87997 56026</a>
          </div>
          <div className="lg-hero-photo">
            <img src={isLG(p) ? `${LG_IMG}/hero.webp` : p.images.hero} alt={`${p.name}, ${p.location}${isLG(p) ? " — artistic impression" : " — official project image"}`} />
            <span className="lg-illus">{isLG(p) ? "Artistic impression" : "Official project image"}</span>
          </div>
        </div>
        <div className="lg-strip"><div className="wrap">
          <div className="lg-strip-item">{I.building}<div><b>{isLG(p) ? "2 & 3 BHK" : options.join(" & ")}</b> <span>| Configuration</span></div></div>
          <div className="lg-strip-item">{I.pin}<div><b>{p.location}</b> <span>| Location</span></div></div>
          <div className="lg-strip-item">{I.helmet}<div><b>{p.status}</b> <span>| Project Status</span></div></div>
          <div className="lg-strip-item">{I.coins}<div><b>On Request</b> <span>| Price</span></div></div>
        </div></div>
      </section>

      <nav className="lg-subnav" aria-label="Project sections"><div className="wrap">
        {SUBNAV.map(([label, href]) => <a key={href} href={href} className={active === href ? "active" : ""}>{label}</a>)}
      </div></nav>

      <section id="overview"><div className="wrap lg-ov">
        <div>
          <h2>{p.name} – Project Overview</h2>
          <div className="gold-rule"></div>
          {isLG(p) ? (
            <>
              <p>Eldeco Live By The Greens in <strong>Sector 150, Noida</strong>, is a residential development by <strong>Eldeco Group</strong> in the Sports City area. The project offers <strong>2 and 3 BHK apartments</strong> alongside landscaped outdoor spaces, sports facilities and a clubhouse, making it worth exploring for buyers seeking a nature-oriented lifestyle.</p>
              <p>If you are comparing <strong>2 BHK flats in Sector 150 Noida</strong> or spacious <strong>3 BHK apartments in Noida</strong>, review the available layouts, phase-wise possession schedule and current pricing before shortlisting your home.</p>
            </>
          ) : (
            <>
              <p>{p.overview}</p>
              {overviewExtra.map((t, i) => <p key={i}>{t}</p>)}
              {!overviewExtra.length ? <p>Review the available {options.join(" / ")} layouts, current pricing and {done ? "resale availability" : "possession schedule"} before shortlisting your home at {p.name}.</p> : null}
            </>
          )}
          <div className="lg-glance">
            <h3>Project at a Glance</h3>
            <table><tbody>
              <tr><th>Developer</th><td>Eldeco Group</td></tr>
              <tr><th>Location</th><td>{p.location}</td></tr>
              <tr><th>Configuration</th><td>{isLG(p) ? "2 & 3 BHK Apartments" : p.config}</td></tr>
              <tr><th>Project Status</th><td>{isLG(p) ? "Ongoing — confirm phase-wise" : done ? "Completed — resale / rental availability on enquiry" : p.status}</td></tr>
              {p.launch ? <tr><th>Launch</th><td>{p.launch} (as per official Eldeco page)</td></tr> : null}
              <tr><th>Price</th><td>On Request</td></tr>
            </tbody></table>
          </div>
          <div className="lg-rera">{I.doc}<div>
            <b>RERA details</b>
            {p.rera
              ? <p>UP RERA Reg. No.: {p.rera}. Verify {isLG(p) ? "phase-wise " : ""}registration and possession details on <a href="https://www.up-rera.in/" target="_blank" rel="noopener">UP RERA</a>. Details sourced from the <a href={p.official} target="_blank" rel="noopener">official Eldeco Group project page</a>.</p>
              : <p>RERA registration number {done ? "is not published in the details available with us for this completed project" : "is not published yet — coming soon"}. Verify the latest status on <a href="https://www.up-rera.in/" target="_blank" rel="noopener">UP RERA</a> before booking. Project listed on the <a href={p.official} target="_blank" rel="noopener">official Eldeco Group website</a>.</p>}
          </div></div>
        </div>
        <aside className="lg-formcard" id="enquire">
          <h3>Get Project Details</h3>
          <p className="sub">Request pricing, floor plans and site visit assistance.</p>
          <LeadForm p={p} kind="details" />
        </aside>
      </div></section>

      <section id="highlights" className="lg-cream"><div className="wrap">
        <div className="sec-head">
          <h2>{p.name} – Project Highlights</h2><div className="gold-rule"></div>
          <p>Discover the key features of this <strong>residential project in {p.location}</strong>{isLG(p) ? ", designed around green spaces, active living and thoughtfully planned homes" : ""}.</p>
        </div>
        <div className="lg-hl">
          <div className="lg-photo">
            <img src={isLG(p) ? `${LG_IMG}/highlights.webp` : gallery[0]} alt={`${p.name} — ${isLG(p) ? "artistic impression" : "official project image"}`} loading="lazy" />
            <span className="lg-illus">{isLG(p) ? "Artistic impression" : "Official project image"}</span>
          </div>
          <div className="lg-hl-grid">
            {highlights(p).map(([icon, t, d]) => <div className="lg-hl-item" key={t}>{icon}<h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
        <p className="note">{done ? "Availability in completed projects is subject to confirmation. Verify current details before booking." : "Features and availability vary by phase/unit. Verify current details before booking."}</p>
      </div></section>

      <section id="amenities"><div className="wrap">
        <div className="sec-head">
          <h2>{p.name} – Amenities &amp; Lifestyle</h2><div className="gold-rule"></div>
          <p>{done
            ? <>A completed Eldeco Group project in <strong>{p.location}</strong> — society amenities are best confirmed during your visit.</>
            : <>These <strong>{p.config}</strong> in {p.location} bring together recreation, fitness and social spaces as listed by the developer.</>}</p>
        </div>
        {done ? (
          <div className="lg-amen-done">
            <div className="lg-photo"><img src={p.images.hero} alt={`${p.name} — official project image`} loading="lazy" /><span className="lg-illus">Official project image</span></div>
            <div>
              <p>{p.name} is a completed project, so a developer amenity list is not published in the details available with us. We will not invent one — here is what to confirm on your visit:</p>
              <ul>
                <li>Clubhouse, pool, gym and sports facilities currently operational in the society</li>
                <li>Maintenance charges and society dues for the unit you shortlist</li>
                <li>Parking, power backup and security arrangements</li>
                <li>Resale / rental availability in your preferred configuration ({options.join(" / ")})</li>
              </ul>
              <a className="btn btn-solid" href="#site-visit">Book a Visit to Confirm</a>
            </div>
          </div>
        ) : (
          <>
            <div className="lg-amen">
              {amenityPhotos.map(([src, caption, big]) => (
                <figure key={src} className={big ? "big" : ""}>
                  <img src={src} alt={`${p.name}${caption ? ` ${caption}` : ""} — ${isLG(p) ? "illustrative image" : "official project image"}`} loading="lazy" />
                  {caption ? <figcaption>{caption}</figcaption> : null}
                  <span className="lg-illus">{isLG(p) ? "Illustrative image" : "Official project image"}</span>
                </figure>
              ))}
            </div>
            {isLG(p) ? (
              <div className="lg-amen-strip">
                <div>{I.ball} Half Basketball Court</div>
                <div>{I.run} Jogging Track</div>
                <div>{I.steps} Grass Sloped Seating</div>
              </div>
            ) : (
              <div className="lg-amen-list">{(p.amenities || []).map((a) => <span key={a}>{a}</span>)}</div>
            )}
          </>
        )}
        <p className="note">{done ? "Society amenities and charges to be confirmed during your visit." : "Amenities as listed by the developer; availability and completion may vary by phase."}</p>
      </div></section>

      <section id="floorplans" className="lg-cream"><div className="wrap">
        <div className="sec-head">
          <h2>{p.name} – Floor Plans &amp; Master Plan</h2><div className="gold-rule"></div>
          <p>Explore <strong>{options.join(" and ")} floor plans</strong> in {p.location} to compare room layouts, usable space and the overall project master plan.</p>
        </div>
        <div className="lg-tabs" role="tablist">
          {planTabs.map((t) => (
            <button key={t} role="tab" aria-selected={plan === t} className={plan === t ? "active" : ""} onClick={() => setPlan(t)}>{t}</button>
          ))}
        </div>
        <div className="lg-fp">
          {plan === "Master Plan" && p.images?.extra ? (
            <div className="lg-fp-img"><img src={p.images.extra} alt={`${p.name} master plan as published on the official Eldeco Group page`} loading="lazy" /></div>
          ) : (
            <div className="lg-fp-req">
              {I.book}
              <h3>{plan}</h3>
              <p>The latest {plan.replace(" Floor Plan", "")} layout with areas is shared on WhatsApp on enquiry{done ? ", subject to the units currently available" : ""}.</p>
              <a className="btn btn-solid" href={wa(`Hi, please share the ${plan} of ${p.name}, ${p.location}.`)} target="_blank" rel="noopener">Request {plan} →</a>
            </div>
          )}
          <div className="lg-fp-side">
            <h3>Explore Your Home Layout</h3><div className="gold-rule"></div>
            <p>Review tower placement, open spaces, amenities and apartment layouts before selecting your unit.</p>
            {options.map((o) => (
              <div className="lg-fp-row" key={o}><span>{o} Apartments</span><a href={wa(`Hi, please share the ${o} floor plan of ${p.name}, ${p.location}.`)} target="_blank" rel="noopener">Request floor plan →</a></div>
            ))}
            <a className="btn btn-solid" href={wa(`Hi, please share the floor plans of ${p.name}, ${p.location}.`)} target="_blank" rel="noopener">Get Floor Plans on WhatsApp</a>
            <a className="btn" href="#enquire">Request Brochure</a>
            <p className="fine">{p.images?.extra ? "Master plan as published on the official Eldeco Group page. " : ""}Floor plans and areas must be verified against the developer's latest documents.</p>
          </div>
        </div>
      </div></section>

      <section id="price"><div className="wrap">
        <h2 style={{ fontSize: "2.45rem", margin: 0 }}>{p.name} – Price List &amp; Payment Plan</h2>
        <p style={{ fontSize: "1.05rem", lineHeight: 1.6 }}>Looking for the price of <strong>{options.join(" or ")} flats in {p.location}</strong>? Compare configurations and request the latest {done ? "resale asking prices" : "cost sheet"} for your preferred unit.</p>
        <div className="lg-price-grid">
          <div className="lg-ptable">
            <table><thead><tr><th>Configuration</th><th>Current Price</th><th>Cost Sheet</th></tr></thead>
            <tbody>
              {options.map((o) => (
                <tr key={o}><td>{o} Apartments</td><td>On Request</td><td><a className="get" href="#enquire">Get {o} Price</a></td></tr>
              ))}
            </tbody></table>
            <div className="foot">{done ? "Resale pricing varies by unit, floor, furnishing and availability." : "Pricing varies by phase, unit size, floor and availability."}</div>
          </div>
          <div className="lg-cost">
            <h3>Request a Detailed Cost Sheet</h3>
            <ul>
              <li><i>✓</i> Current unit pricing</li>
              <li><i>✓</i> Applicable charges &amp; taxes</li>
              <li><i>✓</i> Payment schedule</li>
              <li><i>✓</i> Unit availability</li>
            </ul>
            <a className="btn btn-gold" href={wa(`Hi, please share the latest price and cost sheet of ${p.name}, ${p.location}.`)} target="_blank" rel="noopener">Get Price on WhatsApp</a>
            <p className="fine">{done ? "Resale prices are set by individual sellers and subject to confirmation." : "Payment plans are subject to developer confirmation."}</p>
          </div>
        </div>
        <div className="lg-check">
          <h3>What to check before booking</h3>
          <div>{I.coins} Total cost</div>
          <div>{I.cal} Payment milestones</div>
          <div>{I.building} {done ? "Title & society dues" : "Phase & possession details"}</div>
        </div>
      </div></section>

      <section id="location" className="lg-loc-sec">
        <div className="lg-loc-head">
          <h2>Location &amp; Connectivity</h2>
          <div className="sub">— {p.name}, {p.location} —</div>
          <p>Explore nearby schools, metro connectivity and major road corridors from this residential address in {p.area}.</p>
        </div>
        <div className="wrap lg-loc-grid">
          <div className="lg-loc-photo">
            <div className="lg-photo">
              <img src={isLG(p) ? `${LG_IMG}/location.webp` : gallery[1] || p.images.hero} alt={`${p.location} neighbourhood — ${isLG(p) ? "illustrative neighbourhood image" : "official project image"}`} loading="lazy" />
              <span className="lg-illus">{isLG(p) ? "Illustrative neighbourhood image" : "Official project image"}</span>
            </div>
            <a className="btn btn-solid" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name} ${p.location}`)}`} target="_blank" rel="noopener">{I.pin} View Project Location</a>
          </div>
          {p.locationAdv?.length ? (
            <div className="lg-land">
              <h3>Nearby Landmarks</h3>
              {(isLG(p)
                ? [["RPS International School", "4 km"], ["Sector 148 Metro Station", "3–4 km"], ["K.R. Mangalam World School", "3–4 km"], ["Greater Valley School", "4–5 km"], ["Noida–Greater Noida Expressway", "4–5 km"], ["Noida International Airport", "20 km"]]
                : p.locationAdv
              ).map(([n, d]) => <div className="lg-land-row" key={n}>{landmarkIcon(n)}<span>{n}</span><b>{d}</b></div>)}
              <p className="fine">Approximate distances as listed on the project page; verify routes before travel.</p>
            </div>
          ) : (
            <div className="lg-land lg-loc-text">
              <h3>Living in {p.location.split(",")[0]}</h3>
              {(localityText.length ? localityText : [`${p.name} is located at ${p.location}. Enquire on call or WhatsApp for directions, nearby schools and daily-needs options, and to arrange a visit.`]).map((t, i) => <p key={i}>{t}</p>)}
              <p className="fine">Landmark distances are not published for this completed project in the details available with us — verify routes before travel.</p>
            </div>
          )}
        </div>
        <div className="lg-visit-band"><div className="wrap">
          <h3>Planning a visit to {p.location}?</h3>
          <a className="btn btn-solid" href="#site-visit">Schedule a Site Visit</a>
        </div></div>
      </section>

      <section id="gallery"><div className="wrap">
        <div className="sec-head">
          <h2>{p.name} – Project Gallery</h2>
          <p>Explore the residences and lifestyle at {p.location}.</p>
        </div>
        <div className="lg-gal-tabs">
          {galTabs.map((t) => (
            <button key={t} className={galTab === t ? "active" : ""} onClick={() => setGalTab(t)}>{t}</button>
          ))}
        </div>
        <div className="lg-gal">
          {galItems.map((g) => <figure key={g.src} className={g.big ? "big" : ""}><img src={g.src} alt={g.alt} loading="lazy" /></figure>)}
        </div>
        {galAll ? (
          <div className="lg-gal-extra">
            {gallery.map((g, i) => <figure key={g}><img src={g} alt={`${p.name} official project image ${i + 1}`} loading="lazy" /></figure>)}
          </div>
        ) : null}
        <p className="note">{isLG(p) ? "Illustrative previews above; full gallery shows official project images." : done ? "Official project image from the Eldeco Group website." : "Official project images from the Eldeco Group website."}</p>
        {gallery.length > 1 ? (
          <div style={{ textAlign: "center", marginTop: 18 }}>
            <button className="btn" onClick={() => setGalAll(!galAll)}>{galAll ? "Hide Full Gallery" : "View Full Gallery →"}</button>
          </div>
        ) : null}
      </div>
      <div className="lg-status"><div className="wrap">
        <div>
          <h3>{done ? "Resale & Rental Availability" : "Construction Status & Site Updates"}</h3>
          <p>{done ? "Request the latest resale and rental options currently available in this completed project." : "Request the latest construction photographs and possession information."}</p>
        </div>
        <a className="btn btn-gold" href="#enquire">Request Latest Update →</a>
      </div></div>
      </section>

      <section id="faq" className="lg-cream"><div className="wrap">
        <div className="sec-head"><h2>Frequently Asked Questions</h2><p className="serif" style={{ fontSize: "1.4rem", color: "var(--g)" }}>{p.name}, {p.location}</p></div>
        <div className="lg-faq-grid">
          <div>
            {faqs.map((f, i) => (
              <div className={`lg-faq-item${openFaq === i ? " open" : ""}`} key={f.q}>
                <button type="button" className="lg-faq-q" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span>{f.q}</span><span aria-hidden="true">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i ? <div className="lg-faq-a">{f.a}</div> : null}
              </div>
            ))}
          </div>
          <div className="lg-questions">
            <div style={{ fontSize: "2rem" }}>💬</div>
            <h3>Still Have Questions?</h3><div className="gold-rule" style={{ margin: "0 auto" }}></div>
            <p>Speak with our property advisory team for current prices, available units, floor plans and site visit assistance.</p>
            <a className="btn btn-gold" href={wa(`Hi, I have a question about ${p.name}, ${p.location}.`)} target="_blank" rel="noopener">Chat on WhatsApp</a>
            <a className="btn btn-wa" href={`tel:+91${PHONE}`}>📞 Call +91 87997 56026</a>
            <p className="fine">Independent property advisory</p>
          </div>
        </div>
      </div></section>

      <section id="related"><div className="wrap">
        <div className="sec-head">
          <h2>Explore More Eldeco Projects in {p.area}</h2><div className="gold-rule"></div>
          <p>Compare residential options across {p.area} and discover a home that suits your requirements.</p>
        </div>
        <div className="lg-sim">
          {related.map((r) => (
            <div className="lg-card" key={r.slug}>
              <div className="lg-card-img"><img src={r.images.hero} alt={`${r.name}, ${r.location}`} loading="lazy" /><span className="lg-illus">Official project image</span></div>
              <div className="lg-card-body">
                <h3>{r.name}</h3>
                <div className="lg-card-meta">📍 {r.location}</div>
                <div className="lg-card-meta">🏢 {r.config}</div>
                <span className="lg-chip">{r.status}</span>
                <div className="lg-card-price"><a href="#enquire">Price on Request</a></div>
                <a className="btn" href={`/projects/${r.slug}.html`}>View Project Details</a>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 34 }}>
          <a className="btn btn-solid" href={`/areas/${p.area === "Noida" ? "noida" : p.area === "Greater Noida" ? "greater-noida" : "yamuna-expressway"}.html`}>View All Eldeco Projects in {p.area} →</a>
        </div>
        <p className="note">Availability in completed projects is subject to confirmation.</p>
      </div></section>

      <section id="site-visit" className="lg-cream"><div className="wrap">
        <div className="lg-visit">
          <div className="lg-visit-panel">
            <h2>Find Your Home at {p.name}</h2>
            <div className="gold-rule"></div>
            <h3>Plan a site visit in {p.location}</h3>
            <p>{done
              ? `Get assistance with current resale prices, available ${options.join(" & ")} homes, layouts and visit scheduling.`
              : `Get assistance with current prices, available ${options.join(" & ")} apartments, floor plans and payment options.`}</p>
            <div className="lg-visit-feats">
              <div>{I.tag}<br />Request Latest Price &amp; Cost Sheet</div>
              <div>{I.book}<br />Get Brochure &amp; Floor Plans</div>
              <div>{I.cal}<br />Schedule a Guided Site Visit</div>
            </div>
            <div className="lg-visit-btns">
              <a className="btn btn-wa" href={`tel:+91${PHONE}`}>📞 Call +91 87997 56026</a>
              <a className="btn btn-wa" href={wa(`Hi, I want to plan a site visit to ${p.name}, ${p.location}.`)} target="_blank" rel="noopener">Chat on WhatsApp</a>
            </div>
            <p className="fine">Independent property advisory</p>
          </div>
          <div className="lg-visit-form">
            <h2>Book Your Site Visit</h2>
            <p className="sub">Share your requirements and our team will get in touch.</p>
            <LeadForm p={p} kind="visit" />
          </div>
        </div>
      </div></section>

      <footer className="lg-foot"><div className="wrap">
        <div className="lg-cta">
          <div><h2>Looking for your next home?</h2><p>Get project details, pricing and site visit assistance.</p></div>
          <div className="lg-cta-btns">
            <a className="btn btn-gold" href={`tel:+91${PHONE}`}>📞 Call +91 87997 56026</a>
            <a className="btn btn-wa" href={wa(`Hi, I am interested in ${p.name}, ${p.location}. Please share details.`)} target="_blank" rel="noopener">WhatsApp Us</a>
          </div>
        </div>
        <div className="lg-foot-grid">
          <div>
            <h3>Eldeco Property Guide</h3><div className="cp">Authorized Channel Partner</div><div className="gold-rule"></div>
            <p>Explore Eldeco residential projects across Noida, Greater Noida and Yamuna Expressway.</p>
            <p><strong>Call / WhatsApp: <a href={`tel:+91${PHONE}`}>+91 87997 56026</a></strong></p>
          </div>
          <div><h4>Featured Projects</h4><div className="gold-rule"></div><ul>
            {["eldeco-live-by-the-greens", "eldeco-la-vida-bella", "eldeco-7-peaks-residences", "eldeco-quintessence", "eldeco-echoes-of-eden", "eldeco-whispers-of-wonder", "eldeco-ballads-of-bliss"].map((s) => <li key={s}><a href={`/projects/${s}.html`}>{bySlug[s].name}</a></li>)}
            <li><a className="gold-link" href="/projects.html">View All 23 Projects →</a></li>
          </ul></div>
          <div><h4>Explore by Location</h4><div className="gold-rule"></div><ul>
            <li><a href="/areas/noida.html">Projects in Noida</a></li>
            <li><a href="/areas/greater-noida.html">Projects in Greater Noida</a></li>
            <li><a href="/areas/yamuna-expressway.html">Projects on Yamuna Expressway</a></li>
            <li><a href="/eldeco-new-launch-projects-in-greater-noida.html">New Launch Projects</a></li>
            <li><a href="/commercial-projects.html">Commercial Projects</a></li>
          </ul>
          <h4 style={{ marginTop: 26 }}>Quick Links</h4><div className="gold-rule"></div><ul>
            <li><a href="/about.html">About Eldeco Group</a></li>
            <li><a href="/blogs.html">Blogs</a></li>
            <li><a href="/contact.html">Contact Us</a></li>
          </ul></div>
          <div><h4>Find Your Home</h4><div className="gold-rule"></div><ul>
            <li><a href="/2-bhk-flats-in-noida.html">2 BHK Flats in Noida</a></li>
            <li><a href="/3-bhk-flats-in-noida.html">3 BHK Flats in Noida</a></li>
            <li><a href="/3-bhk-flats-in-greater-noida.html">3 BHK Flats in Greater Noida</a></li>
            <li><a href="/4-bhk-flats-in-noida.html">4 BHK Flats in Noida</a></li>
            <li><a href="/4-bhk-flats-in-greater-noida.html">4 BHK Flats in Greater Noida</a></li>
            <li><a href="/residential-projects-in-noida.html">Residential Projects in Noida</a></li>
          </ul></div>
        </div>
        <p className="lg-disclaimer"><strong>Disclaimer:</strong> eldecogrp.com is operated by an authorized channel partner and is not the official Eldeco Group website. Project details, prices, availability and images are for reference and should be independently verified before purchase.</p>
        <div className="lg-legal">
          <span>© 2026 eldecogrp.com</span>
          <span className="ext">
            <a href="https://www.eldecogroup.com/" target="_blank" rel="noopener">Official Developer Website ↗</a><span>|</span>
            <a href="https://www.up-rera.in/" target="_blank" rel="noopener">Verify UP RERA ↗</a>
          </span>
        </div>
      </div></footer>
    </div>
  );
}
