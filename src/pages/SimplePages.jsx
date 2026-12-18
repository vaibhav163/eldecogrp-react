import React, { useRef, useState } from "react";
import { CONTENT } from "../data/content.js";
import { PROJECTS } from "../data/projects.js";
import { PHONE, WA } from "../config.js";
import { NdPage, NdCrumbs } from "../components/NewLayout.jsx";
import { enquiryWhatsAppUrl, sendEnquiryEmail, showToast, trackConversion } from "../lib/site.js";

// About / Contact rebuilt 18 Dec 2026 from user's reference images (coded
// sections, cropped photos); 404 from remaining-pages redesign. Preview only.
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const WA_LINK = wa("Hi, I want details of Eldeco projects in Noida / Greater Noida / Yamuna Expressway.");

const AB_CSS = `
.ab-hero{display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);background:#f7f4ec}
.ab-hero-copy{padding:56px 48px 56px max(24px,calc((100vw - 1240px)/2));display:flex;flex-direction:column;justify-content:center}
.ab-hero-copy h1{font-size:3.6rem;line-height:1.08;margin:18px 0 0}
.ab-hero-copy h2{font-size:2rem;line-height:1.25;margin:26px 0 0}
.ab-hero-copy p{font-size:1.08rem;line-height:1.65;max-width:560px}
.ab-hero-btns{display:flex;gap:16px;flex-wrap:wrap;margin-top:24px}
.ab-hero-note{border-left:3px solid var(--gold);padding-left:14px;margin-top:36px;font-size:.98rem}
.ab-photo{position:relative;min-height:520px}
.ab-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ab-illus{position:absolute;right:16px;bottom:14px;background:rgba(5,61,42,.82);color:#fff;padding:6px 14px;border-radius:8px;font-size:.85rem;font-style:italic;z-index:2}
.ab-split{display:grid;grid-template-columns:minmax(0,44fr) minmax(0,56fr);gap:56px;align-items:center}
.ab-split.rev{grid-template-columns:minmax(0,56fr) minmax(0,44fr)}
.ab-img{position:relative;border-radius:16px;overflow:hidden}
.ab-img img{width:100%;height:520px;object-fit:cover}
.ab-copy h2{font-size:2.7rem;margin:0;line-height:1.15}
.ab-copy .sub{color:#a8841c;font-style:italic;font-family:Marcellus,Georgia,serif;font-size:1.35rem;margin:10px 0 18px}
.ab-copy p{font-size:1.06rem;line-height:1.7}
.ab-icons3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:30px 0;text-align:center}
.ab-icons3>div{padding:6px 14px}
.ab-icons3>div+div{border-left:1px solid #ddd3ae}
.ab-icons3 svg,.ab-help svg{width:54px;height:54px;stroke:#a8841c;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ab-icons3 b{display:block;font-family:Marcellus,Georgia,serif;font-weight:400;color:var(--g);font-size:1.2rem;margin-top:8px;line-height:1.3}
.ab-link{color:var(--g);font-weight:700;text-decoration:underline;text-underline-offset:4px}
.ab-note{font-style:italic;color:var(--muted);font-size:.95rem}
.ab-numbers{background:var(--dark);color:#fff;padding:60px 0 0}
.ab-numbers h2{color:#fff;text-align:center;font-size:2.9rem;margin:0}
.ab-numbers .lead{text-align:center;font-size:1.08rem}
.ab-num-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:40px 0 26px}
.ab-num{text-align:center;padding:6px 16px}
.ab-num+.ab-num{border-left:1px solid rgba(255,255,255,.35)}
.ab-num svg{width:52px;height:52px;stroke:#e8c877;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ab-num b{display:block;font-family:Marcellus,Georgia,serif;font-weight:400;color:#e8c877;font-size:3rem;margin:8px 0 4px}
.ab-num span{font-size:1.02rem;line-height:1.4;display:block}
.ab-numbers .fig{text-align:center;padding-bottom:34px;margin:0}
.ab-wide{position:relative}
.ab-wide img{width:100%;height:340px;object-fit:cover}
.ab-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
.ab-card{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 4px 18px rgba(6,78,53,.06);display:flex;flex-direction:column}
.ab-card .ph{position:relative}
.ab-card .ph img{width:100%;height:230px;object-fit:cover}
.ab-card-body{padding:22px;display:flex;flex-direction:column;gap:8px;flex:1}
.ab-card-body h3{font-size:1.65rem;margin:0;line-height:1.2}
.ab-card-body p{margin:0;line-height:1.65;color:#33463c}
.ab-count{color:#a8841c;font-weight:700;text-align:center;border-top:1px solid #e7ddba;border-bottom:1px solid #e7ddba;padding:10px;margin-top:auto}
.ab-card .btn{width:100%;margin-top:14px}
.ab-help{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));text-align:center}
.ab-help>div{padding:8px 22px}
.ab-help>div+div{border-left:1px solid #ddd3ae}
.ab-help h3{font-size:1.5rem;margin:12px 0 8px}
.ab-help p{margin:0;line-height:1.6;color:#33463c}
.ab-loc{background:var(--dark);color:#fff}
.ab-loc-grid{display:grid;grid-template-columns:minmax(0,1fr) repeat(3,minmax(0,1.25fr));gap:26px;align-items:stretch}
.ab-loc-copy h2{color:#fff;font-size:2.7rem;margin:0;line-height:1.15}
.ab-loc-copy p{line-height:1.65;font-size:1.05rem}
.ab-adv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin:26px 0}
.ab-adv>div{padding:16px 20px 16px 0}
.ab-adv>div:nth-child(even){border-left:1px solid #ddd3ae;padding-left:20px}
.ab-adv svg{width:44px;height:44px;stroke:#a8841c;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;float:left;margin-right:14px}
.ab-adv h3{font-size:1.35rem;margin:0 0 6px}
.ab-adv p{margin:0;line-height:1.55;color:#33463c;overflow:hidden}
.ab-form-wrap{display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr);border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 8px 28px rgba(6,78,53,.08)}
.ab-form-dark{background:var(--dark);color:#fff;padding:44px 40px}
.ab-form-dark h2{color:#fff;font-size:2.6rem;margin:0;line-height:1.15}
.ab-form-dark p{line-height:1.65;font-size:1.05rem}
.ab-form-dark .row{display:flex;gap:18px;align-items:flex-start;padding:20px 0;border-bottom:1px solid rgba(232,200,119,.5)}
.ab-form-dark .row:last-of-type{border-bottom:0}
.ab-form-dark svg{width:40px;height:40px;stroke:#e8c877;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}
.ab-form-dark h3{color:#fff;font-size:1.5rem;margin:0 0 6px}
.ab-form-dark a{color:#fff}
.ab-phone{font-size:1.7rem;font-weight:800;letter-spacing:.5px}
.ab-form{padding:40px}
.ab-form h2{font-size:2.3rem;margin:0}
.ab-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:20px}
.ab-form label{display:grid;gap:6px;font-weight:600;font-size:.95rem}
.ab-form .full{grid-column:1/-1}
.ab-form input,.ab-form select,.ab-form textarea{width:100%;padding:13px 14px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;font-size:1rem;background:#fff;color:var(--ink)}
.ab-form .consent{display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:.95rem;margin-top:16px}
.ab-form .consent input{width:auto;margin-top:3px}
.ab-form button[type=submit]{width:100%;background:var(--g);color:#fff;border:1.5px solid var(--g);border-radius:8px;padding:15px 26px;font:inherit;font-weight:700;font-size:1.05rem;cursor:pointer;margin-top:18px}
.ab-form button[type=submit]:hover{background:var(--g2)}
.ab-faq-grid{display:grid;grid-template-columns:minmax(0,64fr) minmax(0,36fr);gap:30px;align-items:start}
.ab-faq{border:1px solid var(--line);border-radius:14px;background:#fff;overflow:hidden}
.ab-faq-item{border-bottom:1px solid var(--line)}
.ab-faq-item:last-child{border-bottom:0}
.ab-faq-q{width:100%;background:none;border:0;font:inherit;text-align:left;padding:20px 24px;display:flex;justify-content:space-between;gap:16px;cursor:pointer;font-family:Marcellus,Georgia,serif;font-size:1.3rem;color:var(--ink)}
.ab-faq-q span{color:#a8841c;font-size:1.5rem;line-height:1}
.ab-faq-a{padding:0 24px 20px;line-height:1.65;color:#33463c}
.ab-speak{background:var(--dark);color:#fff;border-radius:14px;padding:34px;text-align:center}
.ab-speak h3{color:#fff;font-size:2rem;margin:0 0 12px}
.ab-speak p{line-height:1.65}
.ab-speak .btn{width:100%;margin-top:14px}
.ab-disclaimer{border:1px solid #ddd3ae;border-radius:14px;padding:30px 34px;background:#fbf9f2;margin-top:30px}
.ab-disclaimer h3{font-size:1.8rem;margin:0 0 10px}
.ab-disclaimer p{line-height:1.7;margin:0 0 14px}
.ab-disclaimer a{color:var(--g);font-weight:700;text-decoration:underline;text-underline-offset:3px;margin-right:22px}
@media(max-width:1100px){.ab-loc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ab-help{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 0}.ab-help>div:nth-child(odd){border-left:0}}
@media(max-width:900px){
 .ab-hero{grid-template-columns:minmax(0,1fr)}
 .ab-hero-copy{padding:44px 24px}
 .ab-hero-copy h1{font-size:2.6rem}
 .ab-photo{min-height:320px}
 .ab-split,.ab-split.rev{grid-template-columns:minmax(0,1fr);gap:30px}
 .ab-img img{height:340px}
 .ab-cards{grid-template-columns:minmax(0,1fr)}
 .ab-num-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 0}
 .ab-num:nth-child(odd){border-left:0}
 .ab-form-wrap{grid-template-columns:minmax(0,1fr)}
 .ab-faq-grid{grid-template-columns:minmax(0,1fr)}
 .ab-loc-grid{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:640px){
 .ab-form-grid{grid-template-columns:minmax(0,1fr)}
 .ab-form{padding:26px 20px}
 .ab-form-dark{padding:32px 24px}
 .ab-help{grid-template-columns:minmax(0,1fr)}
 .ab-help>div{border-left:0}
 .ab-adv{grid-template-columns:minmax(0,1fr)}
 .ab-adv>div:nth-child(even){border-left:0;padding-left:0}
 .ab-icons3{grid-template-columns:minmax(0,1fr);gap:18px}
 .ab-icons3>div+div{border-left:0}
 .ab-copy h2,.ab-numbers h2{font-size:2.1rem}
}
`;

