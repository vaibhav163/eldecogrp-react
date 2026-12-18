import React, { useEffect, useRef, useState } from "react";
import { PROJECTS } from "../data/projects.js";
import { PHONE, WA } from "../config.js";
import { enquiryWhatsAppUrl, sendEnquiryEmail, showToast, trackConversion } from "../lib/site.js";

// Eldeco Live By The Greens project page — coded sections from the owner's
// 11 reference images (18 Dec 2026), preview only. Photos cropped from the
// reference photo areas; similar-project cards use official hero images.
// New header/footer apply to this page only in this preview.

const bySlug = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
const P = bySlug["eldeco-live-by-the-greens"];
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const IMG = "/assets/images/live-greens";

export const LG_FAQS = [
  { q: "What is the price of Eldeco Live By The Greens?", a: "Prices are available on request and vary by unit, floor, phase and availability. Call or WhatsApp +91 8799756026 to request the latest cost sheet before booking." },
  { q: "Where is Eldeco Live By The Greens located?", a: "Eldeco Live By The Greens is in Sector 150, Noida — the Sports City area. Nearby landmarks listed for the project include RPS International School (4 km), Sector 148 Metro Station on the Aqua Line (3–4 km) and the Noida–Greater Noida Expressway (4–5 km). Distances are approximate; verify routes before travel." },
  { q: "What 2 BHK and 3 BHK configurations are offered?", a: "The project offers 2 & 3 BHK apartments in Sector 150, Noida. Floor plans are shared on WhatsApp on enquiry — message +91 8799756026 for layouts and current availability." },
  { q: "What is the phase-wise possession status?", a: "Eldeco Live By The Greens is an ongoing, phase-wise development. Registration, construction progress and possession details differ by phase — confirm the status of your selected phase on enquiry and on the UP RERA portal before booking." },
  { q: "How can I check the RERA registration details?", a: `The project is registered with UP RERA phase-wise: ${P.rera}. Please verify the registration and possession details independently at up-rera.in before booking.` },
  { q: "What amenities are available at the project?", a: "Amenities listed for the project include a clubhouse, cricket pitch, gym, swimming pool, half basketball court, jogging track, lawn tennis court and grass sloped seating. Availability and completion may vary by phase." },
  { q: "How can I get the floor plans and brochure?", a: "Use the Get Floor Plans on WhatsApp or Request Brochure buttons on this page, or call +91 8799756026 — floor plans, the master plan and the brochure are shared on enquiry." },
  { q: "How can I book a site visit?", a: "Fill the Book Your Site Visit form on this page with your preferred date, or call/WhatsApp +91 8799756026, and our team will arrange and accompany your visit to Sector 150, Noida. Visit appointments and unit availability are subject to confirmation." },
];

