import React, { useState } from "react";
import { PHONE, WA } from "../config.js";
import { Breadcrumbs } from "../components/Layout.jsx";
import { NewHeader, NewFooter, ND_CSS } from "../components/NewLayout.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";
import { NOIDA_2BHK_FAQS, NOIDA_3BHK_FAQS, GREATER_NOIDA_3BHK_FAQS } from "../data/landing.js";
import { PROJECTS } from "../data/projects.js";
import { NEW_DESIGN_PAGES } from "./designConfigs.jsx";

// Page-scoped redesign of /2-bhk-flats-in-noida.html from the owner's
// design-reference images. Every heading, card, button, tab, accordion and
// form is real coded content; photos are crops of the reference photo areas
// or each project's own hero image. Other landing pages keep the shared
// template below.
const noidaStyles = `
.noida2{--n-green:#076b45;--n-green2:#0a7d4f;--n-dark:#0b3d2a;--n-ink:#123b2c;--n-muted:#4c5f57;--n-bg:#eef5ec;--n-line:#dce7dc;--n-gold:#d9a93f;color:var(--n-ink);background:#fff}
.noida2 *{box-sizing:border-box}
.noida2 .n-wrap{max-width:1240px;width:calc(100% - 48px);margin:0 auto}
.noida2 .n-section{padding:64px 0}
.noida2 h1,.noida2 h2,.noida2 h3{color:var(--n-ink);line-height:1.16;margin:0 0 14px;overflow-wrap:break-word}
.noida2 img{max-width:100%}
.noida2 h1{font-size:clamp(36px,3.7vw,53px);font-weight:800;letter-spacing:-1.2px;text-wrap:balance}
.noida2 h2{font-size:clamp(28px,3.1vw,40px);font-weight:800;letter-spacing:-.6px}
.noida2 h3{font-size:19px;font-weight:750}
.noida2 p{font-size:16px;line-height:1.68;margin:0 0 14px;color:var(--n-muted)}
.noida2 .n-eyebrow{font-size:13px;font-weight:800;letter-spacing:1.6px;color:var(--n-green);margin:0 0 12px;text-transform:uppercase}
.noida2 .n-eyebrow.n-rule::after{content:"";display:block;width:54px;height:3px;background:var(--n-gold);margin-top:10px;border-radius:2px}
.noida2 .n-center{text-align:center;max-width:860px;margin:0 auto 34px}
.noida2 .n-center .n-eyebrow{display:flex;align-items:center;justify-content:center;gap:16px}
.noida2 .n-center .n-eyebrow::before,.noida2 .n-center .n-eyebrow::after{content:"";width:52px;height:2px;background:var(--n-gold)}
.noida2 .n-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;border:1.5px solid var(--n-green);background:var(--n-green);color:#fff;padding:13px 26px;min-height:50px;border-radius:9px;font-size:15px;font-weight:700;cursor:pointer;transition:background .15s}
.noida2 .n-btn:hover{background:var(--n-green2)}
.noida2 .n-btn-outline{background:#fff;color:var(--n-green)}
.noida2 .n-btn-outline:hover{background:var(--n-bg)}
.noida2 .n-btn-white{background:#fff;border-color:#fff;color:var(--n-green)}
.noida2 .n-btn-white:hover{background:var(--n-bg)}
.noida2 .n-btn-ghost{background:transparent;border-color:#fff;color:#fff}
.noida2 .n-btn-ghost:hover{background:rgba(255,255,255,.14)}
.noida2 .n-actions{display:flex;gap:14px;flex-wrap:wrap;margin:26px 0 22px}
.noida2 a:focus-visible,.noida2 button:focus-visible,.noida2 summary:focus-visible{outline:3px solid var(--n-gold);outline-offset:3px}
.noida2 #projects,.noida2 #enquire,.noida2 #noida-price{scroll-margin-top:96px}
/* Hero */
.noida2 .n-hero{position:relative;overflow:hidden;background:linear-gradient(100deg,#f4f8ef 0%,#e9f2e4 55%,#dfeccf 100%)}
.noida2 .n-hero-grid{display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);min-height:520px}
.noida2 .n-hero-copy{padding:26px 10px 44px max(24px,calc((100vw - 1240px)/2));align-self:center;position:relative;z-index:2}
.noida2 .n-crumb{font-size:13.5px;color:var(--n-muted);margin-bottom:38px}
.noida2 .n-crumb a{color:var(--n-muted);text-decoration:none}
.noida2 .n-crumb strong{color:var(--n-green)}
.noida2 .n-hero-copy p.n-lead{font-size:17px;max-width:520px}
.noida2 .n-call{display:inline-flex;align-items:center;gap:12px;text-decoration:none;color:var(--n-ink);font-size:18px;font-weight:750}
.noida2 .n-call .n-call-ico{width:42px;height:42px;border-radius:50%;background:#dcead2;color:var(--n-green);display:inline-flex;align-items:center;justify-content:center;flex:none}
.noida2 .n-hero-photo{position:relative;overflow:hidden;border-radius:50% 0 0 50%/62% 0 0 62%;margin-left:26px}
.noida2 .n-hero-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
/* Feature strip */
.noida2 .n-strip{background:var(--n-dark);color:#fff}
.noida2 .n-strip .n-wrap{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.noida2 .n-strip-item{display:flex;align-items:center;justify-content:center;gap:14px;padding:22px 12px;font-weight:700;font-size:16px;line-height:1.3}
.noida2 .n-strip-item + .n-strip-item{border-left:1px solid rgba(255,255,255,.22)}
.noida2 .n-strip-item svg{color:#cfe3c8;flex:none}
/* Why choose */
.noida2 .n-split{display:grid;grid-template-columns:minmax(0,44fr) minmax(0,56fr);gap:56px;align-items:center}
.noida2 .n-split>*{min-width:0}
.noida2 .n-why-photo{position:relative;margin:18px 0 0 18px}
.noida2 .n-why-photo::before{content:"";position:absolute;inset:-18px auto auto -18px;width:180px;height:180px;border-top:22px solid var(--n-green);border-left:22px solid var(--n-green);border-top-left-radius:34px}
.noida2 .n-why-photo img{width:100%;height:430px;object-fit:cover;border-radius:22px;display:block;position:relative}
.noida2 .n-benefits{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:26px 30px;margin-top:30px}
.noida2 .n-benefit{display:flex;gap:14px;min-width:0}
.noida2 .n-benefit .n-ico{width:52px;height:52px;flex:none;border-radius:12px;background:#e3efe0;color:var(--n-green);display:flex;align-items:center;justify-content:center}
.noida2 .n-benefit h3{font-size:16.5px;margin-bottom:4px}
.noida2 .n-benefit p{font-size:14px;margin:0;line-height:1.55}
/* Popular searches */
.noida2 .n-popular{margin-top:52px;background:var(--n-bg);border-radius:16px;padding:14px;display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.noida2 .n-popular .n-pop-label{background:var(--n-green);color:#fff;font-weight:750;font-size:14px;padding:11px 18px;border-radius:10px;flex:none}
.noida2 .n-popular a{background:#fff;border:1px solid var(--n-line);color:var(--n-ink);text-decoration:none;font-size:13px;font-weight:600;padding:10px 12px;border-radius:999px;white-space:nowrap}
.noida2 .n-popular a:hover{border-color:var(--n-green);color:var(--n-green)}
/* Featured projects */
.noida2 .n-tint{background:linear-gradient(180deg,#f5f9f1,#eef5ec)}
.noida2 .n-tabs{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:0 0 34px}
.noida2 .n-tabs button{border:1.5px solid #b9d2bd;color:var(--n-ink);background:#fff;border-radius:999px;padding:11px 30px;font:inherit;font-size:14.5px;font-weight:650;cursor:pointer;min-height:46px}
.noida2 .n-tabs button[aria-pressed="true"]{background:var(--n-green);border-color:var(--n-green);color:#fff}
.noida2 .n-empty-note{max-width:860px;margin:0 auto 30px;background:#fff8e6;border:1.5px solid var(--n-gold);border-radius:14px;padding:18px 22px;font-size:15.5px;line-height:1.65;color:var(--n-ink);text-align:center}
.noida2 .n-grid4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.noida2 .n-pcard{background:#fff;border:1px solid var(--n-line);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 8px 22px rgba(11,61,42,.07)}
.noida2 .n-pcard-media{position:relative}
.noida2 .n-pcard-media img{width:100%;height:188px;object-fit:cover;display:block}
.noida2 .n-badge{position:absolute;top:14px;left:14px;font-size:12.5px;font-weight:750;padding:5px 14px;border-radius:999px;background:#dff0da;color:var(--n-green)}
.noida2 .n-badge-ongoing{background:#f3d98b;color:#5c4303}
.noida2 .n-pcard-body{padding:18px 18px 20px;display:flex;flex-direction:column;flex:1}
.noida2 .n-pcard-body h3{font-size:17.5px;margin-bottom:8px}
.noida2 .n-loc{display:flex;align-items:center;gap:7px;color:var(--n-muted);font-size:14.5px;margin:0 0 14px}
.noida2 .n-loc svg{color:var(--n-green);flex:none}
.noida2 .n-config{display:flex;align-items:center;gap:10px;background:var(--n-bg);border-radius:9px;padding:11px 14px;font-size:14px;font-weight:650;color:var(--n-ink);margin-bottom:16px}
.noida2 .n-config svg{color:var(--n-green);flex:none}
.noida2 .n-pcard .n-btn{margin-top:auto;width:100%}
/* Locations */
.noida2 .n-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
.noida2 .n-lcard{background:#fff;border:1px solid var(--n-line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 8px 22px rgba(11,61,42,.06)}
.noida2 .n-lcard-media{position:relative}
.noida2 .n-lcard-media img{width:100%;height:205px;object-fit:cover;display:block}
.noida2 .n-lcard-media .n-badge{top:16px;left:16px;background:var(--n-green);color:#fff;display:inline-flex;align-items:center;gap:6px;padding:7px 16px;font-size:13px}
.noida2 .n-lcard-body{padding:22px;display:flex;flex-direction:column;flex:1}
.noida2 .n-lcard-body p{font-size:14.5px}
.noida2 .n-lfeats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;background:var(--n-bg);border-radius:12px;padding:14px 8px;margin:6px 0 20px;text-align:center}
.noida2 .n-lfeats div{font-size:12px;font-weight:650;color:var(--n-ink);line-height:1.35}
.noida2 .n-lfeats svg{color:var(--n-green);display:block;margin:0 auto 6px}
.noida2 .n-lcard .n-btn{margin:auto auto 0;min-width:190px}
/* Price */
.noida2 .n-price-feats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;max-width:1080px;margin:0 auto 40px}
.noida2 .n-price-feat{display:flex;align-items:center;gap:14px;font-weight:700;font-size:15.5px;line-height:1.35}
.noida2 .n-price-feat .n-ico{width:54px;height:54px;flex:none;border-radius:13px;background:#e3efe0;color:var(--n-green);display:flex;align-items:center;justify-content:center}
.noida2 .n-price-grid{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);gap:28px;align-items:stretch}
.noida2 .n-price-grid>*{min-width:0}
.noida2 .n-table-card{border:1px solid var(--n-line);border-radius:16px;overflow:hidden;background:#fff;align-self:start}
.noida2 .n-table-card h3{background:var(--n-green);color:#fff;margin:0;padding:17px 22px;font-size:18px}
.noida2 .n-table-scroll{overflow-x:auto}
.noida2 table{width:100%;border-collapse:collapse;text-align:left;min-width:480px}
.noida2 th{background:#e8f2e6;color:var(--n-ink);font-size:14px;padding:14px 18px}
.noida2 td{padding:17px 18px;border-top:1px solid var(--n-line);font-size:15px;color:var(--n-ink);vertical-align:middle}
.noida2 .n-status{display:inline-block;background:#e7f3e2;color:var(--n-green);font-weight:650;font-size:13px;padding:5px 14px;border-radius:999px;white-space:nowrap}
.noida2 .n-status-ongoing{background:#fbf0d2;color:#7a5a05}
.noida2 .n-onreq{font-weight:800;color:var(--n-green);white-space:nowrap}
.noida2 .n-onreq a{color:inherit;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1.5px;cursor:pointer}
.noida2 .n-onreq a:hover{color:var(--n-green2)}
.noida2 .n-note{font-size:13.5px;margin-top:16px}
.noida2 .n-ready{border-radius:18px;overflow:hidden;background:var(--n-dark);color:#fff;display:flex;flex-direction:column}
.noida2 .n-ready img{width:100%;height:228px;object-fit:cover;display:block}
.noida2 .n-ready-body{padding:24px 26px 28px;border-radius:28px 28px 0 0;margin-top:-26px;background:var(--n-dark);position:relative;flex:1}
.noida2 .n-ready h3{color:#fff;font-size:21px}
.noida2 .n-ready p{color:#d7e8d8;font-size:14.5px}
.noida2 .n-ready .n-btn{margin-top:8px}
/* FAQ + form */
.noida2 .n-faq-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:34px;align-items:start}
.noida2 details{border:1px solid var(--n-line);border-radius:11px;margin-bottom:12px;overflow:hidden;background:#fff}
.noida2 summary{cursor:pointer;padding:17px 20px;font-weight:700;font-size:15.5px;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:14px;color:var(--n-ink)}
.noida2 summary::-webkit-details-marker{display:none}
.noida2 summary::after{content:"+";font-size:22px;line-height:1;color:var(--n-green);flex:none}
.noida2 details[open] summary{background:linear-gradient(90deg,var(--n-green),var(--n-green2));color:#fff}
.noida2 details[open] summary::after{content:"−";color:#fff}
.noida2 details .n-faq-a{padding:17px 20px;background:#f2f7ef}
.noida2 details .n-faq-a p{margin:0;font-size:14.5px}
.noida2 .n-enquire{position:relative;border-radius:18px;overflow:hidden;background:linear-gradient(120deg,#0a5c3c 0%,#0b3d2a 78%);color:#fff}
.noida2 .n-enquire-photo{position:absolute;top:0;right:0;bottom:0;width:21%}
.noida2 .n-enquire-photo img{width:100%;height:100%;object-fit:cover;display:block}
.noida2 .n-enquire-inner{position:relative;padding:30px 24% 30px 32px}
.noida2 .n-enquire h2{color:#fff;font-size:29px;display:flex;align-items:center;gap:14px}
.noida2 .n-enquire h2 svg{color:var(--n-gold);flex:none}
.noida2 .n-enquire .n-enquire-sub{color:#d7e8d8;font-size:14.5px;margin-bottom:20px}
.noida2 .n2-form{display:flex;flex-direction:column;gap:13px;background:transparent;border:0;box-shadow:none;padding:0;border-radius:0}
.noida2 .n2-form label{margin:0;font-weight:400}
.noida2 .n2-form-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:13px}
.noida2 .n2-form label{display:block;margin:0}
.noida2 .n2-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.noida2 .n2-form input[type="text"],.noida2 .n2-form input[type="tel"],.noida2 .n2-form input[type="email"],.noida2 .n2-form select,.noida2 .n2-form textarea{width:100%;border:0;border-radius:9px;padding:14px 16px;margin:0;font:inherit;font-size:14.5px;color:var(--n-ink);background:#fff;min-height:50px}
.noida2 .n2-form textarea{resize:vertical;min-height:76px}
.noida2 .n2-consent{display:flex;gap:9px;align-items:flex-start;font-size:11.5px;line-height:1.5;color:#cfe3d2;cursor:pointer}
.noida2 .n2-consent input{margin-top:2px;flex:none;width:16px;height:16px;accent-color:var(--n-gold)}
.noida2 .n2-submit{border:0;border-radius:9px;background:linear-gradient(90deg,#e8c15c,#d9a93f);color:#2c2103;font:inherit;font-size:16px;font-weight:800;padding:15px 20px;min-height:54px;cursor:pointer}
.noida2 .n2-submit:disabled{opacity:.65;cursor:wait}
.noida2 .n-faq-feats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;background:var(--n-bg);border-radius:16px;padding:20px 26px;margin-top:44px}
.noida2 .n-faq-feat{display:flex;align-items:center;gap:12px;font-weight:700;font-size:14.5px;line-height:1.35}
.noida2 .n-faq-feat svg{color:var(--n-green);flex:none}
/* CTA */
.noida2 .n-cta{display:grid;grid-template-columns:minmax(0,56fr) minmax(0,44fr);overflow:hidden;border-radius:20px;background:linear-gradient(100deg,#0a5c3c,#0b3d2a);margin:8px 0 64px}
.noida2 .n-cta-copy{padding:46px 48px}
.noida2 .n-cta .n-eyebrow{color:#cfe3c8}
.noida2 .n-cta h2{color:#fff}
.noida2 .n-cta p{color:#d7e8d8;max-width:520px}
.noida2 .n-cta-photo{position:relative;overflow:hidden;border-radius:46% 0 0 0/64% 0 0 0;background:var(--n-dark)}
.noida2 .n-cta-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
@media(max-width:1020px){
  .noida2 .n-grid4{grid-template-columns:repeat(2,minmax(0,1fr))}
  .noida2 .n-split{gap:36px}
  .noida2 .n-price-feats{grid-template-columns:repeat(2,minmax(0,1fr))}
  .noida2 .n-faq-feats{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:760px){
  .noida2 .n-wrap{width:calc(100% - 32px)}
  .noida2 .n-section{padding:44px 0}
  .noida2 .n-hero-grid{grid-template-columns:1fr;min-height:0}
  .noida2 .n-hero-copy{padding:20px 18px 30px}
  .noida2 h1{font-size:34px;white-space:normal}
  .noida2 .n-crumb{margin-bottom:24px}
  .noida2 .n-hero-photo{height:290px;margin-left:0;border-radius:0}
  .noida2 .n-strip .n-wrap{grid-template-columns:1fr 1fr}
  .noida2 .n-strip-item{justify-content:flex-start;font-size:14.5px;padding:16px 10px}
  .noida2 .n-strip-item:nth-child(3){border-left:0}
  .noida2 .n-split,.noida2 .n-price-grid,.noida2 .n-faq-grid,.noida2 .n-cta{grid-template-columns:1fr}
  .noida2 .n-why-photo img{height:290px}
  .noida2 .n-benefits{grid-template-columns:1fr;gap:18px}
  .noida2 .n-grid4,.noida2 .n-grid3{grid-template-columns:1fr}
  .noida2 .n-pcard-media img{height:210px}
  .noida2 .n-price-feats{grid-template-columns:1fr}
  .noida2 table{min-width:0}
  .noida2 th,.noida2 td{padding:11px 8px;font-size:12.5px;overflow-wrap:break-word}
  .noida2 .n-status{white-space:normal;padding:4px 9px}
  .noida2 .n-onreq{white-space:normal}
  .noida2 .n-enquire-photo{display:none}
  .noida2 .n-enquire-inner{padding:26px 20px}
  .noida2 .n2-form-row{grid-template-columns:1fr}
  .noida2 .n-faq-feats{grid-template-columns:1fr;padding:18px 20px}
  .noida2 .n-cta-copy{padding:30px 24px}
  .noida2 .n-cta-photo{height:230px;border-radius:0}
  .noida2 .n-actions .n-btn{flex:1;white-space:nowrap;padding:13px 10px;font-size:14px}
}
`;

