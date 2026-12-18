import React, { useEffect, useRef, useState } from "react";
import { PROJECTS } from "../data/projects.js";
import { landingBySlug } from "../data/landing.js";
import { blogBySlug } from "../data/blogs.js";
import { PHONE, WA } from "../config.js";
import { enquiryWhatsAppUrl, sendEnquiryEmail, showToast, trackConversion } from "../lib/site.js";

// Minimalist lead popup (user order 2026-12-19): photo + short heading +
// Name, Mobile & Project only + small consent + one gold CTA. Appears once per
// session, ~5 seconds after landing on ANY page (rendered once from
// App.jsx). Heading/hero adapt to project, blog and landing pages.
// Leads go through the same EmailJS send with WhatsApp fallback.
const DEFAULT_HERO = "/assets/images/projects/eldeco-live-by-the-greens/hero.webp";

export default function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [projectName, setProjectName] = useState("Eldeco Group Projects");
  const [selectedSlug, setSelectedSlug] = useState(""); // "" = General Enquiry
  const [hero, setHero] = useState(DEFAULT_HERO);
  const formRef = useRef(null);

  useEffect(() => {
    const path = window.location.pathname;
    let name = "Eldeco Group Projects";
    let heroImg = DEFAULT_HERO;
    let slug = "";
    const pm = path.match(/^\/projects\/([a-z0-9-]+)\.html$/);
    if (pm) {
      const p = PROJECTS.find((x) => x.slug === pm[1]);
      if (p) {
        name = p.name;
        slug = p.slug;
        if (p.images && p.images.hero) heroImg = p.images.hero;
      }
    }
    const bm = path.match(/^\/blogs\/([a-z0-9-]+)\.html$/);
    if (bm && blogBySlug[bm[1]] && blogBySlug[bm[1]].projectSlug) {
      const p = PROJECTS.find((x) => x.slug === blogBySlug[bm[1]].projectSlug);
      if (p) {
        name = p.name;
        slug = p.slug;
        if (p.images && p.images.hero) heroImg = p.images.hero;
      }
    }
    const lm = path.match(/^\/([a-z0-9-]+)\.html$/);
    if (lm && landingBySlug[lm[1]]) {
      name = landingBySlug[lm[1]].h1;
      const firstMatch = landingBySlug[lm[1]].matches()[0];
      if (firstMatch && firstMatch.images && firstMatch.images.hero) {
        heroImg = firstMatch.images.hero;
      }
    }
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("leadpop-seen");
    } catch (e) {}
    if (seen) return;
    const t = setTimeout(() => {
      setProjectName(name);
      setSelectedSlug(slug);
      setHero(heroImg);
      setOpen(true);
      try {
        sessionStorage.setItem("leadpop-seen", "1");
      } catch (e) {}
    }, 5000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(formRef.current);
    const sel = PROJECTS.find((x) => x.slug === (fd.get("project") || ""));
    const enquiryProject = sel ? sel.name : "General Enquiry — Eldeco Group Projects";
    const d = {
      name: (fd.get("name") || "").toString(),
      phone: (fd.get("phone") || "").toString(),
      email: "",
      interest: "",
      message:
        `Lead popup enquiry for ${enquiryProject}.` +
        (fd.get("consent") ? " Consent: Yes — call/SMS/email/WhatsApp." : ""),
    };
    setSending(true);
    const ok = await sendEnquiryEmail(enquiryProject, d);
    trackConversion("generate_lead", { project: enquiryProject });
    if (ok) {
      showToast("Thank you! Your enquiry has been sent — our team will contact you shortly.");
      setOpen(false);
    } else {
      showToast("Couldn't send online — opening WhatsApp…");
      window.open(enquiryWhatsAppUrl(enquiryProject, d), "_blank");
      setOpen(false);
    }
    setSending(false);
  }

  if (!open) return null;

  return (
    <div className="leadpop-overlay" onClick={() => setOpen(false)} role="presentation">
      <div
        className="leadpop-min"
        role="dialog"
        aria-modal="true"
        aria-label="Enquire now"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="leadpop-close" aria-label="Close popup" onClick={() => setOpen(false)}>
          ×
        </button>
        <div className="leadpop-photo" aria-hidden="true">
          <img src={hero} alt="" />
        </div>
        <div className="leadpop-body">
          <p className="leadpop-eyebrow">Price on Request</p>
          <h2 className="leadpop-h">{projectName}</h2>
          <p className="leadpop-sub">Get price &amp; site visit details on WhatsApp.</p>
          <form ref={formRef} className="leadpop-form" onSubmit={onSubmit}>
            <input type="text" name="name" required placeholder="Your name" autoComplete="name" aria-label="Your name" />
            <span className="leadpop-phone">
              <span className="leadpop-cc">+91</span>
              <input
                type="tel"
                name="phone"
                required
                pattern="[0-9]{10}"
                title="Please enter a 10-digit mobile number"
                inputMode="numeric"
                maxLength="10"
                placeholder="Mobile number"
                autoComplete="tel"
                aria-label="Mobile number"
              />
            </span>
            <select
              name="project"
              aria-label="Project"
              value={selectedSlug}
              onChange={(e) => {
                const v = e.target.value;
                setSelectedSlug(v);
                const sel = PROJECTS.find((x) => x.slug === v);
                if (sel) {
                  setProjectName(sel.name);
                  if (sel.images && sel.images.hero) setHero(sel.images.hero);
                }
              }}
            >
              <option value="">General Enquiry</option>
              {PROJECTS.map((x) => (
                <option key={x.slug} value={x.slug}>
                  {x.name}
                </option>
              ))}
            </select>
            <button type="submit" className="leadpop-cta" disabled={sending}>
              {sending ? "Sending…" : "Get Details →"}
            </button>
            <label className="leadpop-consent">
              <input type="checkbox" name="consent" defaultChecked required />
              <span>I agree to be contacted on call, SMS, email or WhatsApp.</span>
            </label>
          </form>
          <p className="leadpop-alt">
            <a href={`tel:+91${PHONE}`}>Call {PHONE}</a>
            <span aria-hidden="true"> · </span>
            <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