const CSS = `
.lg{--g:#064e35;--g2:#0a6b47;--dark:#053d2a;--ink:#123b2c;--muted:#4c5f57;--cream:#f7f4ec;--line:#e2e7dc;--gold:#c9a227;color:var(--ink);background:#fff;font-family:Montserrat,system-ui,sans-serif}
.lg *{box-sizing:border-box;min-width:0}
.lg img{max-width:100%;display:block}
.lg h1,.lg h2,.lg h3,.lg .serif{font-family:Marcellus,Georgia,serif;font-weight:400;color:var(--g);overflow-wrap:break-word}
.lg .wrap{max-width:1240px;width:calc(100% - 48px);margin:0 auto}
.lg a{text-decoration:none}
.lg section{padding:64px 0;scroll-margin-top:130px}
.lg .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 26px;border-radius:8px;font-weight:700;font-size:.98rem;border:1.5px solid var(--g);cursor:pointer;text-align:center;background:#fff;color:var(--g)}
.lg .btn-solid{background:var(--g);color:#fff}.lg .btn-solid:hover{background:var(--g2)}
.lg .btn-gold{background:#e8c877;border-color:#e8c877;color:#123b2c}
.lg .btn-wa{background:transparent;border-color:#fff;color:#fff}
.lg .gold-rule{width:64px;height:3px;background:var(--gold);margin:14px 0}
.lg .sec-head{text-align:center;max-width:960px;margin:0 auto 36px}
.lg .sec-head h2{font-size:2.45rem;margin:0}
.lg .sec-head .gold-rule{margin:14px auto}
.lg .sec-head p{font-size:1.05rem;line-height:1.6;margin:0}
.lg .note{text-align:center;color:var(--muted);font-style:italic;margin-top:20px}
/* header */
.lg-head{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:60}
.lg-head .wrap{display:flex;align-items:center;gap:28px;padding:12px 0}
.lg-logo{line-height:1;color:var(--g)}
.lg-logo b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.45rem;letter-spacing:1px;display:block;white-space:nowrap}
.lg-logo span{display:flex;align-items:center;gap:8px;font-size:.66rem;letter-spacing:3px;font-weight:600;margin-top:3px}
.lg-logo span:before,.lg-logo span:after{content:"";height:1px;width:24px;background:var(--gold)}
.lg-nav{margin-left:auto;display:flex;align-items:center;gap:24px}
.lg-nav a{color:#1d2b24;font-weight:600;font-size:.95rem;padding:6px 0;white-space:nowrap}
.lg-nav a:hover{color:var(--g2)}
.lg-nav .btn{padding:11px 24px}
.lg-burger{display:none;margin-left:auto;background:none;border:1.5px solid var(--g);border-radius:8px;color:var(--g);font-size:1.2rem;padding:6px 12px;cursor:pointer}
/* hero */
.lg-hero{background:linear-gradient(100deg,#f3f6ee 55%,#eef4ea);padding:0;overflow:hidden}
.lg-hero-grid{display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr)}
.lg-hero-copy{padding:56px 24px 48px max(24px,calc((100vw - 1240px)/2));display:flex;flex-direction:column;justify-content:center}
.lg-loc{font-size:1.05rem;font-weight:600;display:flex;gap:8px;align-items:center}
.lg-hero-copy h1{font-size:3.4rem;line-height:1.12;margin:16px 0 0}
.lg-hero-copy p{font-size:1.1rem;line-height:1.6;max-width:500px}
.lg-price{font-family:Marcellus,Georgia,serif;font-size:1.7rem;color:#b98a1c;margin:8px 0 18px}
.lg-price a{color:#b98a1c;text-decoration:underline;text-underline-offset:4px}
.lg-hero-btns{display:flex;gap:16px;flex-wrap:wrap}
.lg-call{margin-top:22px;font-size:1.35rem;font-weight:800;color:var(--ink)}
.lg-hero-photo{position:relative}
.lg-hero-photo img{width:100%;height:100%;min-height:500px;object-fit:cover}
.lg-illus{position:absolute;right:12px;bottom:12px;background:rgba(20,40,30,.72);color:#fff;font-size:.78rem;font-style:italic;padding:4px 10px;border-radius:4px;z-index:2}
.lg-strip{background:var(--dark);color:#fff}
.lg-strip .wrap{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:20px 0}
.lg-strip-item{display:flex;gap:12px;align-items:center;justify-content:center;padding:4px 10px;font-size:1rem}
.lg-strip-item+.lg-strip-item{border-left:1px solid rgba(255,255,255,.35)}
.lg-strip-item b{font-size:1.08rem}
.lg-strip-item span{opacity:.85}
.lg-strip-item svg{flex:none}
/* subnav */
.lg-subnav{position:sticky;top:76px;z-index:55;background:#fff;border-bottom:1px solid var(--line);box-shadow:0 4px 14px rgba(6,78,53,.06)}
.lg-subnav .wrap{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
.lg-subnav a{padding:16px 18px;color:#1d2b24;font-weight:600;white-space:nowrap;border-bottom:3px solid transparent;flex:0 0 auto}
.lg-subnav a.active{color:var(--g);border-bottom-color:var(--gold)}
/* overview */
.lg-ov{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:44px;align-items:start}
.lg-ov h2{font-size:2.6rem;margin:0;line-height:1.18}
.lg-ov p{font-size:1.06rem;line-height:1.65}
.lg-glance{border:1px solid var(--line);border-radius:12px;overflow:hidden;margin-top:26px}
.lg-glance h3{background:var(--dark);color:#fff;margin:0;padding:14px 20px;font-size:1.4rem}
.lg-glance table{width:100%;border-collapse:collapse}
.lg-glance th,.lg-glance td{padding:13px 20px;text-align:left;font-size:1rem;border-top:1px solid var(--line)}
.lg-glance th{background:#f1f4ea;width:38%;color:var(--g)}
.lg-rera{display:flex;gap:16px;border:1.5px solid #e7ddba;background:#fbf8ef;border-radius:12px;padding:18px 20px;margin-top:22px;align-items:flex-start}
.lg-rera b{color:var(--g);font-size:1.1rem}
.lg-rera p{margin:4px 0 0;font-size:.98rem}
.lg-rera a{color:var(--g2);font-weight:700;text-decoration:underline}
/* form card */
.lg-formcard{border:1px solid var(--line);border-top:5px solid var(--g);border-radius:14px;padding:28px;box-shadow:0 10px 34px rgba(6,78,53,.10);background:#fff;position:sticky;top:140px}
.lg-formcard h3{font-size:1.9rem;margin:0}
.lg-formcard .sub{color:var(--muted);margin:8px 0 18px}
.lg-form label{display:block;font-weight:700;font-size:.95rem;margin-bottom:14px;color:var(--ink)}
.lg-form input,.lg-form select{width:100%;margin-top:6px;padding:13px 14px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;font-size:1rem;background:#fff;color:var(--ink)}
.lg-form .consent{display:flex;gap:10px;font-weight:500;align-items:flex-start}
.lg-form .consent input{width:auto;margin-top:3px}
.lg-form .btn{width:100%;margin-top:6px}
.lg-form .wa-btn{width:100%;margin-top:12px}
.lg-form .fine{text-align:center;color:var(--muted);font-style:italic;font-size:.9rem;margin:14px 0 0}
/* highlights */
.lg-cream{background:var(--cream)}
.lg-hl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:26px;align-items:stretch}
.lg-photo{position:relative;border-radius:14px;overflow:hidden}
.lg-photo img{width:100%;height:100%;object-fit:cover}
.lg-hl-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}
.lg-hl-item{padding:26px 24px;border-left:1px solid var(--line);border-top:1px solid var(--line)}
.lg-hl-item:nth-child(-n+3){border-top:none}
.lg-hl-item:nth-child(3n+1){border-left:none}
.lg-hl-item h3{font-size:1.35rem;margin:12px 0 8px;line-height:1.25}
.lg-hl-item p{margin:0;line-height:1.55;color:#33463c}
/* amenities */
.lg-amen{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) minmax(0,.85fr);grid-template-rows:1fr 1fr;gap:14px}
.lg-amen .big{grid-row:span 2}
.lg-amen figure{position:relative;margin:0;border-radius:12px;overflow:hidden}
.lg-amen img{width:100%;height:100%;object-fit:cover}
.lg-amen .big img{height:460px}
.lg-amen figcaption{position:absolute;left:0;bottom:18px;background:var(--dark);color:#fff;font-family:Marcellus,Georgia,serif;font-size:1.15rem;padding:7px 18px;z-index:2}
.lg-amen-strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));background:#fff;border:1px solid var(--line);border-radius:14px;margin-top:26px;padding:22px 0}
.lg-amen-strip div{display:flex;gap:14px;align-items:center;justify-content:center;font-weight:700;font-size:1.05rem;padding:4px 12px;text-align:center}
.lg-amen-strip div+div{border-left:1px solid var(--line)}
/* floor plans */
.lg-tabs{display:flex;justify-content:center;gap:0;margin-bottom:30px;flex-wrap:wrap}
.lg-tabs button{padding:14px 34px;font:inherit;font-weight:700;font-size:1rem;background:#fff;border:1.5px solid #c8d2c6;color:var(--ink);cursor:pointer}
.lg-tabs button:first-child{border-radius:10px 0 0 10px}
.lg-tabs button:last-child{border-radius:0 10px 10px 0}
.lg-tabs button.active{background:var(--dark);color:#fff;border-color:var(--dark)}
.lg-fp{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:0;border:1.5px solid #e7ddba;border-radius:16px;overflow:hidden;background:#fff}
.lg-fp-img{padding:22px;background:#fbfbf7;display:flex;align-items:center;justify-content:center}
.lg-fp-img img{max-height:520px;width:auto;max-width:100%;object-fit:contain}
.lg-fp-req{padding:36px;display:flex;flex-direction:column;justify-content:center;text-align:center;align-items:center;background:#fdfcf8}
.lg-fp-req h3{font-size:1.8rem;margin:14px 0 6px}
.lg-fp-req p{color:var(--muted);line-height:1.6}
.lg-fp-side{padding:34px;border-left:1px solid var(--line)}
.lg-fp-side h3{font-size:1.75rem;margin:0}
.lg-fp-side p{line-height:1.6;color:#33463c}
.lg-fp-row{display:flex;justify-content:space-between;gap:14px;align-items:center;border:1px solid var(--line);border-radius:10px;padding:15px 18px;margin-bottom:14px;font-weight:700}
.lg-fp-row a{color:var(--g2);text-decoration:underline;white-space:nowrap}
.lg-fp-side .btn{width:100%;margin-bottom:12px}
.lg-fp-side .fine{font-style:italic;color:var(--muted);font-size:.92rem}
/* price */
.lg-price-grid{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:26px;align-items:stretch}
.lg-ptable{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff}
.lg-ptable table{width:100%;border-collapse:collapse}
.lg-ptable th{background:var(--dark);color:#fff;font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.25rem;padding:16px 20px;text-align:left}
.lg-ptable td{padding:20px;border-top:1px solid var(--line);font-size:1.05rem}
.lg-ptable td:first-child{font-weight:700}
.lg-ptable .get{border:1.5px solid var(--gold);color:#9a7414;border-radius:8px;padding:10px 18px;font-weight:700;display:inline-block;white-space:nowrap}
.lg-ptable .foot{padding:16px 20px;border-top:1px solid var(--line);color:#33463c}
.lg-cost{background:var(--dark);color:#fff;border-radius:14px;padding:30px}
.lg-cost h3{color:#fff;font-size:1.65rem;margin:0 0 18px;line-height:1.3}
.lg-cost ul{list-style:none;margin:0 0 22px;padding:0;display:grid;gap:14px;font-size:1.02rem}
.lg-cost li{display:flex;gap:12px;align-items:center}
.lg-cost li i{font-style:normal;background:#e8c877;color:#123b2c;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-weight:800;flex:none}
.lg-cost .btn{width:100%}
.lg-cost .fine{font-style:italic;opacity:.85;margin:14px 0 0}
.lg-check{display:flex;gap:26px;align-items:center;flex-wrap:wrap;background:#fff;border:1px solid var(--line);border-radius:14px;padding:22px 28px;margin-top:26px}
.lg-check h3{font-size:1.5rem;margin:0}
.lg-check div{display:flex;gap:12px;align-items:center;font-weight:700}
.lg-check div+div{border-left:1px solid var(--line);padding-left:26px}
/* location */
.lg-loc-sec{padding:0}
.lg-loc-head{background:var(--dark);color:#fff;text-align:center;padding:52px 24px 44px}
.lg-loc-head h2{color:#fff;font-size:2.7rem;margin:0}
.lg-loc-head .sub{color:#e8c877;font-family:Marcellus,Georgia,serif;font-size:1.35rem;font-style:italic;margin:12px 0}
.lg-loc-head p{margin:0;font-size:1.05rem}
.lg-loc-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:30px;padding:44px 0 20px;align-items:start}
.lg-loc-photo img{height:400px;width:100%;object-fit:cover}
.lg-loc-photo .btn{width:100%;margin-top:18px;padding:16px}
.lg-land{border:1px solid var(--line);border-radius:14px;padding:28px;background:#fff}
.lg-land h3{font-size:1.8rem;margin:0 0 10px}
.lg-land-row{display:flex;gap:16px;align-items:center;padding:15px 0;border-top:1px solid var(--line);font-size:1.03rem}
.lg-land-row svg{flex:none}
.lg-land-row b{margin-left:auto;white-space:nowrap;border-left:1px solid var(--line);padding-left:18px}
.lg-land .fine{font-style:italic;color:var(--muted);margin:14px 0 0}
.lg-visit-band{background:var(--cream);padding:26px 0}
.lg-visit-band .wrap{display:flex;gap:28px;align-items:center;justify-content:center;flex-wrap:wrap}
.lg-visit-band h3{font-size:1.6rem;margin:0}
/* gallery */
.lg-gal-tabs{display:flex;justify-content:center;gap:34px;margin-bottom:28px;flex-wrap:wrap}
.lg-gal-tabs button{background:none;border:none;border-bottom:3px solid transparent;font:inherit;font-weight:700;font-size:1.02rem;padding:10px 22px;cursor:pointer;color:var(--ink)}
.lg-gal-tabs button.active{background:var(--dark);color:#fff;border-radius:8px 8px 0 0;border-bottom-color:var(--gold)}
.lg-gal{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr) minmax(0,.85fr);grid-template-rows:1fr 1fr;gap:14px}
.lg-gal .big{grid-row:span 2}
.lg-gal figure{margin:0;border-radius:12px;overflow:hidden;position:relative}
.lg-gal img{width:100%;height:100%;object-fit:cover}
.lg-gal .big img{height:460px}
.lg-gal-extra{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:14px}
.lg-gal-extra figure{margin:0;border-radius:12px;overflow:hidden}
.lg-gal-extra img{width:100%;height:220px;object-fit:cover}
.lg-status{background:var(--dark);color:#fff;margin-top:44px}
.lg-status .wrap{display:flex;gap:28px;align-items:center;justify-content:space-between;padding:34px 0;flex-wrap:wrap}
.lg-status h3{color:#fff;font-size:2rem;margin:0}
.lg-status p{margin:8px 0 0;font-size:1.02rem}
/* faq */
.lg-faq-grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:30px;align-items:start}
.lg-faq-item{border:1px solid var(--line);border-radius:10px;margin-bottom:12px;background:#fff;overflow:hidden}
.lg-faq-q{width:100%;display:flex;justify-content:space-between;gap:16px;align-items:center;background:#fff;border:none;border-left:4px solid transparent;font:inherit;font-weight:700;font-size:1.06rem;text-align:left;padding:19px 22px;cursor:pointer;color:var(--ink)}
.lg-faq-item.open .lg-faq-q{border-left-color:var(--g);background:#f4f7f0}
.lg-faq-a{padding:0 22px 20px;line-height:1.65;color:#33463c}
.lg-questions{background:var(--dark);color:#fff;border-radius:16px;padding:36px 30px;text-align:center;position:sticky;top:140px}
.lg-questions h3{color:#fff;font-size:2rem;margin:14px 0}
.lg-questions p{line-height:1.65}
.lg-questions .btn{width:100%;margin-top:14px}
.lg-questions .fine{font-style:italic;opacity:.85;margin-top:18px}
/* similar */
.lg-sim{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.lg-card{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column}
.lg-card-img{position:relative}
.lg-card-img img{width:100%;height:188px;object-fit:cover}
.lg-card-body{padding:18px;display:flex;flex-direction:column;gap:8px;flex:1}
.lg-card-body h3{font-size:1.4rem;margin:0;line-height:1.2}
.lg-card-meta{color:#33463c;font-size:.97rem}
.lg-chip{align-self:flex-start;background:#f3e9c8;color:#7a5c10;border-radius:6px;padding:4px 12px;font-size:.85rem;font-weight:700}
.lg-card-price{font-family:Marcellus,Georgia,serif;font-size:1.25rem;margin-top:auto}
.lg-card-price a{color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.lg-card .btn{width:100%;margin-top:10px}
/* site visit */
.lg-visit{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);border-radius:16px;overflow:hidden;border:1px solid var(--line)}
.lg-visit-panel{background:var(--dark);color:#fff;padding:48px 44px}
.lg-visit-panel h2{color:#fff;font-size:2.7rem;margin:0;line-height:1.18}
.lg-visit-panel h3{color:#fff;font-size:1.6rem;margin:26px 0 10px}
.lg-visit-panel p{line-height:1.65;font-size:1.05rem}
.lg-visit-feats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin:34px 0;text-align:center}
.lg-visit-feats div{font-weight:700;line-height:1.45}
.lg-visit-feats div+div{border-left:1px solid rgba(255,255,255,.3)}
.lg-visit-btns{display:flex;gap:16px;flex-wrap:wrap}
.lg-visit-panel .fine{font-style:italic;opacity:.85;margin-top:26px}
.lg-visit-form{padding:44px;background:#fff}
.lg-visit-form h2{font-size:2.3rem;margin:0}
.lg-visit-form .sub{color:var(--muted);margin:8px 0 22px}
/* footer (homepage style) */
.lg-foot{background:var(--dark);color:#fff}
.lg-cta{display:flex;justify-content:space-between;gap:28px;align-items:center;padding:40px 0 30px;border-bottom:1px solid rgba(232,200,119,.5);flex-wrap:wrap}
.lg-cta h2{color:#fff;font-size:2rem;margin:0}
.lg-cta p{margin:8px 0 0}
.lg-cta-btns{display:flex;gap:16px;flex-wrap:wrap}
.lg-foot-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);gap:36px;padding:40px 0}
.lg-foot h3{color:#fff;font-size:1.7rem;margin:0}
.lg-foot h4{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.35rem;margin:0;color:#fff}
.lg-foot .cp{color:#e8c877;font-style:italic;font-size:1.1rem;margin-top:6px}
.lg-foot ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.lg-foot a{color:#fff}
.lg-foot a:hover{color:#e8c877}
.lg-foot .gold-link{color:#e8c877;font-weight:700}
.lg-disclaimer{border-top:1px solid rgba(255,255,255,.35);padding:22px 0;line-height:1.6;margin:0}
.lg-legal{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;padding:0 0 30px}
.lg-legal .ext{display:flex;gap:14px;flex-wrap:wrap}
@media(max-width:1024px){
 .lg-nav{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;flex-direction:column;align-items:flex-start;padding:18px 24px;gap:16px;border-bottom:1px solid var(--line)}
 .lg-nav.open{display:flex}.lg-burger{display:block}
 .lg-hero-grid,.lg-ov,.lg-hl,.lg-fp,.lg-price-grid,.lg-loc-grid,.lg-faq-grid,.lg-visit{grid-template-columns:minmax(0,1fr)}
 .lg-hero-copy{padding:44px 24px}.lg-hero-photo img{min-height:340px}
 .lg-formcard,.lg-questions{position:static}
 .lg-sim{grid-template-columns:repeat(2,minmax(0,1fr))}
 .lg-foot-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .lg-subnav{top:70px}
}
@media(max-width:768px){
 .lg section{padding:44px 0}
 .lg-strip .wrap{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
 .lg-strip-item+.lg-strip-item{border-left:none}
 .lg-hl-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .lg-hl-item{border-left:none}
 .lg-amen,.lg-gal{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:none}
 .lg-amen .big,.lg-gal .big{grid-column:span 2}
 .lg-amen .big img,.lg-gal .big img{height:300px}
 .lg-amen img,.lg-gal img{height:180px}
 .lg-amen-strip{grid-template-columns:minmax(0,1fr);gap:16px}
 .lg-amen-strip div+div{border-left:none}
 .lg-gal-extra{grid-template-columns:repeat(2,minmax(0,1fr))}
 .lg-hero-copy h1{font-size:2.5rem}
 .lg-sec-head h2,.lg-ov h2{font-size:2rem}
 .lg-visit-panel,.lg-visit-form{padding:32px 24px}
 .lg-visit-feats{grid-template-columns:minmax(0,1fr)}
 .lg-visit-feats div+div{border-left:none}
 .lg-ptable{overflow-x:auto}
 .lg-check div+div{border-left:none;padding-left:0}
}
@media(max-width:640px){
 .lg .wrap{width:calc(100% - 32px)}
 .lg-logo b{font-size:1.02rem;letter-spacing:.4px}
 .lg-logo span{font-size:.56rem;letter-spacing:1.6px;gap:6px;white-space:nowrap}
 .lg-logo span:before,.lg-logo span:after{width:14px;flex:none}
 .lg-head .wrap{gap:12px;padding:10px 0}
 .lg-burger{padding:5px 10px;font-size:1.05rem}
 .lg-subnav{top:62px}
 .lg-subnav .wrap{gap:2px}
 .lg-subnav a{padding:13px 11px;font-size:.92rem}
 .lg section{scroll-margin-top:118px}
 .lg-hero-copy{padding:34px 18px}
 .lg-hero-copy h1{font-size:2.05rem}
 .lg-hero-copy p{font-size:1rem}
 .lg-price{font-size:1.45rem}
 .lg-call{font-size:1.15rem}
 .lg .btn{padding:12px 18px;font-size:.94rem}
 .lg-strip-item{font-size:.9rem;justify-content:flex-start}
 .lg-sec-head h2,.lg-ov h2{font-size:1.8rem;line-height:1.25}
 .lg-formcard{padding:20px}
 .lg-glance th,.lg-glance td{padding:11px 12px;font-size:.92rem}
 .lg-rera{padding:14px;gap:10px}
 .lg-hl-item{padding:18px 14px}
 .lg-hl-item h3{font-size:1.12rem}
 .lg-hl-item p{font-size:.93rem}
 .lg-amen figcaption{font-size:.98rem;padding:6px 12px}
 .lg-tabs button{padding:11px 12px;font-size:.92rem}
 .lg-fp-side{padding:22px 18px;border-left:none}
 .lg-fp-side h3{font-size:1.45rem}
 .lg-fp-row{flex-direction:column;align-items:flex-start;gap:5px;padding:13px 15px;font-size:.96rem}
 .lg-fp-row a{white-space:normal;font-size:.94rem}
 .lg-fp-req{padding:26px 18px}
 .lg-ptable{overflow:hidden}
 .lg-ptable th{font-size:.98rem;padding:12px 10px}
 .lg-ptable td{padding:13px 10px;font-size:.94rem}
 .lg-ptable .get{padding:8px 9px;font-size:.86rem;white-space:normal;text-align:center;line-height:1.3}
 .lg-ptable .foot{padding:13px 12px;font-size:.92rem}
 .lg-cost{padding:22px 18px}
 .lg-check{padding:18px;gap:14px}
 .lg-loc-head{padding:38px 16px 32px}
 .lg-loc-head h2{font-size:2rem}
 .lg-land{padding:20px 16px}
 .lg-land-row{font-size:.94rem;gap:10px}
 .lg-land-row b{padding-left:10px}
 .lg-gal-tabs{gap:6px}
 .lg-gal-tabs button{padding:9px 12px;font-size:.94rem}
 .lg-faq-q{padding:16px;font-size:.98rem}
 .lg-questions{padding:26px 18px}
 .lg-visit-panel,.lg-visit-form{padding:28px 18px}
 .lg-visit-panel h2{font-size:2rem}
 .lg-status h3{font-size:1.6rem}
}
@media(max-width:520px){
 .lg-sim,.lg-foot-grid{grid-template-columns:minmax(0,1fr)}
 .lg-card-img img{height:210px}
 .lg-tabs button{padding:12px 16px}
 .lg-logo b{font-size:1.25rem}
}
`;
export const LG_CSS = CSS;

