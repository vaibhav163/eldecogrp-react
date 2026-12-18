import React, { useEffect, useRef, useState } from "react";
import { PROJECTS } from "../data/projects.js";
import { PHONE, WA } from "../config.js";
import LeadPopup from "./LeadPopup.jsx";

// Shared new-design layout (18 Dec 2026 redesign): same header/footer,
// colours and typography as the redesigned homepage (hp-*) and landing
// pages, applied to the remaining pages. Class prefix nd-.
const bySlug = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
const wa = (text) => `https://wa.me/${WA}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const ND_CSS = `
.nd{--g:#064e35;--g2:#0a6b47;--dark:#053d2a;--ink:#123b2c;--muted:#4c5f57;--cream:#f7f4ec;--line:#e2e7dc;--gold:#c9a227;color:var(--ink);background:#fff;font-family:Montserrat,system-ui,sans-serif}
.nd *{box-sizing:border-box;min-width:0}
.nd img{max-width:100%;display:block}
.nd h1,.nd h2,.nd h3,.nd .serif{font-family:Marcellus,Georgia,serif;font-weight:400;color:var(--g);overflow-wrap:break-word}
.nd .wrap{max-width:1240px;width:calc(100% - 48px);margin:0 auto}
.nd a{text-decoration:none}
.nd .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 26px;border-radius:8px;font-weight:700;font-size:.98rem;border:1.5px solid var(--g);cursor:pointer;transition:.2s;text-align:center}
.nd .btn-solid{background:var(--g);color:#fff}.nd .btn-solid:hover{background:var(--g2)}
.nd .btn-outline{background:transparent;color:var(--g)}.nd .btn-outline:hover{background:#e9f2e7}
.nd .btn-gold{background:#e8c877;border-color:#e8c877;color:#123b2c}
.nd .btn-wa{background:transparent;border-color:#fff;color:#fff}
.nd .eyebrow{display:flex;align-items:center;gap:10px;font-weight:600;font-size:.95rem;color:var(--ink)}
.nd .eyebrow:before{content:"";width:3px;height:22px;background:var(--gold)}
.nd .gold-rule{width:64px;height:3px;background:var(--gold);margin:14px 0}
.nd section{padding:64px 0}
.nd .sec-head{text-align:center;max-width:900px;margin:0 auto 36px}
.nd .sec-head h2{font-size:2.5rem;margin:0}
.nd .sec-head .gold-rule{margin:14px auto}
.nd .sec-head p{font-size:1.06rem;line-height:1.6;margin:0}
/* header (same as homepage hp-head) */
.nd-head{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:50}
.nd-head .wrap{display:flex;align-items:center;gap:28px;padding:12px 0}
.nd-logo{line-height:1;color:var(--g)}
.nd-logo b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:2rem;letter-spacing:2px;display:block}
.nd-logo span{display:flex;align-items:center;gap:8px;font-size:.68rem;letter-spacing:4px;font-weight:600;margin-top:3px}
.nd-logo span:before,.nd-logo span:after{content:"";height:1px;width:26px;background:var(--gold)}
.nd-nav{margin-left:auto;display:flex;align-items:center;gap:30px}
.nd-nav a{color:#1d2b24;font-weight:600;font-size:.98rem;padding:6px 0}
.nd-nav a.active{border-bottom:3px solid var(--gold)}
.nd-nav a:hover{color:var(--g2)}
.nd-nav .btn{padding:11px 24px}
.nd-burger{display:none;margin-left:auto;background:none;border:1.5px solid var(--g);border-radius:8px;color:var(--g);font-size:1.2rem;padding:6px 12px;cursor:pointer}
/* hero + crumbs */
.nd-hero{background:linear-gradient(100deg,#f3f6ee 55%,#eef4ea);padding:56px 0 64px}
.nd-hero h1{font-size:3rem;line-height:1.15;margin:16px 0 0;max-width:900px}
.nd-hero .lead{font-size:1.12rem;line-height:1.65;max-width:820px}
.nd-hero-btns{display:flex;gap:16px;flex-wrap:wrap;margin-top:22px}
.nd-crumb{font-size:.92rem;color:var(--muted);margin:0 0 8px}
.nd-crumb a{color:var(--g);font-weight:600}
.nd-stats{background:var(--dark);color:#fff}
.nd-stats .wrap{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:26px 0}
.nd-stat{text-align:center;padding:4px 12px}
.nd-stat+.nd-stat{border-left:1px solid rgba(255,255,255,.35)}
.nd-stat b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:2.1rem;display:block}
.nd-stat span{font-size:.95rem}
/* search + cards (same as homepage hp-card) */
.nd-search{display:grid;grid-template-columns:minmax(0,1fr) 220px 220px;gap:16px;margin-bottom:20px}
.nd-search input,.nd-search select{width:100%;padding:15px 16px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;font-size:1rem;background:#fff;color:var(--ink)}
.nd-count{color:var(--muted);margin:0 0 22px;font-weight:600}
.nd-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.nd-grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.nd-card{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column;box-shadow:0 4px 18px rgba(6,78,53,.06)}
.nd-card-img{position:relative}
.nd-card-img img{width:100%;height:188px;object-fit:cover}
.nd-badge{position:absolute;top:12px;left:12px;background:#eef6e9;color:var(--g);border-radius:999px;padding:5px 14px;font-size:.82rem;font-weight:700}
.nd-card-body{padding:18px;display:flex;flex-direction:column;gap:8px;flex:1}
.nd-card-body h3{font-size:1.45rem;margin:0;line-height:1.2}
.nd-card-meta{color:#33463c;font-size:.98rem}
.nd-card-body p{margin:0;line-height:1.6;color:#33463c}
.nd-card-price{border-top:1px solid #e7ddba;padding-top:12px;margin-top:auto}
.nd-card-price a{font-family:Marcellus,Georgia,serif;font-size:1.25rem;color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.nd-card .btn{width:100%;margin-top:12px}
.nd-empty{border:2px dashed #cbd5cf;border-radius:14px;padding:36px;text-align:center;color:var(--muted)}
.nd-cream{background:var(--cream)}
/* prose (blog/about/contact body) */
.nd-prose{max-width:860px;margin:0 auto;font-size:1.06rem;line-height:1.75}
.nd-prose h2{font-size:2rem;margin:36px 0 12px}
.nd-prose h3{font-size:1.5rem;margin:28px 0 10px}
.nd-prose a{color:var(--g2);font-weight:600;text-decoration:underline;text-underline-offset:3px}
.nd-prose img{border-radius:14px;margin:18px auto}
.nd-prose table{width:100%;border-collapse:collapse;margin:18px 0;font-size:.98rem}
.nd-prose th,.nd-prose td{border:1px solid var(--line);padding:10px 12px;text-align:left}
.nd-prose th{background:#eef6e9;color:var(--g)}
.nd-cover{border-radius:16px;width:100%;height:460px;object-fit:cover;margin:24px 0}
.nd-faq{max-width:860px;margin:0 auto}
.nd-faq-item{border:1px solid var(--line);border-radius:12px;padding:20px 22px;margin-bottom:14px;background:#fff}
.nd-faq-item h3{margin:0 0 8px;font-size:1.3rem}
.nd-faq-item p{margin:0;line-height:1.65;color:#33463c}
/* enquire */
.nd-enquire-grid{display:grid;grid-template-columns:minmax(0,45fr) minmax(0,55fr);gap:56px;align-items:start}
.nd-enquire-copy h2{font-size:2.5rem;margin:0}
.nd-enquire-copy p{font-size:1.06rem;line-height:1.65}
.nd-checks{list-style:none;padding:0;margin:20px 0;display:grid;gap:12px;font-weight:600}
.nd-checks i{color:var(--gold);font-style:normal;margin-right:8px}
.nd-form-card{border:1px solid var(--line);border-radius:16px;padding:28px;background:#fff;box-shadow:0 8px 28px rgba(6,78,53,.08)}
.nd-form-card h2{font-size:1.9rem;margin:0}
.nd .enquiry-form{display:grid;gap:14px;margin-top:16px}
.nd .enquiry-form label{display:grid;gap:6px;font-weight:600;font-size:.95rem}
.nd .enquiry-form input,.nd .enquiry-form select,.nd .enquiry-form textarea{width:100%;padding:13px 14px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;font-size:1rem;background:#fff;color:var(--ink)}
.nd .enquiry-form button[type=submit]{background:var(--g);color:#fff;border:1.5px solid var(--g);border-radius:8px;padding:14px 26px;font:inherit;font-weight:700;cursor:pointer}
.nd .enquiry-form button[type=submit]:hover{background:var(--g2)}
.nd .enquiry-form .consent,.nd .enquiry-form label:has(input[type=checkbox]){display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:.92rem}
.nd .enquiry-form input[type=checkbox]{width:auto;margin-top:3px}
/* footer (same as homepage hp-foot) */
.nd-foot{background:var(--dark);color:#e8efe9;padding:0 0 34px}
.nd-cta{display:flex;align-items:center;gap:32px;flex-wrap:wrap;padding:40px 0 8px}
.nd-cta h2{color:#fff;font-size:2.2rem;margin:0}
.nd-cta p{margin:8px 0 0;font-size:1.05rem}
.nd-cta-btns{margin-left:auto;display:flex;gap:14px;flex-wrap:wrap}
.nd-foot-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);gap:40px;padding:44px 0 30px}
.nd-foot h3{color:#fff;font-size:1.7rem;margin:0 0 6px}
.nd-foot h4{font-family:Marcellus,Georgia,serif;font-weight:400;color:#fff;font-size:1.35rem;margin:0 0 8px}
.nd-foot .gold-rule{margin:10px 0 16px}
.nd-foot ul{list-style:none;padding:0;margin:0;display:grid;gap:11px}
.nd-foot a{color:#e8efe9}
.nd-foot a:hover{color:#e8c877}
.nd-foot .gold-link{color:#e8c877;font-weight:700}
.nd-foot-brand p{line-height:1.65}
.nd-foot-brand .cp{color:#e8c877;font-style:italic;font-family:Marcellus,Georgia,serif;font-size:1.15rem}
.nd-disclaimer{border-top:1px solid rgba(255,255,255,.25);padding-top:20px;line-height:1.65;font-size:.95rem}
.nd-legal{display:flex;gap:16px;flex-wrap:wrap;justify-content:space-between;margin-top:16px;font-size:.95rem}
.nd-legal .ext{display:flex;gap:12px;flex-wrap:wrap}
.nd-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--dark);color:#fff;padding:14px 22px;border-radius:10px;z-index:99;box-shadow:0 10px 30px rgba(0,0,0,.25);max-width:calc(100vw - 32px);text-align:center}
@media(max-width:1100px){.nd-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.nd-nav{gap:20px}}
@media(max-width:900px){
 .nd-head{position:relative}
 .nd-burger{display:block}
 .nd-nav{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;flex-direction:column;align-items:flex-start;padding:16px 24px 22px;border-bottom:1px solid var(--line);gap:14px}
 .nd-nav.open{display:flex}
 .nd-grid,.nd-grid-3{grid-template-columns:repeat(2,minmax(0,1fr))}
 .nd-enquire-grid{grid-template-columns:minmax(0,1fr);gap:32px}
 .nd-foot-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .nd-hero h1{font-size:2.3rem}
 .nd-stats .wrap{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 0}
 .nd-search{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:640px){
 .nd .wrap{width:calc(100% - 32px)}
 .nd section{padding:44px 0}
 .nd-grid,.nd-grid-3{grid-template-columns:minmax(0,1fr)}
 .nd-foot-grid{grid-template-columns:minmax(0,1fr)}
 .nd-cover{height:260px}
 .nd-sec-head h2,.nd-enquire-copy h2{font-size:2rem}
 .nd-cta-btns{margin-left:0}
}
`;

export function NdCrumbs({ items }) {
  return (
    <nav className="nd-crumb" aria-label="Breadcrumb">
      {items.map(([label, url], i) => (
        <span key={i}>
          {i > 0 ? " › " : ""}
          {url ? <a href={url}>{label}</a> : <strong>{label}</strong>}
        </span>
      ))}
    </nav>
  );
}

export function NewHeader({ active = "" }) {
  const [navOpen, setNavOpen] = useState(false);
  const links = [
    ["Home", "/"], ["Projects", "/projects.html"], ["Noida", "/areas/noida.html"],
    ["Greater Noida", "/areas/greater-noida.html"], ["Yamuna Expressway", "/areas/yamuna-expressway.html"],
    ["Blogs", "/blogs.html"], ["Contact", "/contact.html"],
  ];
  return (
    <header className="nd-head">
      <div className="wrap">
        <a className="nd-logo" href="/" aria-label="Eldeco Property Guide — Home">
          <b>ELDECO</b>
          <span>PROPERTY GUIDE</span>
        </a>
        <button className="nd-burger" aria-label="Open menu" aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}>☰</button>
        <nav className={`nd-nav${navOpen ? " open" : ""}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} className={active === label ? "active" : undefined}>{label}</a>
          ))}
          <a className="btn btn-solid" href="#enquire">Enquire Now</a>
        </nav>
      </div>
    </header>
  );
}

function NdToast() {
  const [msg, setMsg] = useState("");
  const timer = useRef(null);
  useEffect(() => {
    const onToast = (e) => {
      setMsg(e.detail || "");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMsg(""), 4200);
    };
    window.addEventListener("app-toast", onToast);
    return () => window.removeEventListener("app-toast", onToast);
  }, []);
  return msg ? <div className="nd-toast" role="status" aria-live="polite">{msg}</div> : null;
}

export function NewFooter({ hidePopup = false }) {
  return (
    <>
      <footer className="nd-foot">
        <div className="wrap">
          <div className="nd-cta">
            <div>
              <h2>Looking for your next home?</h2>
              <p>Get project details, pricing and site visit assistance.</p>
            </div>
            <div className="nd-cta-btns">
              <a className="btn btn-gold" href={`tel:+91${PHONE}`}>📞 Call +91 87997 56026</a>
              <a className="btn btn-wa" href={wa("Hi, I am interested in Eldeco projects. Please share details.")} target="_blank" rel="noopener">WhatsApp Us</a>
            </div>
          </div>
          <div className="nd-foot-grid">
            <div className="nd-foot-brand">
              <h3>Eldeco Property Guide</h3>
              <div className="cp">Authorized Channel Partner</div>
              <div className="gold-rule"></div>
              <p>Explore Eldeco residential projects across Noida, Greater Noida and Yamuna Expressway.</p>
              <p><strong>Call / WhatsApp: <a href={`tel:+91${PHONE}`}>+91 87997 56026</a></strong></p>
            </div>
            <div>
              <h4>Featured Projects</h4>
              <div className="gold-rule"></div>
              <ul>
                {["eldeco-live-by-the-greens", "eldeco-la-vida-bella", "eldeco-7-peaks-residences", "eldeco-quintessence", "eldeco-echoes-of-eden", "eldeco-whispers-of-wonder", "eldeco-ballads-of-bliss"].map((s) => (
                  <li key={s}><a href={`/projects/${s}.html`}>{bySlug[s].name}</a></li>
                ))}
                <li><a className="gold-link" href="/projects.html">View All 23 Projects →</a></li>
              </ul>
            </div>
            <div>
              <h4>Explore by Location</h4>
              <div className="gold-rule"></div>
              <ul>
                <li><a href="/areas/noida.html">Projects in Noida</a></li>
                <li><a href="/areas/greater-noida.html">Projects in Greater Noida</a></li>
                <li><a href="/areas/yamuna-expressway.html">Projects on Yamuna Expressway</a></li>
                <li><a href="/eldeco-new-launch-projects-in-greater-noida.html">New Launch Projects</a></li>
                <li><a href="/commercial-projects.html">Commercial Projects</a></li>
              </ul>
              <h4 style={{ marginTop: 26 }}>Quick Links</h4>
              <div className="gold-rule"></div>
              <ul>
                <li><a href="/about.html">About Eldeco Group</a></li>
                <li><a href="/blogs.html">Blogs</a></li>
                <li><a href="/contact.html">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4>Find Your Home</h4>
              <div className="gold-rule"></div>
              <ul>
                <li><a href="/2-bhk-flats-in-noida.html">2 BHK Flats in Noida</a></li>
                <li><a href="/3-bhk-flats-in-noida.html">3 BHK Flats in Noida</a></li>
                <li><a href="/3-bhk-flats-in-greater-noida.html">3 BHK Flats in Greater Noida</a></li>
                <li><a href="/4-bhk-flats-in-noida.html">4 BHK Flats in Noida</a></li>
                <li><a href="/4-bhk-flats-in-greater-noida.html">4 BHK Flats in Greater Noida</a></li>
                <li><a href="/residential-projects-in-noida.html">Residential Projects in Noida</a></li>
              </ul>
            </div>
          </div>
          <p className="nd-disclaimer">
            <strong>Disclaimer:</strong> eldecogrp.com is operated by an authorized channel partner and is not the official Eldeco Group website. Project details, prices, availability and images are for reference and should be independently verified before purchase.
          </p>
          <div className="nd-legal">
            <span>© 2026 eldecogrp.com</span>
            <span className="ext">
              <a href="https://www.eldecogroup.com/" target="_blank" rel="noopener">Official Developer Website ↗</a>
              <span>|</span>
              <a href="https://www.up-rera.in/" target="_blank" rel="noopener">Verify UP RERA ↗</a>
            </span>
          </div>
        </div>
      </footer>
      <NdToast />
      {!hidePopup && <LeadPopup />}
    </>
  );
}

// Wrapper: new-design page shell with header/footer.
export function NdPage({ active = "", hidePopup = false, children }) {
  return (
    <div className="nd">
      <style>{ND_CSS}</style>
      <NewHeader active={active} />
      <main>{children}</main>
      <NewFooter hidePopup={hidePopup} />
    </div>
  );
}
