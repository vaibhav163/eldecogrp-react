import React, { useEffect, useMemo, useRef, useState } from "react";
import { PROJECTS } from "../data/projects.js";
import { PHONE, WA } from "../config.js";
import { enquiryWhatsAppUrl, sendEnquiryEmail, showToast, trackConversion } from "../lib/site.js";

// Homepage redesign preview — coded sections from the owner's 9 reference
// images (18 Dec 2026). Photos are cropped from the reference photo areas
// only; project cards use each project's official hero image. Header and
// footer in this design apply to the homepage only in this preview.

export const HOME_FAQS = [
  {
    q: "Which Eldeco projects are available in Noida and Greater Noida?",
    a: "Explore projects such as Eldeco Live By The Greens (Sector 150, Noida), Eldeco La Vida Bella (Sector 12, Greater Noida), Eldeco 7 Peaks Residences (Omicron 1A) and Eldeco Quintessence (Sigma 3), plus three new launches in Sector 22D on Yamuna Expressway. This site lists 23 Eldeco projects across the three areas — confirm current unit availability before planning a visit.",
  },
  {
    q: "What is the price of Eldeco flats in Noida?",
    a: "Prices for all projects on this site are on request, as the official Eldeco Group project pages do not publish prices. Call or WhatsApp +91 8799756026 to get the current price, payment plan and unit availability for any project.",
  },
  {
    q: "Which Eldeco projects offer 2, 3 and 4 BHK apartments?",
    a: "Eldeco Live By The Greens in Sector 150, Noida offers 2 & 3 BHK homes. In Greater Noida, Eldeco La Vida Bella, Eldeco 7 Peaks Residences and Eldeco Quintessence offer 3 & 4 BHK residences, and the Yamuna Expressway projects in Sector 22D offer 3 BHK homes. Use the search and filters above, or the 2/3/4 BHK pages linked on this page, to compare configurations.",
  },
  {
    q: "Are there new launch Eldeco projects on Yamuna Expressway?",
    a: "Yes — three new-launch projects in Sector 22D on Yamuna Expressway are listed here: Eldeco Echoes Of Eden, Eldeco Whispers Of Wonder and Eldeco Ballads Of Bliss. Enquire for the latest price, floor plans and availability.",
  },
  {
    q: "How can I check a project's RERA registration?",
    a: "Each ongoing and new-launch project page on this site lists its UP RERA registration number as published on the official Eldeco Group project page. Please verify every registration independently on the UP RERA portal, up-rera.in, before booking.",
  },
  {
    q: "How can I book a site visit?",
    a: "Call or WhatsApp +91 8799756026, or send the enquiry form on this page, and our team will arrange and accompany your site visit to any Eldeco project in Noida, Greater Noida or on Yamuna Expressway.",
  },
  {
    q: "Is this the official Eldeco Group website?",
    a: "No. This property guide is operated by an authorized channel partner for Eldeco Group projects in Noida, Greater Noida and Yamuna Expressway — it is not the official Eldeco Group website. Project details here are sourced from the official Eldeco Group website, eldecogroup.com.",
  },
];