const I = {
  building: <svg viewBox="0 0 48 48"><path d="M10 42V14l14-6v34M24 42V20l14 5v17M6 42h36M15 16h4M15 23h4M15 30h4M30 28h4M30 35h4" /></svg>,
  homes: <svg viewBox="0 0 48 48"><path d="M8 26 24 12l16 14M13 23v17h22V23M20 40V30h8v10" /></svg>,
  commercial: <svg viewBox="0 0 48 48"><path d="M8 42V18h18v24M26 42V8h14v34M4 42h40M13 25h4M13 32h4M32 16h4M32 23h4M32 30h4" /></svg>,
  calendar: <svg viewBox="0 0 48 48"><rect x="7" y="10" width="34" height="32" rx="3" /><path d="M7 19h34M15 6v8M33 6v8M14 27h4M22 27h4M30 27h4M14 34h4M22 34h4" /></svg>,
  pin: <svg viewBox="0 0 48 48"><path d="M24 42S10 29 10 18a14 14 0 0 1 28 0c0 11-14 24-14 24Z" /><circle cx="24" cy="18" r="5" /></svg>,
  people: <svg viewBox="0 0 48 48"><circle cx="24" cy="15" r="6" /><circle cx="10" cy="19" r="5" /><circle cx="38" cy="19" r="5" /><path d="M12 42c0-7 5-11 12-11s12 4 12 11M2 40c0-5 3-8 8-9M46 40c0-5-3-8-8-9" /></svg>,
  tag: <svg viewBox="0 0 48 48"><path d="M8 8h18l14 14-18 18L8 26Z" /><circle cx="16" cy="16" r="3" /><path d="M25 20h7M25 26h5" /></svg>,
  plan: <svg viewBox="0 0 48 48"><path d="M8 10h32v28H8zM8 24h14M22 24v14M30 10v10h10" /></svg>,
  coins: <svg viewBox="0 0 48 48"><ellipse cx="18" cy="14" rx="11" ry="5" /><path d="M7 14v16c0 3 5 5 11 5s11-2 11-5V14M29 24c6 0 12 2 12 6v6c0 3-5 5-12 5" /></svg>,
  phone: <svg viewBox="0 0 48 48"><path d="M12 6h8l3 11-6 5c3 6 7 10 13 13l5-6 11 3v8c0 2-2 4-4 4C24 42 6 24 6 10c0-2 2-4 6-4Z" transform="scale(.92) translate(2 2)" /></svg>,
  chat: <svg viewBox="0 0 48 48"><path d="M8 10h32v22H20l-9 8v-8H8Z" /><circle cx="17" cy="21" r="1.6" /><circle cx="24" cy="21" r="1.6" /><circle cx="31" cy="21" r="1.6" /></svg>,
};