const I = {
  pin: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="2"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>,
  building: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.7"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h3a1 1 0 0 1 1 1v11M2 21h20M8 7h2m-2 4h2m-2 4h2m4-8h0m0 4h0m0 4h0"/></svg>,
  helmet: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.7"><path d="M4 16a8 8 0 0 1 6-7.8V5h4v3.2A8 8 0 0 1 20 16M2 16h20v3H2z"/></svg>,
  coins: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.7"><ellipse cx="9" cy="6" rx="6" ry="3"/><path d="M3 6v6c0 1.7 2.7 3 6 3s6-1.3 6-3V6M15 12c3.3 0 6 1.3 6 3s-2.7 3-6 3"/></svg>,
  doc: <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.6"><path d="M6 2h9l5 5v15H6zM14 2v6h6M9 13h6m-6 4h6"/></svg>,
  tree: <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.5"><path d="M12 3a5 5 0 0 1 5 5c2 .6 3 2 3 4a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5c0-2 1-3.4 3-4a5 5 0 0 1 5-5zM12 17v4"/></svg>,
  bat: <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.5"><path d="M14 3l7 7-8.5 8.5a2.1 2.1 0 0 1-3-3L14 3zM5 19l-2 2"/></svg>,
  club: <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.5"><path d="M3 21h18M5 21V10l7-6 7 6v11M10 21v-6h4v6"/></svg>,
  layers: <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.5"><path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/></svg>,
  cap: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.6"><path d="M2 9l10-5 10 5-10 5L2 9zM6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/></svg>,
  train: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.6"><rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 11h14M8 20l2-4m6 4l-2-4"/></svg>,
  road: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.6"><path d="M5 21L10 3m9 18L14 3M12 6v3m0 4v3m0 4v1"/></svg>,
  plane: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.6"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>,
  ball: <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>,
  run: <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.6"><circle cx="14" cy="4" r="2"/><path d="M13 8l-3 4 3 3v6M10 12l-4 2M13 15l4 2 1 4M13 8l4 2 3 1"/></svg>,
  steps: <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.6"><path d="M3 20h18M5 20v-4h14v4M8 16v-4h8v4M11 12V8h2v4"/></svg>,
  tag: <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#e8c877" strokeWidth="1.5"><path d="M20 12l-8 8-9-9V4h7l10 8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>,
  book: <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#e8c877" strokeWidth="1.5"><path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2v14"/></svg>,
  cal: <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#e8c877" strokeWidth="1.5"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/></svg>,
};
export const LG_ICONS = I;