const ICONS = {
  building: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M2 21h20M16 9h3a1 1 0 0 1 1 1v11M8 7h2m-2 4h2m-2 4h2m4-8h0m0 4h0m0 4h0",
  pin: "M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  key: "M14 10a4.5 4.5 0 1 0-4.4 5.2L3 21.8V17h3.4v-3.4h3.4l1.5-1.5A4.5 4.5 0 0 0 14 10zM15.5 8.5h.01",
  leaf: "M5 19C5 10 11 4 20 4c0 9-5 15-13 15M5 19c3-6 7-10 12-12",
  road: "M6 21 10 3M18 21 14 3M12 18v-2.5M12 12V9.5M12 6V4",
  cap: "M12 4 2 9l10 5 10-5-10-5zM6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5",
  chart: "M4 20V10M10 20V4M16 20v-8M22 20H2M16 6l5-3",
  sofa: "M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 13a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3zM6 20v-2m12 2v-2",
  coins: "M12 3v18M7 7.5c0-1.4 2.2-2.5 5-2.5s5 1.1 5 2.5-2.2 2.5-5 2.5-5 1.1-5 2.5 2.2 2.5 5 2.5 5-1.1 5-2.5",
  phone: "M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3zM9 12l2 2 4-4",
  refresh: "M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5",
  users: "M16 19a4 4 0 0 0-8 0M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19 19a3.5 3.5 0 0 0-3-3.5M17.5 4.6a3.5 3.5 0 0 1 0 6.3",
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5m-5 4h5",
  home: "M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6",
};