function AdvisoryForm({ title, showProject = false, submitLabel = "Send Enquiry" }) {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(formRef.current);
    const project = (fd.get("project") || "").toString() || "General Enquiry — Eldeco Projects";
    const loc = (fd.get("location") || "").toString();
    const conf = (fd.get("configuration") || "").toString();
    const msg = (fd.get("message") || "").toString();
    const d = {
      name: (fd.get("name") || "").toString(),
      phone: (fd.get("phone") || "").toString(),
      email: (fd.get("email") || "").toString(),
      interest: [loc, conf].filter(Boolean).join(" — "),
      message: [
        loc ? `Preferred Location: ${loc}` : "",
        showProject ? `Interested Project: ${project}` : "",
        conf ? `Configuration: ${conf}` : "",
        msg,
        fd.get("consent") ? "Consent: Yes — call/SMS/email/WhatsApp." : "",
      ].filter(Boolean).join(" | "),
    };
    setSending(true);
    const ok = await sendEnquiryEmail(project, d);
    trackConversion("generate_lead", { project });
    if (ok) {
      showToast("Thank you! Your enquiry has been sent — our team will contact you shortly.");
      formRef.current.reset();
    } else {
      showToast("Couldn't send online — opening WhatsApp…");
      window.open(enquiryWhatsAppUrl(project, d), "_blank");
    }
    setSending(false);
  }
  return (
    <form ref={formRef} className="ab-form" onSubmit={onSubmit}>
      <h2>{title}</h2>
      <div className="gold-rule"></div>
      <div className="ab-form-grid">
        <label>Full Name *<input type="text" name="name" required placeholder="Enter your full name" autoComplete="name" /></label>
        <label>Mobile Number *<input type="tel" name="phone" required pattern="[0-9+\- ]{10,15}" minLength="10" placeholder="Enter your mobile number" autoComplete="tel" /></label>
        <label>Email (Optional)<input type="email" name="email" placeholder="Enter your email" autoComplete="email" /></label>
        <label>Preferred Location *
          <select name="location" required defaultValue="">
            <option value="" disabled>Select preferred location</option>
            <option>Noida</option><option>Greater Noida</option><option>Yamuna Expressway</option>
          </select>
        </label>
        {showProject && (
          <label>Interested Project *
            <select name="project" required defaultValue="">
              <option value="" disabled>Select interested project</option>
              <option>General Enquiry — Eldeco Projects</option>
              {PROJECTS.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
            </select>
          </label>
        )}
        <label>Interested In / Configuration *
          <select name="configuration" required defaultValue="">
            <option value="" disabled>Select configuration</option>
            <option>2 BHK</option><option>3 BHK</option><option>4 BHK</option>
            <option>Penthouse / Duplex</option><option>Other</option>
          </select>
        </label>
        <label className="full">Message (Optional)
          <textarea name="message" rows="3" placeholder="Tell us about your requirement (optional)"></textarea>
        </label>
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>I agree to be contacted about my property enquiry.</span>
      </label>
      <button type="submit" disabled={sending}>{sending ? "Sending…" : submitLabel}</button>
    </form>
  );
}