function LeadForm({ kind }) {
  const ref = useRef(null);
  const [sending, setSending] = useState(false);
  const visit = kind === "visit";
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
      interest: `${P.name} — ${config || "General"}`,
      message: [
        visit ? "Site visit request." : "Project details request.",
        config ? `Preferred Configuration: ${config}.` : "",
        date ? `Preferred Visit Date: ${date}.` : "",
        fd.get("consent") ? "Consent: Yes — call/SMS/email/WhatsApp." : "",
      ].filter(Boolean).join(" "),
    };
    setSending(true);
    const ok = await sendEnquiryEmail(P.name, d);
    if (ok) {
      trackConversion("generate_lead", { project: P.name });
      showToast("Thank you! Your enquiry has been sent — our team will contact you shortly.");
      ref.current.reset();
    } else {
      trackConversion("generate_lead", { project: P.name });
      showToast("Couldn't send online — opening WhatsApp…");
      window.open(enquiryWhatsAppUrl(P.name, d), "_blank");
    }
    setSending(false);
  }
  return (
    <form ref={ref} className="lg-form" data-project={P.name} onSubmit={onSubmit}>
      <label>Full Name<input type="text" name="name" required placeholder="Enter your full name" autoComplete="name" /></label>
      <label>Mobile Number<input type="tel" name="phone" required pattern="[0-9]{10}" title="Please enter a 10-digit mobile number" inputMode="numeric" maxLength="10" placeholder="Enter your mobile number" autoComplete="tel" /></label>
      {visit ? <label>Email (Optional)<input type="email" name="email" placeholder="Enter your email address" autoComplete="email" /></label> : null}
      <label>Preferred Configuration
        <select name="interest" defaultValue="">
          <option value="">{visit ? "Select 2 BHK / 3 BHK" : "Select 2 or 3 BHK"}</option>
          <option>2 BHK</option><option>3 BHK</option>
        </select>
      </label>
      {!visit ? <label>Email (Optional)<input type="email" name="email" placeholder="Enter your email address" autoComplete="email" /></label> : null}
      {visit ? <label>Preferred Visit Date (Optional)<input type="date" name="visitDate" /></label> : null}
      <label className="consent"><input type="checkbox" name="consent" required /><span>I agree to be contacted about this property enquiry.</span></label>
      <button type="submit" className="btn btn-solid" disabled={sending}>{sending ? "Sending…" : visit ? "Request a Site Visit" : "Request Details"}</button>
      {!visit ? <a className="btn wa-btn" href={wa(`Hi, I am interested in ${P.name}, Sector 150, Noida. Please share price, floor plans and site visit details.`)} target="_blank" rel="noopener">Chat on WhatsApp</a> : null}
      <p className="fine">{visit ? "Visit appointments and unit availability are subject to confirmation." : "Enquiries handled by an authorized channel partner."}</p>
    </form>
  );
}