function Ico({ name, size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

const CONFIG_LABEL = {
  "eldeco-live-by-the-greens": "2 & 3 BHK Apartments",
  "eldeco-aamantran": "2 – 4 BHK Apartments",
  "eldeco-edge": "1 – 2 BHK Apartments",
  "eldeco-inspire": "2 – 3 BHK + Study Apartments",
  "eldeco-olympia": "2 – 3 BHK Apartments",
  "eldeco-sylvan-view": "3 – 4 BHK Duplex Penthouses",
  "eldeco-7-peaks-residences": "3 & 4 BHK Residences",
  "eldeco-quintessence": "3 & 4 BHK Apartments",
  "eldeco-la-vida-bella": "3 & 4 BHK Premium Residences",
  "eldeco-mystic-greens": "2 & 3 BHK Apartments",
  "eldeco-the-castle": "3 BHK Apartments",
  "eldeco-riviera": "2 & 3 BHK Apartments",
  "eldeco-echoes-of-eden": "3 BHK VRV Air-Conditioned Homes",
  "eldeco-whispers-of-wonder": "3 BHK VRV Air-Conditioned Homes",
  "eldeco-ballads-of-bliss": "3 BHK Premium Residences",
  "eldeco-magnolia-park": "Residential Apartments",
  "eldeco-the-studio": "Studio Apartments",
  "eldeco-utopia": "Premium Residences",
  "eldeco-the-klasse": "Premium Residences",
  "eldeco-ananda": "Premium Homes",
  "eldeco-golf-view-apartments": "Residential Apartments",
  "eldeco-residency-greens": "Residential Apartments",
  "eldeco-green-meadows": "Residential Apartments",
};

// Config for the coded BHK landing design (approved on 2 BHK Noida,
// reused for both 3 BHK pages with text/images changed per page).
// Every project fact below matches src/data/projects.js / landing.js.
const BHK_PAGES = {
  "2-bhk-flats-in-noida": {
    city: "Noida",
    areaHref: "/areas/noida.html",
    crumb: "2 BHK Flats in Noida",
    eyebrow: "Discover Your Ideal Home in Noida",
    h1: "2 BHK Flats in Noida",
    lead: "Explore thoughtfully designed 2 BHK apartments by Eldeco, with modern amenities, excellent connectivity and a comfortable lifestyle.",
    heroImg: "/assets/images/landing/2bhk-hero.webp",
    heroAlt: "Eldeco residential towers with landscaped greens in Noida",
    strip: [["building", "Premium Apartments"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Noida",
    whyTitle: "Why Choose a 2 BHK Flat in Noida?",
    whyImg: "/assets/images/landing/2bhk-living.webp",
    whyAlt: "Living room of a 2 BHK flat in Noida",
    whyBody: (
      <>
        Looking to buy a <strong>2 BHK flat in Noida</strong>? Noida offers a perfect mix of modern
        infrastructure, excellent connectivity and a quality lifestyle. From{" "}
        <strong>2 BHK apartments in Noida</strong> for end-use to investment options, the city has a wide
        range of choices including <strong>ready-to-move 2 BHK flats in Noida</strong> and new residential
        projects in prime locations like <strong>Sector 150, Sector 119</strong> and the{" "}
        <strong>Noida Expressway</strong>.
      </>
    ),
    benefits: [
      ["road", "Excellent Connectivity", "Seamless access to metro, expressways and major roads."],
      ["leaf", "Green & Planned Sectors", "Well-developed, low-density residential neighbourhoods."],
      ["cap", "Top Social Infrastructure", "Reputed schools, hospitals, malls and everyday conveniences."],
      ["chart", "Strong Investment Value", "Growing demand for quality homes and long-term appreciation."],
    ],
    popular: [
      ["2 BHK Flats in Noida", "#projects", "all"],
      ["2 BHK Apartments in Noida", "#projects", "all"],
      ["Buy 2 BHK Flat in Noida", "#enquire", null],
      ["Noida 2 BHK Flat Price", "#noida-price", null],
      ["2 BHK Ready-to-Move Flats in Noida", "#projects", "completed"],
    ],
    featuredTitle: "Featured 2 BHK Projects in Noida",
    featuredBody: (
      <>
        Discover Eldeco's residential projects offering well-designed <strong>2 BHK flats in Noida</strong>{" "}
        across prime locations, with modern amenities, trusted development and a quality living environment.
      </>
    ),
    ongoingLabel: "Ongoing Projects",
    locationsTitle: "Best Locations to Buy 2 BHK Flats in Noida",
    locationsBody: "Choose from Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: (bySlug) => [
      {
        name: "Sector 150", badge: "Sector 150, Noida",
        img: bySlug["eldeco-live-by-the-greens"]?.images.hero,
        alt: "Eldeco Live By The Greens, Sector 150, Noida",
        text: "A green and well-planned sector with premium residential developments, wide roads and easy access to the Noida–Greater Noida Expressway.",
        feats: [["leaf", "Green Surroundings"], ["road", "Smooth Connectivity"], ["building", "Modern Communities"]],
        href: "/projects/eldeco-live-by-the-greens.html",
      },
      {
        name: "Sector 119", badge: "Sector 119, Noida",
        img: bySlug["eldeco-aamantran"]?.images.hero,
        alt: "Eldeco Aamantran, Sector 119, Noida",
        text: "A well-established residential hub in Noida with quality apartment options, social infrastructure and a peaceful living environment.",
        feats: [["cap", "Reputed Schools"], ["shield", "Healthcare Facilities"], ["building", "Retail & Daily Needs"]],
        href: "#projects", filter: "completed",
      },
      {
        name: "Noida Expressway", badge: "Noida Expressway",
        img: "/assets/images/landing/2bhk-expressway.webp",
        alt: "Noida Expressway residential corridor",
        text: "A high-growth corridor offering excellent connectivity, modern residential projects and easy access to key business and leisure hubs.",
        feats: [["road", "Metro Access"], ["refresh", "Quick Connectivity"], ["chart", "High Growth Potential"]],
        href: "/projects/eldeco-olympia.html",
      },
    ],
    priceTitle: "2 BHK Flat Price in Noida",
    priceBody: (
      <>
        Compare residential options across key locations, project status and configurations to find a{" "}
        <strong>2 BHK home</strong> that fits your needs.
      </>
    ),
    priceTableTitle: "2 BHK Flats in Noida – Price Overview",
    priceRows: [
      ["Sector 150, Noida", "Ongoing Project", true, "2 & 3 BHK"],
      ["Sector 119, Noida", "Completed Project", false, "2 – 4 BHK"],
      ["Sector 93A, Noida", "Completed Project", false, "2 – 3 BHK"],
    ],
    priceNote: <>Prices and availability are subject to change. Get the latest details for <strong>2 BHK flats in Noida</strong> by connecting with our team.</>,
    ready: {
      img: "/assets/images/landing/2bhk-ready.webp",
      alt: "Ready-to-move 2 BHK flat living room in Noida",
      title: "Ready-to-Move 2 BHK Flats in Noida",
      body: "Explore completed Eldeco projects with resale and immediate possession options in prime locations.",
      btn: "Check Availability →",
    },
    faqSub: "Get answers to common queries about 2 BHK flats in Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: NOIDA_2BHK_FAQS,
    formProject: "2 BHK Flats in Noida",
    enquireSlug: "eldeco-live-by-the-greens",
    ctaTitle: "Explore 2 BHK Flats in Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Noida.",
    ctaImg: "/assets/images/landing/2bhk-cta.webp",
    ctaAlt: "Eldeco residential towers in Noida at dusk",
  },
  "3-bhk-flats-in-noida": {
    city: "Noida",
    areaHref: "/areas/noida.html",
    crumb: "3 BHK Flats in Noida",
    eyebrow: "Discover Your Ideal Home in Noida",
    h1: "3 BHK Flats in Noida",
    lead: "Explore spacious 3 BHK apartments by Eldeco in Sector 150, Sector 119 and Sector 93A Expressway — ongoing and ready-to-move options with modern amenities.",
    heroImg: "/assets/images/projects/eldeco-live-by-the-greens/gallery-1.webp",
    heroAlt: "Eldeco Live By The Greens entrance and landscaped greens, Sector 150, Noida",
    strip: [["building", "Spacious Apartments"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Noida",
    whyTitle: "Why Choose a 3 BHK Flat in Noida?",
    whyImg: "/assets/images/projects/eldeco-live-by-the-greens/gallery-3.webp",
    whyAlt: "Clubhouse lounge at Eldeco Live By The Greens, Sector 150, Noida",
    whyBody: (
      <>
        Looking to buy a <strong>3 BHK flat in Noida</strong>? A 3 BHK gives growing families an extra room for
        parents, children or work from home, without leaving the city's best-connected sectors. Eldeco{" "}
        <strong>3 BHK apartments in Noida</strong> range from the ongoing{" "}
        <strong>Live By The Greens in Sector 150</strong> to{" "}
        <strong>ready-to-move 3 BHK flats in Sector 119 and Sector 93A Expressway</strong> — five real projects,
        each with its status shown clearly below.
      </>
    ),
    benefits: [
      ["road", "Excellent Connectivity", "Seamless access to metro, expressways and major roads."],
      ["sofa", "Room for the Whole Family", "An extra bedroom for parents, kids or a home office."],
      ["cap", "Top Social Infrastructure", "Reputed schools, hospitals, malls and everyday conveniences."],
      ["chart", "Strong Investment Value", "Growing demand for quality homes and long-term appreciation."],
    ],
    popular: [
      ["3 BHK Flats in Noida", "#projects", "all"],
      ["3 BHK Apartments in Noida", "#projects", "all"],
      ["Buy 3 BHK Flat in Noida", "#enquire", null],
      ["Noida 3 BHK Flat Price", "#noida-price", null],
      ["3 BHK Ready-to-Move Flats in Noida", "#projects", "completed"],
    ],
    featuredTitle: "Featured 3 BHK Projects in Noida",
    featuredBody: (
      <>
        Discover Eldeco's residential projects offering well-designed <strong>3 BHK flats in Noida</strong>{" "}
        across prime locations, with modern amenities, trusted development and a quality living environment.
      </>
    ),
    ongoingLabel: "Ongoing Projects",
    locationsTitle: "Best Locations to Buy 3 BHK Flats in Noida",
    locationsBody: "Choose from Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: (bySlug) => [
      {
        name: "Sector 150", badge: "Sector 150, Noida",
        img: "/assets/images/projects/eldeco-live-by-the-greens/gallery-2.webp",
        alt: "Central greens at Eldeco Live By The Greens, Sector 150, Noida",
        text: "A green, low-density sector with the ongoing Live By The Greens — wide roads and easy access to the Noida–Greater Noida Expressway.",
        feats: [["leaf", "Green Surroundings"], ["road", "Smooth Connectivity"], ["building", "Modern Communities"]],
        href: "/projects/eldeco-live-by-the-greens.html",
      },
      {
        name: "Sector 119", badge: "Sector 119, Noida",
        img: bySlug["eldeco-aamantran"]?.images.hero,
        alt: "Eldeco Aamantran, Sector 119, Noida",
        text: "A well-established residential hub with completed Eldeco projects — Aamantran and Inspire — and a peaceful living environment.",
        feats: [["cap", "Reputed Schools"], ["shield", "Healthcare Facilities"], ["building", "Retail & Daily Needs"]],
        href: "#projects", filter: "completed",
      },
      {
        name: "Sector 93A Expressway", badge: "Sector 93A, Noida",
        img: bySlug["eldeco-olympia"]?.images.hero,
        alt: "Eldeco Olympia, Sector 93A Expressway, Noida",
        text: "An expressway-facing corridor with completed Eldeco Olympia and Sylvan View duplex penthouses, close to Sector 18 and Mahamaya Flyover.",
        feats: [["road", "Expressway Access"], ["refresh", "Quick Connectivity"], ["chart", "High Growth Potential"]],
        href: "/projects/eldeco-olympia.html",
      },
    ],
    priceTitle: "3 BHK Flat Price in Noida",
    priceBody: (
      <>
        Compare residential options across key locations, project status and configurations to find a{" "}
        <strong>3 BHK home</strong> that fits your needs.
      </>
    ),
    priceTableTitle: "3 BHK Flats in Noida – Price Overview",
    priceRows: [
      ["Sector 150, Noida", "Ongoing Project", true, "2 & 3 BHK"],
      ["Sector 119, Noida", "Completed Project", false, "2 – 4 BHK"],
      ["Sector 93A, Noida", "Completed Project", false, "2 – 4 BHK"],
    ],
    priceNote: <>Prices and availability are subject to change. Get the latest details for <strong>3 BHK flats in Noida</strong> by connecting with our team.</>,
    ready: {
      img: "/assets/images/projects/eldeco-live-by-the-greens/gallery-6.webp",
      alt: "Swimming pool at Eldeco Live By The Greens, Sector 150, Noida",
      title: "Ready-to-Move 3 BHK Flats in Noida",
      body: "Explore completed Eldeco projects in Sector 119 and Sector 93A with resale and immediate possession options in prime locations.",
      btn: "Check Availability →",
    },
    faqSub: "Get answers to common queries about 3 BHK flats in Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: NOIDA_3BHK_FAQS,
    formProject: "3 BHK Flats in Noida",
    enquireSlug: "eldeco-live-by-the-greens",
    ctaTitle: "Explore 3 BHK Flats in Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Noida.",
    ctaImg: "/assets/images/projects/eldeco-live-by-the-greens/hero.webp",
    ctaAlt: "Eldeco Live By The Greens towers in Sector 150, Noida at dusk",
  },
  "3-bhk-flats-in-greater-noida": {
    city: "Greater Noida",
    areaHref: "/areas/greater-noida.html",
    crumb: "3 BHK Flats in Greater Noida",
    eyebrow: "Discover Your Ideal Home in Greater Noida",
    h1: "3 BHK Flats in Greater Noida",
    lead: "Explore new launch, ongoing and ready-to-move 3 BHK apartments by Eldeco in Omicron 1A, Sigma 3, Sector 12 and Sector Pi, Greater Noida.",
    heroImg: "/assets/images/projects/eldeco-7-peaks-residences/hero.webp",
    heroAlt: "Eldeco 7 Peaks Residences towers in Omicron 1A, Greater Noida",
    strip: [["building", "New Launch Options"], ["pin", "Prime Locations"], ["key", "Ready-to-Move Options"], ["leaf", "Modern Amenities"]],
    whyEyebrow: "Your Next Home in Greater Noida",
    whyTitle: "Why Choose a 3 BHK Flat in Greater Noida?",
    whyImg: "/assets/images/projects/eldeco-7-peaks-residences/gallery-6.webp",
    whyAlt: "Living room at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
    whyBody: (
      <>
        Looking to buy a <strong>3 BHK flat in Greater Noida</strong>? Greater Noida offers wider roads, greener
        sectors and newer projects than most of NCR. Eldeco <strong>3 BHK apartments in Greater Noida</strong>{" "}
        include two <strong>new launches — 7 Peaks Residences in Omicron 1A and Quintessence in Sigma 3</strong>,
        the ongoing <strong>La Vida Bella in Sector 12</strong>, and completed options in Omicron 1 and Sector Pi.
      </>
    ),
    benefits: [
      ["road", "Excellent Connectivity", "Noida–Greater Noida Expressway, metro and major roads."],
      ["leaf", "Green & Planned Sectors", "Wide roads, parks and low-density neighbourhoods."],
      ["cap", "Top Social Infrastructure", "Reputed schools, hospitals, malls and everyday conveniences."],
      ["chart", "Strong Investment Value", "New launches with growing demand and appreciation potential."],
    ],
    popular: [
      ["3 BHK Flats in Greater Noida", "#projects", "all"],
      ["3 BHK Apartments in Greater Noida", "#projects", "all"],
      ["Buy 3 BHK Flat in Greater Noida", "#enquire", null],
      ["Greater Noida 3 BHK Flat Price", "#noida-price", null],
      ["3 BHK New Launch in Greater Noida", "#projects", "ongoing"],
    ],
    featuredTitle: "Featured 3 BHK Projects in Greater Noida",
    featuredBody: (
      <>
        Discover Eldeco's residential projects offering well-designed{" "}
        <strong>3 BHK flats in Greater Noida</strong> across prime locations, with modern amenities, trusted
        development and a quality living environment.
      </>
    ),
    ongoingLabel: "New Launch & Ongoing",
    locationsTitle: "Best Locations to Buy 3 BHK Flats in Greater Noida",
    locationsBody: "Choose from Greater Noida's most sought-after residential sectors, known for excellent connectivity, modern infrastructure and a high quality of living.",
    locations: (bySlug) => [
      {
        name: "Omicron 1A", badge: "Omicron 1A, Greater Noida",
        img: "/assets/images/projects/eldeco-7-peaks-residences/gallery-4.webp",
        alt: "Pool deck at Eldeco 7 Peaks Residences, Omicron 1A, Greater Noida",
        text: "Home to the new launch 7 Peaks Residences, near the Pari Chowk side of Greater Noida with expressway and metro connectivity.",
        feats: [["leaf", "Green Surroundings"], ["road", "Smooth Connectivity"], ["building", "Modern Communities"]],
        href: "/projects/eldeco-7-peaks-residences.html",
      },
      {
        name: "Sigma 3", badge: "Sigma 3, Greater Noida",
        img: bySlug["eldeco-quintessence"]?.images.hero,
        alt: "Eldeco Quintessence, Sigma 3, Greater Noida",
        text: "The new launch Eldeco Quintessence brings 3 & 4 BHK apartments to Sigma 3, close to Pari Chowk, hospitals and the expressways.",
        feats: [["cap", "Reputed Schools"], ["shield", "Healthcare Facilities"], ["building", "Retail & Daily Needs"]],
        href: "/projects/eldeco-quintessence.html",
      },
      {
        name: "Sector 12", badge: "Sector 12, Greater Noida",
        img: bySlug["eldeco-la-vida-bella"]?.images.hero,
        alt: "Eldeco La Vida Bella, Sector 12, Greater Noida",
        text: "An established Greater Noida sector with the ongoing La Vida Bella 3 & 4 BHK premium residences and settled social infrastructure.",
        feats: [["road", "Metro Access"], ["refresh", "Quick Connectivity"], ["chart", "High Growth Potential"]],
        href: "/projects/eldeco-la-vida-bella.html",
      },
    ],
    priceTitle: "3 BHK Flat Price in Greater Noida",
    priceBody: (
      <>
        Compare residential options across key locations, project status and configurations to find a{" "}
        <strong>3 BHK home</strong> that fits your needs.
      </>
    ),
    priceTableTitle: "3 BHK Flats in Greater Noida – Price Overview",
    priceRows: [
      ["Omicron 1A, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sigma 3, Greater Noida", "New Launch", true, "3 & 4 BHK"],
      ["Sector 12, Greater Noida", "Ongoing Project", true, "3 & 4 BHK"],
      ["Sector Pi, Greater Noida", "Completed Project", false, "2 – 3 BHK"],
    ],
    priceNote: <>Prices and availability are subject to change. Get the latest details for <strong>3 BHK flats in Greater Noida</strong> by connecting with our team.</>,
    ready: {
      img: "/assets/images/projects/eldeco-7-peaks-residences/gallery-2.webp",
      alt: "Lagoon-style pool and greens at Eldeco 7 Peaks Residences, Greater Noida",
      title: "New Launch 3 BHK Flats in Greater Noida",
      body: "Explore the new launch 7 Peaks Residences and Quintessence, plus ready-to-move options in Omicron 1 and Sector Pi.",
      btn: "Check Availability →",
    },
    faqSub: "Get answers to common queries about 3 BHK flats in Greater Noida, Eldeco projects, pricing, availability and buying process.",
    faqs: GREATER_NOIDA_3BHK_FAQS,
    formProject: "3 BHK Flats in Greater Noida",
    enquireSlug: "eldeco-7-peaks-residences",
    ctaTitle: "Explore 3 BHK Flats in Greater Noida",
    ctaBody: "Get the latest price, floor plans, availability and site visit assistance for Eldeco projects in Greater Noida.",
    ctaImg: "/assets/images/projects/eldeco-quintessence/gallery-1.webp",
    ctaAlt: "Eldeco Quintessence, Sigma 3, Greater Noida",
  },
};

// BHK pages above + 4 BHK / residential / area pages (designConfigs.jsx).
const DESIGN_PAGES = { ...BHK_PAGES, ...NEW_DESIGN_PAGES };
export const DESIGN_FAQS = Object.fromEntries(
  Object.entries(DESIGN_PAGES).map(([slug, c]) => [slug, c.faqs])
);

function BhkLandingPage({ page, matchesOverride = null }) {
  const cfg = DESIGN_PAGES[page.slug];
  const matches = matchesOverride || page.matches();
  // Zero-match pages (e.g. New Launch in Noida, Commercial) show their
  // clearly-labelled alternatives as the card list instead of an empty grid.
  const display = matches.length
    ? matches
    : page.alternatives
      ? page.alternatives()
      : [];
  const [filter, setFilter] = useState("all");
  const isLive = (p) => p.status === "Ongoing" || p.status === "New Launch";
  const tabs = cfg.tabs || [
    ["all", "All Projects"],
    ["ongoing", cfg.ongoingLabel],
    ["completed", "Completed Projects"],
  ];
  const tabKind = Object.fromEntries(tabs.map(([id, , kind]) => [id, kind || id]));
  const matchesFilter = (p, f) => {
    const kind = tabKind[f] || f;
    if (kind === "all") return true;
    if (kind === "ongoing") return isLive(p);
    if (kind === "completed") return p.status === "Completed";
    if (kind === "newlaunch") return p.status === "New Launch";
    if (kind === "live-ongoing") return p.status === "Ongoing";
    if (kind.startsWith("area:")) return p.area === kind.slice(5);
    if (kind.startsWith("loc:")) return p.location.includes(kind.slice(4));
    return true;
  };
  const visible = display.filter((p) => matchesFilter(p, filter));
  const bySlug = Object.fromEntries(display.map((p) => [p.slug, p]));
  const enquireProject = bySlug[cfg.enquireSlug] || display[0];
  const locations = typeof cfg.locations === "function" ? cfg.locations(bySlug) : cfg.locations;

  return (
    <div className="nd">
      <style>{ND_CSS}</style>
      <NewHeader />
      <main className="noida2">
        <style>{noidaStyles}</style>

        {/* Hero */}
        <section className="n-hero">
          <div className="n-hero-grid">
            <div className="n-hero-copy">
              <nav className="n-crumb" aria-label="Breadcrumb">
                <a href="/">⌂ Home</a> &nbsp;›&nbsp; <a href={cfg.areaHref}>{cfg.city}</a> &nbsp;›&nbsp;{" "}
                <strong>{cfg.crumb}</strong>
              </nav>
              <p className="n-eyebrow n-rule">{cfg.eyebrow}</p>
              <h1>{cfg.h1}</h1>
              <p className="n-lead">{cfg.lead}</p>
              <div className="n-actions">
                <a className="n-btn" href="#projects">Explore Projects →</a>
                <a className="n-btn n-btn-outline" href="#enquire">Get Price Details</a>
              </div>
              <a className="n-call" href={`tel:+91${PHONE}`}>
                <span className="n-call-ico"><Ico name="phone" size={20} /></span>
                Call: +91 {PHONE.slice(0, 5)} {PHONE.slice(5)}
              </a>
            </div>
            <div className="n-hero-photo">
              <img src={cfg.heroImg} alt={cfg.heroAlt} fetchPriority="high" />
            </div>
          </div>
        </section>

        {/* Feature strip */}
        <div className="n-strip">
          <div className="n-wrap">
            {cfg.strip.map(([icon, label]) => (
              <div className="n-strip-item" key={label}><Ico name={icon} size={30} /><span>{label}</span></div>
            ))}
          </div>
        </div>

        {/* Why choose */}
        <section className="n-section">
          <div className="n-wrap">
            <div className="n-split">
              <div className="n-why-photo">
                <img src={cfg.whyImg} alt={cfg.whyAlt} loading="lazy" />
              </div>
              <div>
                <p className="n-eyebrow n-rule">{cfg.whyEyebrow}</p>
                <h2>{cfg.whyTitle}</h2>
                <p>{cfg.whyBody}</p>
                <div className="n-benefits">
                  {cfg.benefits.map(([icon, title, desc]) => (
                    <div className="n-benefit" key={title}>
                      <span className="n-ico"><Ico name={icon} size={27} /></span>
                      <div><h3>{title}</h3><p>{desc}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Popular searches */}
            <div className="n-popular">
              <span className="n-pop-label">Popular Searches</span>
              {cfg.popular.map(([label, href, f]) => (
                <a key={label} href={href} onClick={f ? () => setFilter(f) : undefined}>{label}</a>
              ))}
            </div>
          </div>
        </section>

        {/* Featured projects */}
        <section id="projects" className="n-section n-tint">
          <div className="n-wrap">
            <div className="n-center">
              <p className="n-eyebrow">{cfg.featuredEyebrow || "Explore Eldeco Residences"}</p>
              <h2>{cfg.featuredTitle}</h2>
              <p>{cfg.featuredBody}</p>
            </div>
            {matches.length === 0 && cfg.emptyNote && (
              <div className="n-empty-note">{cfg.emptyNote}</div>
            )}
            <div className="n-tabs" role="group" aria-label="Filter projects by status">
              {tabs.map(([id, label]) => (
                <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
              ))}
            </div>
            <div className="n-grid4">
              {visible.map((p) => (
                <article className="n-pcard" key={p.slug}>
                  <div className="n-pcard-media">
                    <img src={p.images.hero} alt={`${p.name}, ${p.location}`} loading="lazy" />
                    <span className={`n-badge${isLive(p) ? " n-badge-ongoing" : ""}`}>{p.status}</span>
                  </div>
                  <div className="n-pcard-body">
                    <h3>{p.name}</h3>
                    <p className="n-loc"><Ico name="pin" size={17} />{p.location}</p>
                    <div className="n-config"><Ico name="building" size={19} />{CONFIG_LABEL[p.slug] || p.config}</div>
                    <a className="n-btn" href={`/projects/${p.slug}.html`}>View Project Details →</a>
                  </div>
                </article>
              ))}
            </div>
            {visible.length === 0 && <p style={{ textAlign: "center" }}>No projects match this filter.</p>}
          </div>
        </section>

        {/* Locations */}
        <section className="n-section">
          <div className="n-wrap">
            <div className="n-center">
              <p className="n-eyebrow">Explore Prime Locations</p>
              <h2>{cfg.locationsTitle}</h2>
              <p>{cfg.locationsBody}</p>
            </div>
            <div className="n-grid3">
              {locations.map((loc) => (
                <article className="n-lcard" key={loc.name}>
                  <div className="n-lcard-media">
                    <img src={loc.img} alt={loc.alt} loading="lazy" />
                    <span className="n-badge"><Ico name="pin" size={14} />{loc.badge}</span>
                  </div>
                  <div className="n-lcard-body">
                    <h3>{loc.name}</h3>
                    <p>{loc.text}</p>
                    <div className="n-lfeats">
                      {loc.feats.map(([icon, label]) => (
                        <div key={label}><Ico name={icon} size={22} />{label}</div>
                      ))}
                    </div>
                    <a className="n-btn" href={loc.href} onClick={loc.filter ? () => setFilter(loc.filter) : undefined}>Explore Projects →</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Price guide */}
        <section id="noida-price" className="n-section" style={{ paddingTop: 8 }}>
          <div className="n-wrap">
            <div className="n-center">
              <p className="n-eyebrow">Price Guide &amp; Availability</p>
              <h2>{cfg.priceTitle}</h2>
              <p>{cfg.priceBody}</p>
            </div>
            <div className="n-price-feats">
              {(cfg.priceFeats || [["pin", "Multiple Prime Locations"], ["building", "Ongoing & Completed Projects"], ["sofa", "Modern Lifestyle Amenities"], ["coins", "Options for Different Budgets"]]).map(([icon, label]) => (
                <div className="n-price-feat" key={label}><span className="n-ico"><Ico name={icon} size={27} /></span>{label}</div>
              ))}
            </div>
            <div className="n-price-grid">
              <div>
                <div className="n-table-card">
                  <h3>{cfg.priceTableTitle}</h3>
                  <div className="n-table-scroll">
                    <table>
                      <thead>
                        <tr><th>Location</th><th>Project Type</th><th>Configuration</th><th>Price (Indicative)</th></tr>
                      </thead>
                      <tbody>
                        {cfg.priceRows.map(([loc, type, ongoing, config]) => (
                          <tr key={loc}>
                            <td><strong>{loc}</strong></td>
                            <td><span className={`n-status${ongoing ? " n-status-ongoing" : ""}`}>{type}</span></td>
                            <td>{config}</td>
                            <td className="n-onreq"><a href="#enquire" aria-label={`Enquire for price — ${loc}`}>On Request</a></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <p className="n-note">ⓘ {cfg.priceNote}</p>
              </div>
              <article className="n-ready">
                <img src={cfg.ready.img} alt={cfg.ready.alt} loading="lazy" />
                <div className="n-ready-body">
                  <h3>{cfg.ready.title}</h3>
                  <p>{cfg.ready.body}</p>
                  <a className="n-btn n-btn-white" href="#enquire">{cfg.ready.btn}</a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ + enquiry form */}
        <section className="n-section" style={{ paddingTop: 8 }}>
          <div className="n-wrap">
            <div className="n-center">
              <p className="n-eyebrow">Have Questions?</p>
              <h2>Frequently Asked Questions</h2>
              <p>{cfg.faqSub}</p>
            </div>
            <div className="n-faq-grid">
              <div>
                {cfg.faqs.map((f, i) => (
                  <details key={f.q} open={i === 0 ? true : undefined}>
                    <summary>{f.q}</summary>
                    <div className="n-faq-a"><p>{f.a}</p></div>
                  </details>
                ))}
              </div>
              <aside id="enquire" className="n-enquire">
                <div className="n-enquire-photo" aria-hidden="true">
                  <img src={enquireProject?.images.hero} alt="" loading="lazy" />
                </div>
                <div className="n-enquire-inner">
                  <h2><Ico name="building" size={32} />Enquire Now</h2>
                  <p className="n-enquire-sub">
                    Get the latest price, floor plans, availability and project details.
                  </p>
                  <EnquiryForm
                    project={cfg.formProject}
                    variant="noida2"
                    options={display.map((p) => p.name)}
                  />
                </div>
              </aside>
            </div>
            <div className="n-faq-feats">
              {[["users", "Expert Assistance"], ["refresh", "Latest Project Updates"], ["pin", "Site Visit Support"], ["doc", "Project & Availability Details"]].map(([icon, label]) => (
                <div className="n-faq-feat" key={label}><Ico name={icon} size={26} />{label}</div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA above the existing footer */}
        <div className="n-wrap">
          <section className="n-cta">
            <div className="n-cta-copy">
              <p className="n-eyebrow">— Ready to Take the Next Step?</p>
              <h2>{cfg.ctaTitle}</h2>
              <p>{cfg.ctaBody}</p>
              <div className="n-actions" style={{ marginBottom: 0 }}>
                <a className="n-btn n-btn-white" href="#enquire">Enquire Now →</a>
                <a className="n-btn n-btn-ghost" href={`tel:+91${PHONE}`}>
                  <Ico name="phone" size={18} /> +91 {PHONE.slice(0, 5)} {PHONE.slice(5)}
                </a>
              </div>
            </div>
            <div className="n-cta-photo">
              <img src={cfg.ctaImg} alt={cfg.ctaAlt} loading="lazy" />
            </div>
          </section>
        </div>
      </main>
      {/* Lead popup disabled on BHK pages: they already have an enquiry
          form, so the popup would cover the hero and duplicate the form. */}
      <NewFooter hidePopup />
    </div>
  );
}

// Area pages (/areas/*.html) in the same coded design.
export function AreaDesignPage({ area }) {
  const STATUS_ORDER = { "New Launch": 0, Ongoing: 1, Completed: 2 };
  const matches = PROJECTS.filter((p) => p.area === area.area).sort(
    (a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]
  );
  return <BhkLandingPage page={{ slug: `areas/${area.slug}` }} matchesOverride={matches} />;
}

// All other landing pages retain the existing shared template.
export default function LandingPage({ page }) {
  if (DESIGN_PAGES[page.slug]) return <BhkLandingPage page={page} />;
  const matches = page.matches();
  const alternatives = page.alternatives ? page.alternatives() : [];
  return (
    <div className="nd">
      <style>{ND_CSS}</style>
      <NewHeader />
      <main>
        <section className="hero">
          <div className="wrap">
            <span className="badge badge-alt">Authorized Channel Partner</span>
            <h1>{page.h1}</h1>
            <p className="lead">{page.lead}</p>
            <a className="btn btn-primary" href="#projects">View Projects</a>{" "}
            <a className="btn btn-wa" href={`https://wa.me/${WA}`} target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
        </section>
        <div className="wrap">
          <Breadcrumbs items={[["Home", "/"], [page.h1, ""]]} />
        </div>
        <section>
          <div className="wrap" dangerouslySetInnerHTML={{ __html: page.intro(matches) }} />
        </section>
        <section id="projects">
          <div className="wrap">
            <h2>{page.matchHeading}</h2>
            {matches.length > 0 ? (
              <div className="grid">
                {matches.map((p) => (
                  <ProjectCard key={p.slug} p={p} />
                ))}
              </div>
            ) : (
              <p>{page.emptyText}</p>
            )}
          </div>
        </section>
        {alternatives.length > 0 && (
          <section>
            <div className="wrap">
              <h2>{page.altHeading}</h2>
              <div className="grid">
                {alternatives.map((p) => (
                  <ProjectCard key={p.slug} p={p} />
                ))}
              </div>
            </div>
          </section>
        )}
        <section id="enquire">
          <div className="wrap two-col">
            <div>
              <h2>Enquire Now</h2>
              <p>Tell us which Eldeco project you're considering — we'll reply on WhatsApp with the latest price, floor plans and availability.</p>
              <p>
                📞 Call: <a href={`tel:+91${PHONE}`}>+91 {PHONE}</a>
                <br />
                💬 WhatsApp: <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener">Chat now</a>
              </p>
            </div>
            <aside>
              <EnquiryForm project={page.h1} />
            </aside>
          </div>
        </section>
      </main>
      <NewFooter />
    </div>
  );
}