const LOCATIONS = [
  { name: "Noida", img: "/assets/images/about/loc-noida.webp", href: "/areas/noida.html", count: 11, text: "Explore Eldeco developments in Sector 150, Sector 119, Sector 93A and Sector 48." },
  { name: "Greater Noida", img: "/assets/images/about/loc-gn.webp", href: "/areas/greater-noida.html", count: 9, text: "Discover residential options in Sector 12, Omicron 1A, Sigma 3 and established localities." },
  { name: "Yamuna Expressway", img: "/assets/images/about/loc-ye.webp", href: "/areas/yamuna-expressway.html", count: 3, text: "Explore Sector 22D developments including Echoes of Eden, Whispers of Wonder and Ballads of Bliss." },
];

export function AboutPage() {
  return (
    <NdPage>
      <style>{AB_CSS}</style>
      <section className="ab-hero" style={{ padding: 0 }}>
        <div className="ab-hero-copy">
          <NdCrumbs items={[["Home", "/"], ["About Eldeco Group", ""]]} />
          <h1>About Eldeco Group</h1>
          <div className="gold-rule"></div>
          <h2>Exploring Four Decades of Real Estate Development</h2>
          <p>Discover Eldeco Group&rsquo;s development journey and explore its residential projects across Noida, Greater Noida and the Yamuna Expressway.</p>
          <div className="ab-hero-btns">
            <a className="btn btn-solid" href="/projects.html">Explore Projects</a>
            <a className="btn btn-outline" href="#advisory">Know About Our Advisory</a>
          </div>
          <p className="ab-hero-note">Independent property guide — not the official Eldeco Group website.</p>
        </div>
        <div className="ab-photo">
          <img src="/assets/images/about/hero.webp" alt="Eldeco residential towers with landscaped greens" />
          <span className="ab-illus">Illustrative architecture</span>
        </div>
      </section>

      <section><div className="wrap ab-split">
        <div className="ab-img">
          <img src="/assets/images/about/journey.webp" alt="Eldeco residential community with gardens" />
          <span className="ab-illus">Illustrative architecture</span>
        </div>
        <div className="ab-copy">
          <div className="gold-rule" style={{ marginTop: 0 }}></div>
          <h2>The Eldeco Group Journey</h2>
          <p className="sub">A legacy of real estate development since 1985</p>
          <p>Eldeco Group has been part of North India&rsquo;s real estate landscape since 1985, with a portfolio spanning residential apartments, townships and commercial developments.</p>
          <p>Its presence includes Lucknow, Noida, Greater Noida and other North Indian cities. This property guide focuses on residential projects across Noida, Greater Noida and the Yamuna Expressway.</p>
          <div className="ab-icons3">
            <div>{I.building}<b>Residential Communities</b></div>
            <div>{I.homes}<b>Integrated Townships</b></div>
            <div>{I.commercial}<b>Commercial Developments</b></div>
          </div>
          <a className="ab-link" href="/projects.html">Explore Eldeco Projects →</a>
          <p className="ab-note">Developer background based on information listed on the existing About page.</p>
        </div>
      </div></section>

      <section className="ab-numbers" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <h2>Eldeco Group in Numbers</h2>
          <p className="lead">A look at the developer&rsquo;s scale and residential development journey.</p>
          <div className="ab-num-grid">
            <div className="ab-num">{I.calendar}<b>40+</b><span>Years of Real Estate Experience</span></div>
            <div className="ab-num">{I.building}<b>200+</b><span>Projects Delivered</span></div>
            <div className="ab-num">{I.pin}<b>20+</b><span>Cities</span></div>
            <div className="ab-num">{I.people}<b>30,000+</b><span>Families</span></div>
          </div>
          <p className="fig">Figures reported by Eldeco Group on its official website.</p>
        </div>
        <div className="ab-wide">
          <img src="/assets/images/about/numbers.webp" alt="Eldeco residential development with landscaped greens" />
          <span className="ab-illus">Illustrative architecture</span>
        </div>
      </section>

      <section><div className="wrap">
        <div className="sec-head">
          <h2>Design Philosophy &amp; Development Approach</h2>
          <div className="gold-rule"></div>
          <p>Eldeco Group&rsquo;s stated vision focuses on well-designed spaces, quality and long-term value.</p>
        </div>
        <div className="ab-cards">
          {[
            ["philosophy-1", "Thoughtful Architecture", "Explore distinctive residential designs and functional layouts suited to everyday living."],
            ["philosophy-2", "Green & Healthy Living", "Discover how open spaces and landscaped surroundings feature in selected developments."],
            ["philosophy-3", "Quality & Everyday Comfort", "Review project-specific specifications, amenities and home layouts before making a choice."],
          ].map(([img, t, d]) => (
            <article className="ab-card" key={img}>
              <div className="ph"><img src={`/assets/images/about/${img}.webp`} alt={t} /></div>
              <div className="ab-card-body"><h3>{t}</h3><div className="gold-rule" style={{ margin: "4px 0" }}></div><p>{d}</p></div>
            </article>
          ))}
        </div>
        <p className="ab-note" style={{ textAlign: "center", marginTop: 22 }}>Illustrative imagery. Features vary by project.</p>
        <p style={{ textAlign: "center" }}><a className="ab-link" href="/projects.html">Explore Residential Projects</a></p>
      </div></section>

      <section className="nd-cream"><div className="wrap">
        <div className="sec-head">
          <h2>Explore Eldeco Projects by Location</h2>
          <div className="gold-rule"></div>
          <p>Discover residential developments across Noida, Greater Noida and the Yamuna Expressway.</p>
        </div>
        <div className="ab-cards">
          {LOCATIONS.map((l) => (
            <article className="ab-card" key={l.name}>
              <div className="ph"><img src={l.img} alt={`Eldeco projects in ${l.name}`} /><span className="ab-illus">Illustrative image</span></div>
              <div className="ab-card-body">
                <h3>{l.name}</h3><div className="gold-rule" style={{ margin: "4px 0" }}></div><p>{l.text}</p>
                <div className="ab-count">{l.count} projects listed</div>
                <a className="btn btn-solid" href={l.href}>Explore {l.name} Projects</a>
              </div>
            </article>
          ))}
        </div>
        <p className="ab-note" style={{ textAlign: "center", marginTop: 22 }}>Project counts refer to listings on this property guide. Images are illustrative.</p>
      </div></section>

      <section id="advisory"><div className="wrap ab-split rev">
        <div className="ab-copy">
          <h2>Your Property Advisory &amp; Homebuying Support</h2>
          <div className="gold-rule"></div>
          <p>eldecogrp.com is an independent property guide that helps buyers explore Eldeco projects in Noida, Greater Noida and along the Yamuna Expressway. We assist with project comparisons, pricing enquiries and planned site visits.</p>
          <div className="ab-adv">
            <div>{I.building}<h3>Project Shortlisting</h3><p>Compare locations and home configurations.</p></div>
            <div>{I.coins}<h3>Price &amp; Payment Guidance</h3><p>Request current cost sheets and payment details.</p></div>
            <div>{I.plan}<h3>Floor Plans &amp; Project Information</h3><p>Understand layouts and project specifications.</p></div>
            <div>{I.calendar}<h3>Guided Site Visits</h3><p>Arrange a visit based on your preferences.</p></div>
          </div>
          <div className="ab-hero-btns">
            <a className="btn btn-solid" href="#enquire">Speak to Our Property Advisor</a>
            <a className="btn btn-outline" href={WA_LINK} target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
          <p className="ab-hero-note">Independent advisory website — not the official Eldeco Group website.</p>
        </div>
        <div className="ab-img">
          <img src="/assets/images/about/advisory.webp" alt="Property advisor discussing a floor plan with homebuyers" />
          <span className="ab-illus">Illustrative image</span>
        </div>
      </div></section>

      <section id="enquire" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="ab-form-wrap">
          <div className="ab-form-dark">
            <h2>Let&rsquo;s Find Your Next Home</h2>
            <div className="gold-rule"></div>
            <p>Explore Eldeco residential projects in Noida, Greater Noida and the Yamuna Expressway with our property advisory team.</p>
            <div className="ab-icons3" style={{ textAlign: "center" }}>
              <div>{I.building}<b style={{ color: "#fff" }}>Project Information</b></div>
              <div>{I.tag}<b style={{ color: "#fff" }}>Price &amp; Availability</b></div>
              <div>{I.calendar}<b style={{ color: "#fff" }}>Site Visit Assistance</b></div>
            </div>
            <p>Speak to Our Property Advisor</p>
            <p><a className="ab-phone" href={`tel:+91${PHONE}`}>+91 87997 56026</a></p>
            <a className="btn btn-wa" href={WA_LINK} target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
          <AdvisoryForm title="Get in Touch" />
        </div>
        <div className="ab-disclaimer">
          <h3>About This Website</h3>
          <p>eldecogrp.com is an independent property advisory website and is not the official Eldeco Group website. Project details, prices, availability and images are for reference and should be independently verified before purchase.</p>
          <a href="https://www.eldecogroup.com/" target="_blank" rel="noopener">Official Eldeco Group Website</a>
          <a href="https://www.up-rera.in/" target="_blank" rel="noopener">Verify Project Details on UP RERA</a>
        </div>
      </div></section>
    </NdPage>
  );
}