const SUBNAV = [["Overview", "#overview"], ["Highlights", "#highlights"], ["Amenities", "#amenities"], ["Floor Plans", "#floorplans"], ["Price", "#price"], ["Location", "#location"], ["Gallery", "#gallery"], ["FAQs", "#faq"]];
const HIGHLIGHTS = [
  [I.building, "2 & 3 BHK Apartments", "Home configurations for different family needs."],
  [I.pin, "Sports City Location", "Located in Sector 150, Noida."],
  [I.tree, "Landscaped Greens", "Outdoor spaces for relaxation and recreation."],
  [I.bat, "Cricket-Oriented Lifestyle", "A cricket pitch and nearby cricket academy."],
  [I.club, "Clubhouse & Recreation", "Spaces for fitness and leisure."],
  [I.layers, "Phase-wise Development", "Check registration, progress and possession for your selected phase."],
];
const LANDMARKS = [
  [I.cap, "RPS International School", "4 km"],
  [I.train, "Sector 148 Metro Station", "3–4 km"],
  [I.cap, "K.R. Mangalam World School", "3–4 km"],
  [I.cap, "Greater Valley School", "4–5 km"],
  [I.road, "Noida–Greater Noida Expressway", "4–5 km"],
  [I.plane, "Noida International Airport", "20 km"],
];
const GALLERY = [
  { src: `${IMG}/gal-main.webp`, cat: "Exterior", alt: "Cricket pitch and towers — illustrative preview", big: true },
  { src: `${IMG}/gal-clubhouse.webp`, cat: "Clubhouse", alt: "Clubhouse — illustrative preview" },
  { src: `${IMG}/gal-pool.webp`, cat: "Amenities", alt: "Swimming pool — illustrative preview" },
  { src: `${IMG}/gal-lobby.webp`, cat: "Clubhouse", alt: "Clubhouse lounge — illustrative preview" },
  { src: `${IMG}/gal-seating.webp`, cat: "Amenities", alt: "Grass sloped seating — illustrative preview" },
];