const FEATURED = ["eldeco-live-by-the-greens", "eldeco-la-vida-bella", "eldeco-7-peaks-residences", "eldeco-quintessence"];
const bySlug = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
const wa = (text) => `https://wa.me/${WA}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

const CSS = `
.hp{--g:#064e35;--g2:#0a6b47;--dark:#053d2a;--ink:#123b2c;--muted:#4c5f57;--cream:#f7f4ec;--line:#e2e7dc;--gold:#c9a227;color:var(--ink);background:#fff;font-family:Montserrat,system-ui,sans-serif}
.hp *{box-sizing:border-box;min-width:0}
.hp img{max-width:100%;display:block}
.hp h1,.hp h2,.hp h3,.hp .serif{font-family:Marcellus,Georgia,serif;font-weight:400;color:var(--g);overflow-wrap:break-word}
.hp .wrap{max-width:1240px;width:calc(100% - 48px);margin:0 auto}
.hp a{text-decoration:none}
.hp .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 26px;border-radius:8px;font-weight:700;font-size:.98rem;border:1.5px solid var(--g);cursor:pointer;transition:.2s;text-align:center}
.hp .btn-solid{background:var(--g);color:#fff}.hp .btn-solid:hover{background:var(--g2)}
.hp .btn-outline{background:transparent;color:var(--g)}.hp .btn-outline:hover{background:#e9f2e7}
.hp .btn-gold{background:#e8c877;border-color:#e8c877;color:#123b2c}
.hp .btn-wa{background:transparent;border-color:#fff;color:#fff}
.hp .eyebrow{display:flex;align-items:center;gap:10px;font-weight:600;font-size:.95rem;color:var(--ink)}
.hp .eyebrow:before{content:"";width:3px;height:22px;background:var(--gold)}
.hp .gold-rule{width:64px;height:3px;background:var(--gold);margin:14px 0}
.hp section{padding:64px 0}
.hp .sec-head{text-align:center;max-width:900px;margin:0 auto 36px}
.hp .sec-head h2{font-size:2.5rem;margin:0}
.hp .sec-head .gold-rule{margin:14px auto}
.hp .sec-head p{font-size:1.06rem;line-height:1.6;margin:0}
/* header */
.hp-head{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:50}
.hp-head .wrap{display:flex;align-items:center;gap:28px;padding:12px 0}
.hp-logo{line-height:1;color:var(--g)}
.hp-logo b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:2rem;letter-spacing:2px;display:block}
.hp-logo span{display:flex;align-items:center;gap:8px;font-size:.68rem;letter-spacing:4px;font-weight:600;margin-top:3px}
.hp-logo span:before,.hp-logo span:after{content:"";height:1px;width:26px;background:var(--gold)}
.hp-nav{margin-left:auto;display:flex;align-items:center;gap:30px}
.hp-nav a{color:#1d2b24;font-weight:600;font-size:.98rem;padding:6px 0}
.hp-nav a.active{border-bottom:3px solid var(--gold)}
.hp-nav a:hover{color:var(--g2)}
.hp-nav .btn{padding:11px 24px}
.hp-burger{display:none;margin-left:auto;background:none;border:1.5px solid var(--g);border-radius:8px;color:var(--g);font-size:1.2rem;padding:6px 12px;cursor:pointer}
/* hero */
.hp-hero{background:linear-gradient(100deg,#f3f6ee 55%,#eef4ea);padding:0;overflow:hidden}
.hp-hero-grid{display:grid;grid-template-columns:minmax(0,44fr) minmax(0,56fr)}
.hp-hero-copy{padding:64px 24px 56px max(24px,calc((100vw - 1240px)/2));display:flex;flex-direction:column;justify-content:center}
.hp-hero-copy h1{font-size:3.1rem;line-height:1.14;margin:18px 0 0}
.hp-hero-copy h1 .sub{display:block;font-size:1.9rem;margin-top:8px}
.hp-hero-copy p{font-size:1.12rem;line-height:1.6;max-width:520px}
.hp-hero-btns{display:flex;gap:16px;flex-wrap:wrap;margin-top:10px}
.hp-hero-photo{height:100%;min-height:480px;object-fit:cover;width:100%;clip-path:polygon(9% 0,100% 0,100% 100%,0 100%)}
.hp-stats{background:var(--dark);color:#fff}
.hp-stats .wrap{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:26px 0}
.hp-stat{text-align:center;padding:4px 12px}
.hp-stat+.hp-stat{border-left:1px solid rgba(255,255,255,.35)}
.hp-stat b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:2.1rem;display:block}
.hp-stat span{font-size:.95rem}
/* projects */
.hp-search{display:grid;grid-template-columns:minmax(0,1fr) 220px 220px 150px;gap:16px;margin-bottom:34px}
.hp-search input,.hp-search select{width:100%;padding:15px 16px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;font-size:1rem;background:#fff;color:var(--ink)}
.hp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.hp-card{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column;box-shadow:0 4px 18px rgba(6,78,53,.06)}
.hp-card-img{position:relative}
.hp-card-img img{width:100%;height:188px;object-fit:cover}
.hp-badge{position:absolute;top:12px;left:12px;background:#eef6e9;color:var(--g);border-radius:999px;padding:5px 14px;font-size:.82rem;font-weight:700}
.hp-card-body{padding:18px;display:flex;flex-direction:column;gap:8px;flex:1}
.hp-card-body h3{font-size:1.45rem;margin:0;line-height:1.2}
.hp-card-meta{color:#33463c;font-size:.98rem;display:flex;gap:8px;align-items:flex-start}
.hp-card-meta svg{flex:none;margin-top:2px}
.hp-card-price{border-top:1px solid #e7ddba;padding-top:12px;margin-top:auto}
.hp-card-price a{font-family:Marcellus,Georgia,serif;font-size:1.25rem;color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.hp-card .btn{width:100%;margin-top:12px}
.hp-viewall{text-align:center;margin-top:36px}
.hp-note{text-align:center;color:var(--muted);font-style:italic;margin-top:16px}
.hp-count{text-align:center;color:var(--muted);margin:-18px 0 22px;font-weight:600}
.hp-empty{border:2px dashed #cbd5cf;border-radius:14px;padding:36px;text-align:center;color:var(--muted)}
/* location + bhk cards */
.hp-cream{background:var(--cream)}
.hp-3grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.hp-lcard{background:#fff;border-radius:14px;overflow:hidden;border:1px solid var(--line);display:flex;flex-direction:column}
.hp-lcard-img{position:relative}
.hp-lcard-img img{width:100%;height:220px;object-fit:cover}
.hp-illus{position:absolute;right:10px;bottom:10px;background:rgba(20,40,30,.72);color:#fff;font-size:.78rem;font-style:italic;padding:4px 10px;border-radius:4px}
.hp-lcard-body{padding:22px;display:flex;flex-direction:column;gap:10px;flex:1}
.hp-tag{align-self:flex-start;background:#f3e9c8;color:#6d5710;font-size:.75rem;font-weight:700;letter-spacing:2px;padding:5px 12px;border-radius:4px}
.hp-lcard-body h3{font-size:1.55rem;margin:0;line-height:1.2}
.hp-lcard-body p{margin:0;line-height:1.6;color:#33463c}
.hp-lcard-body .btn{margin-top:auto;width:100%}
.hp-textlinks{display:flex;justify-content:center;flex-wrap:wrap;gap:14px;margin-top:34px;font-weight:600}
.hp-textlinks a{color:var(--ink);text-decoration:underline;text-underline-offset:4px}
.hp-textlinks i{color:var(--gold);font-style:normal}
/* about + why */
.hp-split{display:grid;grid-template-columns:minmax(0,45fr) minmax(0,55fr);gap:56px;align-items:center}
.hp-photo{position:relative;border-radius:16px;overflow:hidden}
.hp-photo img{width:100%;height:100%;object-fit:cover}
.hp-about-photo img{height:600px}
.hp-about h2{font-size:2.7rem;margin:12px 0 0}
.hp-about h3{font-size:1.7rem;margin:18px 0 10px;color:var(--ink)}
.hp-about p{font-size:1.06rem;line-height:1.65}
.hp-about-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:26px 0}
.hp-about-stats div{padding:0 18px}
.hp-about-stats div:first-child{padding-left:0}
.hp-about-stats div+div{border-left:1px solid #d8cf9f}
.hp-about-stats b{font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.9rem;color:var(--g);display:block}
.hp-about .btn{width:100%}
.hp-thirdparty{border-left:3px solid var(--gold);padding-left:14px;font-style:italic;color:#33463c;margin-top:22px}
.hp-why-grid{display:grid;grid-template-columns:minmax(0,34fr) minmax(0,66fr);gap:0;align-items:stretch}
.hp-why-photo{border-radius:0}
.hp-why-photo img{height:100%;min-height:560px}
.hp-why-copy{padding:8px 0 8px 56px}
.hp-why-copy h2{font-size:2.6rem;margin:0}
.hp-why-copy>p{font-size:1.08rem;line-height:1.6}
.hp-why-items{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:20px}
.hp-why-item{padding:22px 20px;border-top:1px solid #ddd6bd}
.hp-why-item:nth-child(-n+3){border-top:none}
.hp-why-item:not(:nth-child(3n+1)){border-left:1px solid #ddd6bd}
.hp-why-item svg{margin-bottom:10px}
.hp-why-item h3{font-size:1.3rem;margin:0 0 8px;color:var(--ink)}
.hp-why-item p{margin:0;line-height:1.55;color:#33463c}
.hp-why-foot{font-style:italic;color:#33463c;border-top:1px solid #ddd6bd;padding-top:16px}
/* faq */
.hp-faq-grid{display:grid;grid-template-columns:minmax(0,34fr) minmax(0,66fr);gap:56px}
.hp-faq-left h2{font-size:2.6rem;margin:0 0 16px;line-height:1.15}
.hp-faq-left p{font-size:1.06rem;line-height:1.65}
.hp-faq-photo{margin-top:24px}
.hp-faq-photo img{height:340px}
.hp-faq-item{border:1.5px solid #cfd8cc;border-radius:10px;margin-bottom:14px;overflow:hidden;background:#fff}
.hp-faq-q{width:100%;display:flex;justify-content:space-between;align-items:center;gap:16px;text-align:left;background:#fff;border:none;padding:18px 22px;font:inherit;font-weight:700;font-size:1.05rem;color:var(--ink);cursor:pointer}
.hp-faq-item.open .hp-faq-q{background:var(--g);color:#fff;font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.2rem}
.hp-faq-a{padding:18px 22px;line-height:1.65;color:#33463c}
.hp-faq-line{border-top:1px solid #ddd6bd;padding-top:16px;font-style:italic;color:#33463c}
/* form */
.hp-form-grid{display:grid;grid-template-columns:minmax(0,57fr) minmax(0,43fr);border-radius:0;overflow:hidden}
.hp-form-panel{background:var(--dark);color:#fff;padding:56px 56px 0;display:flex;flex-direction:column}
.hp-form-panel h2{color:#fff;font-size:2.7rem;margin:10px 0;line-height:1.15}
.hp-form-panel p{font-size:1.08rem;line-height:1.65;max-width:560px}
.hp-checks{list-style:none;padding:0;margin:14px 0 22px;display:grid;gap:14px;font-size:1.08rem}
.hp-checks li{display:flex;gap:12px;align-items:center}
.hp-checks i{flex:none;width:26px;height:26px;border:2px solid #e8c877;border-radius:50%;color:#e8c877;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:.85rem}
.hp-form-contact{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin-bottom:30px}
.hp-call{color:#fff;font-weight:700;font-size:1.1rem}
.hp-form-photo{margin:auto -56px 0;position:relative}
.hp-form-photo img{width:100%;height:210px;object-fit:cover}
.hp-form-side{background:#fff;padding:48px 44px}
.hp-form-side h2{font-size:2.3rem;margin:0}
.hp-form{display:grid;gap:16px;margin-top:8px}
.hp-form label{display:grid;gap:7px;font-weight:600;color:var(--ink)}
.hp-form input,.hp-form select{width:100%;padding:14px 16px;border:1.5px solid #c8d2c6;border-radius:8px;font:inherit;background:#fff;color:var(--ink)}
.hp-form .btn{width:100%;padding:16px;font-family:Marcellus,Georgia,serif;font-weight:400;font-size:1.25rem}
.hp-consent{display:flex!important;grid-template-columns:none;gap:10px;align-items:flex-start;font-weight:400!important;line-height:1.5}
.hp-consent input{width:auto;margin-top:4px}
.hp-form-note{color:var(--muted);margin:0}
/* footer */
.hp-foot{background:var(--dark);color:#e8efe9;padding:0 0 34px}
.hp-cta{display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding:40px 0 34px;border-bottom:1px solid rgba(232,200,119,.5)}
.hp-cta h2{color:#fff;font-size:2.1rem;margin:0}
.hp-cta p{margin:6px 0 0;font-size:1.05rem}
.hp-cta-btns{margin-left:auto;display:flex;gap:16px;flex-wrap:wrap}
.hp-foot-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);gap:40px;padding:44px 0 30px}
.hp-foot h3{color:#fff;font-size:1.7rem;margin:0 0 6px}
.hp-foot h4{font-family:Marcellus,Georgia,serif;font-weight:400;color:#fff;font-size:1.35rem;margin:0 0 8px}
.hp-foot .gold-rule{margin:10px 0 16px}
.hp-foot ul{list-style:none;padding:0;margin:0;display:grid;gap:11px}
.hp-foot a{color:#e8efe9}
.hp-foot a:hover{color:#e8c877}
.hp-foot .gold-link{color:#e8c877;font-weight:700}
.hp-foot-brand p{line-height:1.65}
.hp-foot-brand .cp{color:#e8c877;font-style:italic;font-family:Marcellus,Georgia,serif;font-size:1.15rem}
.hp-disclaimer{border-top:1px solid rgba(255,255,255,.35);padding-top:22px;line-height:1.65}
.hp-legal{display:flex;gap:18px;flex-wrap:wrap;justify-content:space-between;border-top:1px solid rgba(255,255,255,.2);margin-top:20px;padding-top:18px}
.hp-legal .ext{display:flex;gap:16px;flex-wrap:wrap}
.hp-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:var(--dark);color:#fff;padding:14px 22px;border-radius:10px;z-index:99;box-shadow:0 8px 30px rgba(0,0,0,.3);max-width:calc(100% - 32px);text-align:center}
@media(max-width:1100px){
 .hp-nav{gap:18px}.hp-nav a{font-size:.92rem}
 .hp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .hp-search{grid-template-columns:minmax(0,1fr) 200px 200px}
 .hp-search .btn{grid-column:1/-1}
 .hp-why-items{grid-template-columns:repeat(2,minmax(0,1fr))}
 .hp-why-item{border-left:none!important;border-top:1px solid #ddd6bd!important}
 .hp-why-item:nth-child(-n+2){border-top:none!important}
}
@media(max-width:900px){
 .hp-nav{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;flex-direction:column;align-items:flex-start;padding:18px 24px 24px;border-bottom:1px solid var(--line);gap:16px}
 .hp-nav.open{display:flex}
 .hp-burger{display:block}
 .hp-head{position:relative}
 .hp-hero-grid{grid-template-columns:minmax(0,1fr)}
 .hp-hero-copy{padding:44px 24px 36px}
 .hp-hero-photo{min-height:0;height:300px;clip-path:none}
 .hp-stats .wrap{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 0}
 .hp-stat:nth-child(3){border-left:none}
 .hp-3grid{grid-template-columns:minmax(0,1fr)}
 .hp-split,.hp-faq-grid{grid-template-columns:minmax(0,1fr);gap:36px}
 .hp-about-photo img{height:380px}
 .hp-why-grid{grid-template-columns:minmax(0,1fr)}
 .hp-why-photo img{min-height:0;height:320px}
 .hp-why-copy{padding:36px 0 0}
 .hp-form-grid{grid-template-columns:minmax(0,1fr)}
 .hp-form-panel{padding:44px 28px 0}
 .hp-form-photo{margin:auto -28px 0}
 .hp-foot-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .hp-cta-btns{margin-left:0}
}
@media(max-width:640px){
 .hp .wrap{width:calc(100% - 32px)}
 .hp section{padding:44px 0}
 .hp-sec-head h2,.hp-about h2,.hp-why-copy h2,.hp-faq-left h2{font-size:2rem}
 .hp-hero-copy h1{font-size:2.2rem}.hp-hero-copy h1 .sub{font-size:1.4rem}
 .hp-search{grid-template-columns:minmax(0,1fr)}
 .hp-grid{grid-template-columns:minmax(0,1fr)}
 .hp-card-img img{height:210px}
 .hp-why-items{grid-template-columns:minmax(0,1fr)}
 .hp-why-item{border-top:1px solid #ddd6bd!important}
 .hp-why-item:first-child{border-top:none!important}
 .hp-about-stats{grid-template-columns:minmax(0,1fr);gap:16px}
 .hp-about-stats div{padding:0;border-left:none!important}
 .hp-form-side{padding:36px 24px}
 .hp-form-panel h2{font-size:2.1rem}
 .hp-foot-grid{grid-template-columns:minmax(0,1fr)}
 .hp-logo b{font-size:1.6rem}
}
`;

const Icon = ({ d, size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="#b98a1e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d.map((p, i) => <path key={i} d={p} />)}
  </svg>
);
const WHY = [
  { t: "Well-Planned Homes", p: "Compare practical 2, 3 and 4 BHK layouts for different family needs.", d: ["M6 22 24 7l18 15", "M11 20v20h26V20", "M20 40V29h8v11"] },
  { t: "Strategic Locations", p: "Explore homes across Noida, Greater Noida and Yamuna Expressway.", d: ["M24 42s-13-11-13-21a13 13 0 1 1 26 0c0 10-13 21-13 21Z", "M24 26a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"] },
  { t: "Lifestyle Amenities", p: "Review project-specific clubhouses, sports and recreation facilities.", d: ["M14 6v18M34 6v18M14 14h20", "M4 34c4-4 8-4 12 0s8 4 12 0 8-4 12 0", "M4 42c4-4 8-4 12 0s8 4 12 0 8-4 12 0"] },
  { t: "Green Open Spaces", p: "Look for landscaped gardens, walking paths and outdoor spaces.", d: ["M14 42V28M14 28a8 8 0 1 1 8-8", "M34 42V32M34 32a6 6 0 1 1 6-6", "M4 42h40"] },
  { t: "Everyday Connectivity", p: "Assess access to workplaces, schools, hospitals and major roads.", d: ["M14 42 22 6M34 42 26 6", "M24 36v-4M24 26v-4M24 16v-4"] },
  { t: "Informed Home Buying", p: "Compare floor plans, RERA details, prices and possession timelines.", d: ["M12 5h16l8 8v30H12Z", "M28 5v8h8", "m18 28 4 4 8-8"] },
];

function ProjectCardHp({ p }) {
  return (
    <article className="hp-card">
      <div className="hp-card-img">
        <img src={p.images.hero} alt={`${p.name}, ${p.location}`} loading="lazy" />
        <span className="hp-badge">{p.status}</span>
      </div>
      <div className="hp-card-body">
        <h3>{p.name}</h3>
        <div className="hp-card-meta">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#b98a1e" strokeWidth="2"><path d="M12 21s-7-6-7-11a7 7 0 1 1 14 0c0 5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.6" /></svg>
          <span>{p.location}</span>
        </div>
        <div className="hp-card-meta">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#b98a1e" strokeWidth="2"><path d="M4 21V8l8-5 8 5v13" /><path d="M2 21h20M10 21v-6h4v6" /></svg>
          <span>{p.config.replace(/\bBR\b/g, "BHK")}</span>
        </div>
        <div className="hp-card-price">
          <a href="#enquire" aria-label={`Get price details for ${p.name}`}>Price on Request</a>
        </div>
        <a className="btn btn-outline" href={`/projects/${p.slug}.html`}>View Project</a>
      </div>
    </article>
  );
}

function HomeForm() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const form = formRef.current;
    const fd = new FormData(form);
    const location = (fd.get("location") || "").toString();
    const configuration = (fd.get("configuration") || "").toString();
    const d = {
      name: (fd.get("name") || "").toString(),
      phone: (fd.get("phone") || "").toString(),
      email: (fd.get("email") || "").toString(),
      interest: [location, configuration].filter(Boolean).join(" — "),
      message: [
        location ? `Preferred Location: ${location}` : "",
        configuration ? `Configuration: ${configuration}` : "",
        fd.get("consent") ? "Consent: Yes — call/SMS/email/WhatsApp." : "",
      ].filter(Boolean).join(" "),
    };
    const projectName = "General Enquiry — Eldeco Projects (Homepage)";
    setSending(true);
    const ok = await sendEnquiryEmail(projectName, d);
    if (ok) {
      trackConversion("generate_lead", { project: projectName });
      showToast("Thank you! Your enquiry has been sent — our team will contact you shortly.");
      form.reset();
    } else {
      trackConversion("generate_lead", { project: projectName });
      showToast("Couldn't send online — opening WhatsApp…");
      window.open(enquiryWhatsAppUrl(projectName, d), "_blank");
    }
    setSending(false);
  }
  return (
    <form ref={formRef} className="hp-form" onSubmit={onSubmit}>
      <label>Full Name
        <input type="text" name="name" required placeholder="Full Name" autoComplete="name" />
      </label>
      <label>Mobile Number
        <input type="tel" name="phone" required pattern="[0-9]{10}" title="Please enter a 10-digit mobile number" inputMode="numeric" maxLength="10" placeholder="Mobile Number" autoComplete="tel" />
      </label>
      <label>Preferred Location
        <select name="location" defaultValue="" aria-label="Preferred Location">
          <option value="">Select location</option>
          <option>Noida</option>
          <option>Greater Noida</option>
          <option>Yamuna Expressway</option>
        </select>
      </label>
      <label>Configuration
        <select name="configuration" defaultValue="" aria-label="Configuration">
          <option value="">Select 2, 3 or 4 BHK</option>
          <option>2 BHK</option>
          <option>3 BHK</option>
          <option>4 BHK</option>
        </select>
      </label>
      <label>Email (optional)
        <input type="email" name="email" placeholder="Email (optional)" autoComplete="email" />
      </label>
      <button type="submit" className="btn btn-solid" disabled={sending}>
        {sending ? "Sending…" : "Request Project Details"}
      </button>
      <label className="hp-consent">
        <input type="checkbox" name="consent" required />
        <span>I agree to be contacted about my property enquiry.</span>
      </label>
      <p className="hp-form-note">Enquiries are handled by an authorized channel partner, not the developer.</p>
    </form>
  );
}

export default function HomePage() {
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");
  const [status, setStatus] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const [toast, setToast] = useState("");
  const gridRef = useRef(null);

  useEffect(() => {
    let t;
    const onToast = (e) => {
      setToast(e.detail || "");
      clearTimeout(t);
      t = setTimeout(() => setToast(""), 4200);
    };
    window.addEventListener("app-toast", onToast);
    return () => { window.removeEventListener("app-toast", onToast); clearTimeout(t); };
  }, []);

  const filtering = Boolean(q.trim() || loc || status);
  const matches = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const txt = `${p.name} ${p.location} ${p.config} ${p.area} ${p.status}`.toLowerCase();
      return (!needle || txt.includes(needle)) && (!loc || p.area === loc) && (!status || p.status === status);
    });
  }, [q, loc, status]);
  const shown = filtering ? matches : expanded ? PROJECTS : FEATURED.map((s) => bySlug[s]).filter(Boolean);

  return (
    <div className="hp">
      <style>{CSS}</style>

      <header className="hp-head">
        <div className="wrap">
          <a className="hp-logo" href="/" aria-label="Eldeco Property Guide — Home">
            <b>ELDECO</b>
            <span>PROPERTY GUIDE</span>
          </a>
          <button className="hp-burger" aria-label="Open menu" aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}>☰</button>
          <nav className={`hp-nav${navOpen ? " open" : ""}`}>
            <a href="/" className="active">Home</a>
            <a href="/projects.html">Projects</a>
            <a href="/areas/noida.html">Noida</a>
            <a href="/areas/greater-noida.html">Greater Noida</a>
            <a href="/areas/yamuna-expressway.html">Yamuna Expressway</a>
            <a href="/blogs.html">Blogs</a>
            <a href="/contact.html">Contact</a>
            <a className="btn btn-solid" href="#enquire">Enquire Now</a>
          </nav>
        </div>
      </header>

      <section className="hp-hero">
        <div className="hp-hero-grid">
          <div className="hp-hero-copy">
            <span className="eyebrow">Authorised Channel Partner</span>
            <h1>Eldeco Projects in Noida &amp; Greater Noida <span className="sub">Including Yamuna Expressway</span></h1>
            <div className="gold-rule"></div>
            <p>Explore new launches, ongoing residential projects and ready-to-move homes across prime locations.</p>
            <div className="hp-hero-btns">
              <a className="btn btn-solid" href="#projects">Explore Projects</a>
              <a className="btn btn-outline" href="#enquire">Get Price Details</a>
            </div>
          </div>
          <img className="hp-hero-photo" src="/assets/images/home/hero.webp" alt="Eldeco residential towers with landscaped greens in Noida" />
        </div>
        <div className="hp-stats">
          <div className="wrap">
            <div className="hp-stat"><b>Since 1985</b><span>Developer legacy</span></div>
            <div className="hp-stat"><b>175+</b><span>Projects Delivered</span></div>
            <div className="hp-stat"><b>30,000+</b><span>Families</span></div>
            <div className="hp-stat"><b>23</b><span>Regional projects listed</span></div>
          </div>
        </div>
      </section>

      <section id="projects">
        <div className="wrap">
          <div className="sec-head">
            <h2>Explore Eldeco Residential Projects</h2>
            <div className="gold-rule"></div>
            <p>Explore Eldeco projects in <strong>Noida, Greater Noida</strong> and <strong>Yamuna Expressway</strong>. Compare <strong>2, 3 and 4 BHK flats</strong>, locations, project status and floor plans to find a home that fits your needs.</p>
          </div>
          <form
            className="hp-search"
            onSubmit={(e) => { e.preventDefault(); gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
          >
            <input type="search" placeholder="Search project or sector" aria-label="Search project or sector" value={q} onChange={(e) => setQ(e.target.value)} />
            <select aria-label="Filter by location" value={loc} onChange={(e) => setLoc(e.target.value)}>
              <option value="">All Locations</option>
              <option>Noida</option>
              <option>Greater Noida</option>
              <option>Yamuna Expressway</option>
            </select>
            <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Status</option>
              <option>New Launch</option>
              <option>Ongoing</option>
              <option>Completed</option>
            </select>
            <button type="submit" className="btn btn-solid">Search</button>
          </form>
          {filtering ? (
            <p className="hp-count" role="status">
              {matches.length} project{matches.length === 1 ? "" : "s"} found
              {" · "}
              <a href="#projects" onClick={(e) => { e.preventDefault(); setQ(""); setLoc(""); setStatus(""); }}>Clear search</a>
            </p>
          ) : null}
          <div ref={gridRef}>
            {shown.length ? (
              <div className="hp-grid">
                {shown.map((p) => <ProjectCardHp key={p.slug} p={p} />)}
              </div>
            ) : (
              <div className="hp-empty">
                <h3>No projects match your search</h3>
                <p>Try a different sector or configuration — or ask us on WhatsApp, we'll find the right Eldeco home for you.</p>
                <a className="btn btn-solid" href={wa("Hi, I am looking for an Eldeco project. Please help me find the right home.")} target="_blank" rel="noopener">Ask on WhatsApp</a>
              </div>
            )}
          </div>
          {!filtering ? (
            <div className="hp-viewall">
              {expanded ? (
                <a className="btn btn-outline" href="/projects.html">View All Projects</a>
              ) : (
                <button type="button" className="btn btn-outline" onClick={() => setExpanded(true)}>View All Projects</button>
              )}
            </div>
          ) : null}
          <p className="hp-note">Project status and availability subject to confirmation. Images for reference.</p>
        </div>
      </section>

      <section className="hp-cream">
        <div className="wrap">
          <div className="sec-head">
            <h2>Explore Eldeco Projects by Location</h2>
            <div className="gold-rule"></div>
            <p>From established residential sectors to emerging neighbourhoods, compare Eldeco residential projects in <strong>Noida, Greater Noida</strong> and <strong>Yamuna Expressway</strong> to find the right location for your next home.</p>
          </div>
          <div className="hp-3grid">
            {[
              { tag: "NOIDA", img: "loc-noida", title: "Eldeco Projects in Noida", text: "Explore 2, 3 and 4 BHK homes across Sector 150, Sector 119 and other established residential locations.", href: "/areas/noida.html", label: "Explore Noida Projects →" },
              { tag: "GREATER NOIDA", img: "loc-gn", title: "Eldeco Projects in Greater Noida", text: "Discover premium apartments in Sector 12, Omicron 1A and Sigma 3, with options for modern family living.", href: "/areas/greater-noida.html", label: "Explore Greater Noida Projects →" },
              { tag: "YAMUNA EXPRESSWAY", img: "loc-ye", title: "Eldeco Projects on Yamuna Expressway", text: "Explore residential projects in Sector 22D along the Yamuna Expressway corridor.", href: "/areas/yamuna-expressway.html", label: "Explore Yamuna Expressway Projects →" },
            ].map((c) => (
              <article className="hp-lcard" key={c.tag}>
                <div className="hp-lcard-img">
                  <img src={`/assets/images/home/${c.img}.webp`} alt={`${c.title} — illustrative image`} loading="lazy" />
                  <span className="hp-illus">Illustrative image</span>
                </div>
                <div className="hp-lcard-body">
                  <span className="hp-tag">{c.tag}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <a className="btn btn-solid" href={c.href}>{c.label}</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <h2>Find a Home That Fits Your Lifestyle</h2>
            <div className="gold-rule"></div>
            <p>Explore <strong>2 BHK, 3 BHK</strong> and <strong>4 BHK</strong> flats in <strong>Noida</strong> and <strong>Greater Noida</strong>. Compare layouts and find the right space for your family.</p>
          </div>
          <div className="hp-3grid">
            {[
              { img: "bhk2", title: "2 BHK Flats in Noida", text: "Well-planned homes for first-time buyers, couples and small families.", href: "/2-bhk-flats-in-noida.html", label: "Explore 2 BHK Flats →" },
              { img: "bhk3", title: "3 BHK Flats in Noida & Greater Noida", text: "Comfortable family homes with extra space for work, relaxation and everyday living.", href: "/3-bhk-flats-in-noida.html", label: "Explore 3 BHK Flats →" },
              { img: "bhk4", title: "4 BHK Flats in Noida & Greater Noida", text: "Spacious residences for families seeking larger layouts, privacy and modern comforts.", href: "/4-bhk-flats-in-noida.html", label: "Explore 4 BHK Flats →" },
            ].map((c) => (
              <article className="hp-lcard" key={c.img}>
                <div className="hp-lcard-img">
                  <img src={`/assets/images/home/${c.img}.webp`} alt={`${c.title} — illustrative interior`} loading="lazy" />
                  <span className="hp-illus">Illustrative interior</span>
                </div>
                <div className="hp-lcard-body">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <a className="btn btn-solid" href={c.href}>{c.label}</a>
                </div>
              </article>
            ))}
          </div>
          <nav className="hp-textlinks" aria-label="BHK pages">
            <a href="/2-bhk-flats-in-noida.html">2 BHK in Noida</a><i>|</i>
            <a href="/3-bhk-flats-in-noida.html">3 BHK in Noida</a><i>|</i>
            <a href="/3-bhk-flats-in-greater-noida.html">3 BHK in Greater Noida</a><i>|</i>
            <a href="/4-bhk-flats-in-noida.html">4 BHK in Noida</a><i>|</i>
            <a href="/4-bhk-flats-in-greater-noida.html">4 BHK in Greater Noida</a>
          </nav>
        </div>
      </section>

      <section className="hp-cream">
        <div className="wrap hp-split">
          <div className="hp-photo hp-about-photo">
            <img src="/assets/images/home/about.webp" alt="Eldeco residential community with landscaped gardens — illustrative image" loading="lazy" />
            <span className="hp-illus">Illustrative image</span>
          </div>
          <div className="hp-about">
            <span className="eyebrow">ABOUT THE DEVELOPER</span>
            <h2>About Eldeco Group</h2>
            <div className="gold-rule"></div>
            <h3>Four Decades of Real Estate Development</h3>
            <p>Established in 1985, Eldeco Group has developed residential communities, townships and commercial properties across North India.</p>
            <p>Explore <strong>Eldeco residential projects in Noida, Greater Noida and Yamuna Expressway</strong>, including apartments designed for different family needs, lifestyles and budgets.</p>
            <div className="hp-about-stats">
              <div><b>Since 1985</b><span>Real Estate Legacy</span></div>
              <div><b>175+</b><span>Projects Delivered</span></div>
              <div><b>30,000+</b><span>Customers</span></div>
            </div>
            <a className="btn btn-solid" href="/about.html">Read More About Eldeco Group →</a>
            <p className="hp-thirdparty">This is a third party property guide about the developer. We are not affiliated with Eldeco Group and do not have any official status with the builder.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap hp-why-grid">
          <div className="hp-photo hp-why-photo">
            <img src="/assets/images/home/why.webp" alt="Eldeco clubhouse and landscaped greens — illustrative image" loading="lazy" />
            <span className="hp-illus">Illustrative image</span>
          </div>
          <div className="hp-why-copy">
            <h2>Why Choose an Eldeco Home?</h2>
            <div className="gold-rule"></div>
            <p>When comparing <strong>residential projects in Noida and Greater Noida</strong>, consider everyday convenience, home layouts, connectivity and lifestyle amenities.</p>
            <div className="hp-why-items">
              {WHY.map((w) => (
                <div className="hp-why-item" key={w.t}>
                  <Icon d={w.d} />
                  <h3>{w.t}</h3>
                  <p>{w.p}</p>
                </div>
              ))}
            </div>
            <p className="hp-why-foot">Features and amenities vary by project.</p>
          </div>
        </div>
      </section>

      <section className="hp-cream" id="faq">
        <div className="wrap hp-faq-grid">
          <div className="hp-faq-left">
            <span className="eyebrow"></span>
            <h2>Frequently Asked Questions</h2>
            <p>Find answers about Eldeco residential projects, apartment configurations, pricing and site visits across Noida, Greater Noida and Yamuna Expressway.</p>
            <div className="hp-photo hp-faq-photo">
              <img src="/assets/images/home/faq.webp" alt="Eldeco apartment balconies and greens — illustrative image" loading="lazy" />
              <span className="hp-illus">Illustrative image</span>
            </div>
          </div>
          <div>
            {HOME_FAQS.map((f, i) => (
              <div className={`hp-faq-item${openFaq === i ? " open" : ""}`} key={f.q}>
                <button type="button" className="hp-faq-q" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span>{f.q}</span>
                  <span aria-hidden="true">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i ? <div className="hp-faq-a">{f.a}</div> : null}
              </div>
            ))}
            <p className="hp-faq-line">This property guide is operated by an authorized channel partner, not the official developer website.</p>
          </div>
        </div>
      </section>

      <section id="enquire" style={{ padding: 0 }}>
        <div className="hp-form-grid">
          <div className="hp-form-panel">
            <div className="gold-rule" style={{ margin: 0 }}></div>
            <h2>Find Your Next Home with Confidence</h2>
            <p>Interested in Eldeco projects in Noida, Greater Noida or Yamuna Expressway? Request the latest price details, floor plans and project availability, or schedule a site visit.</p>
            <ul className="hp-checks">
              <li><i>✓</i> Request Price &amp; Floor Plans</li>
              <li><i>✓</i> Check Unit Availability</li>
              <li><i>✓</i> Schedule a Site Visit</li>
            </ul>
            <div className="hp-form-contact">
              <a className="hp-call" href={`tel:+91${PHONE}`}>📞 Call +91 87997 56026</a>
              <a className="btn btn-wa" href={wa("Hi, I am interested in Eldeco projects. Please share price details and availability.")} target="_blank" rel="noopener">Chat on WhatsApp</a>
            </div>
            <div className="hp-form-photo">
              <img src="/assets/images/home/form.webp" alt="Landscaped gardens at an Eldeco residential project — illustrative image" loading="lazy" />
              <span className="hp-illus">Illustrative image</span>
            </div>
          </div>
          <div className="hp-form-side">
            <h2>Express Your Interest</h2>
            <div className="gold-rule"></div>
            <HomeForm />
          </div>
        </div>
      </section>

      <footer className="hp-foot">
        <div className="wrap">
          <div className="hp-cta">
            <div>
              <h2>Looking for your next home?</h2>
              <p>Get project details, pricing and site visit assistance.</p>
            </div>
            <div className="hp-cta-btns">
              <a className="btn btn-gold" href={`tel:+91${PHONE}`}>📞 Call +91 87997 56026</a>
              <a className="btn btn-wa" href={wa("Hi, I am interested in Eldeco projects. Please share details.")} target="_blank" rel="noopener">WhatsApp Us</a>
            </div>
          </div>
          <div className="hp-foot-grid">
            <div className="hp-foot-brand">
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
          <p className="hp-disclaimer">
            <strong>Disclaimer:</strong> eldecogrp.com is operated by an authorized channel partner and is not the official Eldeco Group website. Project details, prices, availability and images are for reference and should be independently verified before purchase.
          </p>
          <div className="hp-legal">
            <span>© 2026 eldecogrp.com</span>
            <span className="ext">
              <a href="https://www.eldecogroup.com/" target="_blank" rel="noopener">Official Developer Website ↗</a>
              <span>|</span>
              <a href="https://www.up-rera.in/" target="_blank" rel="noopener">Verify UP RERA ↗</a>
            </span>
          </div>
        </div>
      </footer>

      {toast ? <div className="hp-toast" role="status" aria-live="polite">{toast}</div> : null}
    </div>
  );
}