export const CONTACT_FAQS = [
  { q: "How can I enquire about Eldeco projects?", a: "Call or WhatsApp our property advisory team on +91 87997 56026, or submit the contact form with your preferred location, interested project and home configuration." },
  { q: "Can I request the latest price and floor plans?", a: "Yes. Share the project name and configuration through the form, call or WhatsApp, and our team will share the latest price details and floor plans available for that project. Prices are shared on request and vary by unit, floor and availability." },
  { q: "How can I arrange a project site visit?", a: "Submit the enquiry form or message us on WhatsApp with your preferred project and a suitable date and time. Our team will confirm the visit appointment with you; visits are subject to confirmation." },
  { q: "Which locations do you cover?", a: "We cover Eldeco residential projects in Noida, Greater Noida and along the Yamuna Expressway — 23 projects are listed on this property guide." },
  { q: "Is this the official Eldeco Group website?", a: "No. eldecogrp.com is an independent property advisory website operated by an authorized channel partner, not the official Eldeco Group website. Please verify project details and RERA registration on the official website and UP RERA before purchase." },
];

function FaqAccordion({ faqs }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="ab-faq">
      {faqs.map((f, i) => (
        <div className="ab-faq-item" key={f.q}>
          <button type="button" className="ab-faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {f.q}<span>{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <div className="ab-faq-a">{f.a}</div>}
        </div>
      ))}
    </div>
  );
}