export default function LiveGreensPage() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("#overview");
  const [plan, setPlan] = useState("Master Plan");
  const [galTab, setGalTab] = useState("All Photos");
  const [galAll, setGalAll] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const related = ["eldeco-aamantran", "eldeco-edge", "eldeco-inspire", "eldeco-olympia"].map((s) => bySlug[s]).filter(Boolean);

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

  const galShown = GALLERY.filter((g) => galTab === "All Photos" || g.cat === galTab);

  return (
    <div className="lg">
      <style>{CSS}</style>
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
            <div className="lg-loc">{I.pin} Sector 150, Noida</div>
            <h1>Eldeco Live By The Greens</h1>
            <div className="gold-rule"></div>
            <p>Discover <strong>2 &amp; 3 BHK flats in Sector 150, Noida</strong>, with landscaped greens, sports facilities and clubhouse amenities.</p>
            <div className="lg-price"><a href="#price">Price on Request</a></div>
            <div className="lg-hero-btns">
              <a className="btn btn-solid" href="#enquire">Get Price Details</a>
              <a className="btn" href="#floorplans">View Floor Plans</a>
            </div>
            <a className="lg-call" href={`tel:+91${PHONE}`}>📞 +91 87997 56026</a>
          </div>
          <div className="lg-hero-photo">
            <img src={`${IMG}/hero.webp`} alt="Eldeco Live By The Greens towers at dusk — artistic impression" />
            <span className="lg-illus">Artistic impression</span>
          </div>
        </div>
        <div className="lg-strip"><div className="wrap">
          <div className="lg-strip-item">{I.building}<div><b>2 &amp; 3 BHK</b> <span>| Configuration</span></div></div>
          <div className="lg-strip-item">{I.pin}<div><b>Sector 150, Noida</b> <span>| Location</span></div></div>
          <div className="lg-strip-item">{I.helmet}<div><b>Ongoing</b> <span>| Project Status</span></div></div>
          <div className="lg-strip-item">{I.coins}<div><b>On Request</b> <span>| Price</span></div></div>
        </div></div>
      </section>

      <nav className="lg-subnav" aria-label="Project sections"><div className="wrap">
        {SUBNAV.map(([label, href]) => <a key={href} href={href} className={active === href ? "active" : ""}>{label}</a>)}
      </div></nav>

      <section id="overview"><div className="wrap lg-ov">
        <div>
          <h2>Eldeco Live By The Greens – Project Overview</h2>
          <div className="gold-rule"></div>
          <p>Eldeco Live By The Greens in <strong>Sector 150, Noida</strong>, is a residential development by <strong>Eldeco Group</strong> in the Sports City area. The project offers <strong>2 and 3 BHK apartments</strong> alongside landscaped outdoor spaces, sports facilities and a clubhouse, making it worth exploring for buyers seeking a nature-oriented lifestyle.</p>
          <p>If you are comparing <strong>2 BHK flats in Sector 150 Noida</strong> or spacious <strong>3 BHK apartments in Noida</strong>, review the available layouts, phase-wise possession schedule and current pricing before shortlisting your home.</p>
          <div className="lg-glance">
            <h3>Project at a Glance</h3>
            <table><tbody>
              <tr><th>Developer</th><td>Eldeco Group</td></tr>
              <tr><th>Location</th><td>Sector 150, Noida</td></tr>
              <tr><th>Configuration</th><td>2 &amp; 3 BHK Apartments</td></tr>
              <tr><th>Project Status</th><td>Ongoing — confirm phase-wise</td></tr>
              <tr><th>Price</th><td>On Request</td></tr>
            </tbody></table>
          </div>
          <div className="lg-rera">{I.doc}<div>
            <b>RERA details</b>
            <p>UP RERA Reg. No.: {P.rera}. Verify phase-wise registration and possession details on <a href="https://www.up-rera.in/" target="_blank" rel="noopener">UP RERA</a>. Details sourced from the <a href={P.official} target="_blank" rel="noopener">official Eldeco Group project page</a>.</p>
          </div></div>
        </div>
        <aside className="lg-formcard" id="enquire">
          <h3>Get Project Details</h3>
          <p className="sub">Request pricing, floor plans and site visit assistance.</p>
          <LeadForm kind="details" />
        </aside>
      </div></section>

      <section id="highlights" className="lg-cream"><div className="wrap">
        <div className="sec-head">
          <h2>Eldeco Live By The Greens – Project Highlights</h2><div className="gold-rule"></div>
          <p>Discover the key features of this <strong>residential project in Sector 150, Noida</strong>, designed around green spaces, active living and thoughtfully planned homes.</p>
        </div>
        <div className="lg-hl">
          <div className="lg-photo"><img src={`${IMG}/highlights.webp`} alt="Towers and landscaped greens — artistic impression" loading="lazy" /><span className="lg-illus">Artistic impression</span></div>
          <div className="lg-hl-grid">
            {HIGHLIGHTS.map(([icon, t, d]) => <div className="lg-hl-item" key={t}>{icon}<h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
        <p className="note">Features and availability vary by phase. Verify current details before booking.</p>
      </div></section>

      <section id="amenities"><div className="wrap">
        <div className="sec-head">
          <h2>Eldeco Live By The Greens – Amenities &amp; Lifestyle</h2><div className="gold-rule"></div>
          <p>Designed for active living, these <strong>2 &amp; 3 BHK apartments in Sector 150, Noida</strong> bring together outdoor recreation, fitness and social spaces.</p>
        </div>
        <div className="lg-amen">
          <figure className="big"><img src={`${IMG}/amen-cricket.webp`} alt="Cricket pitch — illustrative image" loading="lazy" /><figcaption>Cricket Pitch</figcaption><span className="lg-illus">Illustrative image</span></figure>
          <figure><img src={`${IMG}/amen-clubhouse.webp`} alt="Clubhouse — illustrative image" loading="lazy" /><figcaption>Clubhouse</figcaption><span className="lg-illus">Illustrative image</span></figure>
          <figure><img src={`${IMG}/amen-pool.webp`} alt="Swimming pool — illustrative image" loading="lazy" /><figcaption>Swimming Pool</figcaption><span className="lg-illus">Illustrative image</span></figure>
          <figure><img src={`${IMG}/amen-gym.webp`} alt="Gym — illustrative image" loading="lazy" /><figcaption>Gym</figcaption><span className="lg-illus">Illustrative image</span></figure>
          <figure><img src={`${IMG}/amen-tennis.webp`} alt="Lawn tennis court — illustrative image" loading="lazy" /><figcaption>Lawn Tennis Court</figcaption><span className="lg-illus">Illustrative image</span></figure>
        </div>
        <div className="lg-amen-strip">
          <div>{I.ball} Half Basketball Court</div>
          <div>{I.run} Jogging Track</div>
          <div>{I.steps} Grass Sloped Seating</div>
        </div>
        <p className="note">Amenities as listed by the developer; availability and completion may vary by phase.</p>
      </div></section>

      <section id="floorplans" className="lg-cream"><div className="wrap">
        <div className="sec-head">
          <h2>Eldeco Live By The Greens – Floor Plans &amp; Master Plan</h2><div className="gold-rule"></div>
          <p>Explore <strong>2 BHK and 3 BHK floor plans</strong> in Sector 150, Noida to compare room layouts, usable space and the overall project master plan.</p>
        </div>
        <div className="lg-tabs" role="tablist">
          {["Master Plan", "2 BHK Floor Plan", "3 BHK Floor Plan"].map((t) => (
            <button key={t} role="tab" aria-selected={plan === t} className={plan === t ? "active" : ""} onClick={() => setPlan(t)}>{t}</button>
          ))}
        </div>
        <div className="lg-fp">
          {plan === "Master Plan" ? (
            <div className="lg-fp-img"><img src={P.images.extra} alt="Eldeco Live By The Greens master plan as published on the official Eldeco Group page" loading="lazy" /></div>
          ) : (
            <div className="lg-fp-req">
              {I.book}
              <h3>{plan}</h3>
              <p>The latest {plan.replace(" Floor Plan", "")} layout with areas is shared on WhatsApp on enquiry, phase-wise.</p>
              <a className="btn btn-solid" href={wa(`Hi, please share the ${plan} of ${P.name}, Sector 150, Noida.`)} target="_blank" rel="noopener">Request {plan} →</a>
            </div>
          )}
          <div className="lg-fp-side">
            <h3>Explore Your Home Layout</h3><div className="gold-rule"></div>
            <p>Review tower placement, open spaces, amenities and apartment layouts before selecting your unit.</p>
            <div className="lg-fp-row"><span>2 BHK Apartments</span><a href={wa(`Hi, please share the 2 BHK floor plan of ${P.name}, Sector 150, Noida.`)} target="_blank" rel="noopener">Request floor plan →</a></div>
            <div className="lg-fp-row"><span>3 BHK Apartments</span><a href={wa(`Hi, please share the 3 BHK floor plan of ${P.name}, Sector 150, Noida.`)} target="_blank" rel="noopener">Request floor plan →</a></div>
            <a className="btn btn-solid" href={wa(`Hi, please share the floor plans of ${P.name}, Sector 150, Noida.`)} target="_blank" rel="noopener">Get Floor Plans on WhatsApp</a>
            <a className="btn" href="#enquire">Request Brochure</a>
            <p className="fine">Master plan as published on the official Eldeco Group page. Floor plans and areas must be verified against the developer's latest phase-specific documents.</p>
          </div>
        </div>
      </div></section>

      <section id="price"><div className="wrap">
        <h2 style={{ fontSize: "2.45rem", margin: 0 }}>Eldeco Live By The Greens – Price List &amp; Payment Plan</h2>
        <p style={{ fontSize: "1.05rem", lineHeight: 1.6 }}>Looking for the price of <strong>2 BHK or 3 BHK flats in Sector 150, Noida</strong>? Compare configurations and request the latest cost sheet for your preferred unit.</p>
        <div className="lg-price-grid">
          <div className="lg-ptable">
            <table><thead><tr><th>Configuration</th><th>Current Price</th><th>Cost Sheet</th></tr></thead>
            <tbody>
              <tr><td>2 BHK Apartments</td><td>On Request</td><td><a className="get" href="#enquire">Get 2 BHK Price</a></td></tr>
              <tr><td>3 BHK Apartments</td><td>On Request</td><td><a className="get" href="#enquire">Get 3 BHK Price</a></td></tr>
            </tbody></table>
            <div className="foot">Pricing varies by phase, unit size, floor and availability.</div>
          </div>
          <div className="lg-cost">
            <h3>Request a Detailed Cost Sheet</h3>
            <ul>
              <li><i>✓</i> Current unit pricing</li>
              <li><i>✓</i> Applicable charges &amp; taxes</li>
              <li><i>✓</i> Payment schedule</li>
              <li><i>✓</i> Unit availability</li>
            </ul>
            <a className="btn btn-gold" href={wa(`Hi, please share the latest price and cost sheet of ${P.name}, Sector 150, Noida.`)} target="_blank" rel="noopener">Get Price on WhatsApp</a>
            <p className="fine">Payment plans are subject to developer confirmation.</p>
          </div>
        </div>
        <div className="lg-check">
          <h3>What to check before booking</h3>
          <div>{I.coins} Total cost</div>
          <div>{I.cal} Payment milestones</div>
          <div>{I.building} Phase &amp; possession details</div>
        </div>
      </div></section>

      <section id="location" className="lg-loc-sec">
        <div className="lg-loc-head">
          <h2>Location &amp; Connectivity</h2>
          <div className="sub">— Eldeco Live By The Greens, Sector 150 Noida —</div>
          <p>Explore nearby schools, metro connectivity and major road corridors from this residential address in Noida.</p>
        </div>
        <div className="wrap lg-loc-grid">
          <div className="lg-loc-photo">
            <div className="lg-photo"><img src={`${IMG}/location.webp`} alt="Sector 150 neighbourhood road — illustrative neighbourhood image" loading="lazy" /><span className="lg-illus">Illustrative neighbourhood image</span></div>
            <a className="btn btn-solid" href="https://www.google.com/maps/search/?api=1&query=Eldeco+Live+By+The+Greens+Sector+150+Noida" target="_blank" rel="noopener">{I.pin} View Project Location</a>
          </div>
          <div className="lg-land">
            <h3>Nearby Landmarks</h3>
            {LANDMARKS.map(([icon, n, d]) => <div className="lg-land-row" key={n}>{icon}<span>{n}</span><b>{d}</b></div>)}
            <p className="fine">Approximate distances as listed on the project page; verify routes before travel.</p>
          </div>
        </div>
        <div className="lg-visit-band"><div className="wrap">
          <h3>Planning a visit to Sector 150, Noida?</h3>
          <a className="btn btn-solid" href="#site-visit">Schedule a Site Visit</a>
        </div></div>
      </section>

      <section id="gallery"><div className="wrap">
        <div className="sec-head">
          <h2>Eldeco Live By The Greens – Project Gallery</h2>
          <p>Explore the residences, landscaped spaces and sports-inspired lifestyle at Sector 150, Noida.</p>
        </div>
        <div className="lg-gal-tabs">
          {["All Photos", "Exterior", "Clubhouse", "Amenities"].map((t) => (
            <button key={t} className={galTab === t ? "active" : ""} onClick={() => setGalTab(t)}>{t}</button>
          ))}
        </div>
        <div className="lg-gal">
          {galShown.map((g) => <figure key={g.src} className={g.big && galTab === "All Photos" ? "big" : ""}><img src={g.src} alt={g.alt} loading="lazy" /></figure>)}
        </div>
        {galAll ? (
          <div className="lg-gal-extra">
            {P.images.gallery.map((g, i) => <figure key={g}><img src={g} alt={`Eldeco Live By The Greens official project image ${i + 1}`} loading="lazy" /></figure>)}
          </div>
        ) : null}
        <p className="note">Illustrative previews above; full gallery shows official project images.</p>
        <div style={{ textAlign: "center", marginTop: 18 }}>
          <button className="btn" onClick={() => setGalAll(!galAll)}>{galAll ? "Hide Full Gallery" : "View Full Gallery →"}</button>
        </div>
      </div>
      <div className="lg-status"><div className="wrap">
        <div><h3>Construction Status &amp; Site Updates</h3><p>Request the latest phase-wise construction photographs and possession information.</p></div>
        <a className="btn btn-gold" href="#enquire">Request Latest Update →</a>
      </div></div>
      </section>

      <section id="faq" className="lg-cream"><div className="wrap">
        <div className="sec-head"><h2>Frequently Asked Questions</h2><p className="serif" style={{ fontSize: "1.4rem", color: "var(--g)" }}>Eldeco Live By The Greens, Sector 150 Noida</p></div>
        <div className="lg-faq-grid">
          <div>
            {LG_FAQS.map((f, i) => (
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
            <a className="btn btn-gold" href={wa(`Hi, I have a question about ${P.name}, Sector 150, Noida.`)} target="_blank" rel="noopener">Chat on WhatsApp</a>
            <a className="btn btn-wa" href={`tel:+91${PHONE}`}>📞 Call +91 87997 56026</a>
            <p className="fine">Independent property advisory</p>
          </div>
        </div>
      </div></section>

      <section id="related"><div className="wrap">
        <div className="sec-head">
          <h2>Explore More Eldeco Projects in Noida</h2><div className="gold-rule"></div>
          <p>Compare residential options across Noida and discover a home that suits your requirements.</p>
        </div>
        <div className="lg-sim">
          {related.map((r) => (
            <div className="lg-card" key={r.slug}>
              <div className="lg-card-img"><img src={r.images.hero} alt={`${r.name}, ${r.location}`} loading="lazy" /><span className="lg-illus">Illustrative image</span></div>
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
          <a className="btn btn-solid" href="/areas/noida.html">View All Eldeco Projects in Noida →</a>
        </div>
        <p className="note">Availability in completed projects is subject to confirmation.</p>
      </div></section>

      <section id="site-visit" className="lg-cream"><div className="wrap">
        <div className="lg-visit">
          <div className="lg-visit-panel">
            <h2>Find Your Home at Eldeco Live By The Greens</h2>
            <div className="gold-rule"></div>
            <h3>Plan a site visit in Sector 150, Noida</h3>
            <p>Get assistance with current prices, available 2 &amp; 3 BHK apartments, floor plans and payment options.</p>
            <div className="lg-visit-feats">
              <div>{I.tag}<br />Request Latest Price &amp; Cost Sheet</div>
              <div>{I.book}<br />Get Brochure &amp; Floor Plans</div>
              <div>{I.cal}<br />Schedule a Guided Site Visit</div>
            </div>
            <div className="lg-visit-btns">
              <a className="btn btn-wa" href={`tel:+91${PHONE}`}>📞 Call +91 87997 56026</a>
              <a className="btn btn-wa" href={wa(`Hi, I want to plan a site visit to ${P.name}, Sector 150, Noida.`)} target="_blank" rel="noopener">Chat on WhatsApp</a>
            </div>
            <p className="fine">Independent property advisory</p>
          </div>
          <div className="lg-visit-form">
            <h2>Book Your Site Visit</h2>
            <p className="sub">Share your requirements and our team will get in touch.</p>
            <LeadForm kind="visit" />
          </div>
        </div>
      </div></section>

      <footer className="lg-foot"><div className="wrap">
        <div className="lg-cta">
          <div><h2>Looking for your next home?</h2><p>Get project details, pricing and site visit assistance.</p></div>
          <div className="lg-cta-btns">
            <a className="btn btn-gold" href={`tel:+91${PHONE}`}>📞 Call +91 87997 56026</a>
            <a className="btn btn-wa" href={wa(`Hi, I am interested in ${P.name}, Sector 150, Noida. Please share details.`)} target="_blank" rel="noopener">WhatsApp Us</a>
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