export function ContactPage() {
  return (
    <NdPage active="Contact">
      <style>{AB_CSS}</style>
      <section className="ab-hero" style={{ padding: 0 }}>
        <div className="ab-hero-copy">
          <NdCrumbs items={[["Home", "/"], ["Contact Us", ""]]} />
          <div className="gold-rule"></div>
          <h1>Contact Us</h1>
          <h2>Let&rsquo;s Find the Right Home for You</h2>
          <p>Connect with our property advisory team for Eldeco project information, pricing enquiries, floor plans and site visits across Noida, Greater Noida and the Yamuna Expressway.</p>
          <div className="ab-hero-btns">
            <a className="btn btn-solid" href={`tel:+91${PHONE}`}>Call +91 87997 56026</a>
            <a className="btn btn-outline" href={WA_LINK} target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
          <p><a className="ab-link" href="#enquire">Send an Enquiry</a></p>
          <p className="ab-hero-note">Independent property advisory — not the official Eldeco Group website.</p>
        </div>
        <div className="ab-photo">
          <img src="/assets/images/contact/hero.webp" alt="Eldeco residential towers with landscaped entrance" />
          <span className="ab-illus">Illustrative image</span>
        </div>
      </section>

      <section id="enquire" className="nd-cream"><div className="wrap">
        <div className="sec-head">
          <h2>Connect With Our Property Advisory Team</h2>
          <div className="gold-rule"></div>
          <p>Tell us what you are looking for, and we will help you explore suitable Eldeco projects.</p>
        </div>
        <div className="ab-form-wrap">
          <div className="ab-form-dark">
            <h2>Contact Details</h2>
            <div className="row">{I.phone}<div><h3>Call Us</h3><a className="ab-phone" href={`tel:+91${PHONE}`}>+91 87997 56026</a></div></div>
            <div className="row">{I.chat}<div><h3>WhatsApp Enquiries</h3><a className="btn btn-wa" href={WA_LINK} target="_blank" rel="noopener">Chat on WhatsApp</a></div></div>
            <div className="row">{I.pin}<div><h3>Areas We Serve</h3><p style={{ margin: 0 }}>Noida · Greater Noida · Yamuna Expressway</p></div></div>
            <p style={{ fontStyle: "italic" }}>Independent property advisory — not the official Eldeco Group website.</p>
          </div>
          <AdvisoryForm title="Tell Us Your Requirements" showProject />
        </div>
        <p className="ab-note" style={{ textAlign: "center", marginTop: 16 }}>Your enquiry will be sent to our property advisory team.</p>
      </div></section>

      <section><div className="wrap">
        <div className="sec-head">
          <h2>How Can We Help You?</h2>
          <div className="gold-rule"></div>
          <p>Get assistance at every stage of your property search.</p>
        </div>
        <div className="ab-help">
          <div>{I.building}<h3>Project Information</h3><p>Compare project specifications and locations.</p></div>
          <div>{I.tag}<h3>Price &amp; Availability</h3><p>Request current prices and available units.</p></div>
          <div>{I.plan}<h3>Brochure &amp; Floor Plans</h3><p>Explore layouts and payment information.</p></div>
          <div>{I.calendar}<h3>Site Visit Assistance</h3><p>Arrange a visit at a suitable time.</p></div>
        </div>
      </div></section>

      <section className="ab-loc"><div className="wrap ab-loc-grid">
        <div className="ab-loc-copy">
          <h2>Locations We Serve</h2>
          <div className="gold-rule"></div>
          <p>Explore Eldeco residential projects in your preferred area.</p>
        </div>
        {LOCATIONS.map((l) => (
          <article className="ab-card" key={l.name}>
            <div className="ph"><img src={`/assets/images/contact/loc-${l.name === "Noida" ? "noida" : l.name === "Greater Noida" ? "gn" : "ye"}.webp`} alt={`Eldeco projects in ${l.name}`} /><span className="ab-illus">Illustrative image</span></div>
            <div className="ab-card-body">
              <h3>{l.name}</h3>
              <p><a className="ab-link" href={l.href}>Explore Projects →</a></p>
            </div>
          </article>
        ))}
      </div></section>

      <section className="nd-cream"><div className="wrap">
        <div className="sec-head">
          <h2>Frequently Asked Questions</h2>
          <div className="gold-rule"></div>
          <p>Quick answers before you get in touch.</p>
        </div>
        <div className="ab-faq-grid">
          <FaqAccordion faqs={CONTACT_FAQS} />
          <aside className="ab-speak">
            <h3>Speak With Our Team</h3>
            <p>Have a question about a project or need help shortlisting a home?</p>
            <a className="btn btn-wa" href={`tel:+91${PHONE}`}>+91 87997 56026</a>
            <a className="btn btn-gold" href={WA_LINK} target="_blank" rel="noopener">Chat on WhatsApp</a>
          </aside>
        </div>
        <div className="ab-disclaimer">
          <h3>Website Disclaimer</h3>
          <p>eldecogrp.com is an independent property advisory website and is not the official Eldeco Group website. Project details, prices, availability and images are for reference and should be independently verified before purchase.</p>
          <a href="https://www.eldecogroup.com/" target="_blank" rel="noopener">Official Eldeco Group Website</a>
          <a href="https://www.up-rera.in/" target="_blank" rel="noopener">Verify Details on UP RERA</a>
        </div>
      </div></section>
    </NdPage>
  );
}

export function NotFoundPage() {
  return (
    <NdPage>
      <section className="nd-hero"><div className="wrap" style={{ textAlign: "center" }}>
        <span className="eyebrow" style={{ justifyContent: "center" }}>Authorized Channel Partner</span>
        <h1 style={{ marginLeft: "auto", marginRight: "auto" }}>404 — Page Not Found</h1>
        <div className="gold-rule" style={{ margin: "14px auto" }}></div>
        <p className="lead" style={{ marginLeft: "auto", marginRight: "auto" }}>Oops, this page does not exist. Explore Eldeco Group projects in Noida, Greater Noida &amp; Yamuna Expressway instead.</p>
        <div className="nd-hero-btns" style={{ justifyContent: "center" }}>
          <a className="btn btn-solid" href="/">Go to Home Page</a>
          <a className="btn btn-outline" href="/projects.html">View Projects</a>
        </div>
      </div></section>
    </NdPage>
  );
}
