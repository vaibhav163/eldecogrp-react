import React, { useEffect, useState } from "react";
import { PROJECTS } from "../data/projects.js";
import { landingBySlug } from "../data/landing.js";
import { blogBySlug } from "../data/blogs.js";
import EnquiryForm from "./EnquiryForm.jsx";

// Lead-capture popup — appears once per session, ~6 seconds after landing
// on the home page, the all-projects page, a project page, an area page
// or an SEO landing page.
// Reuses the site's own
// EnquiryForm, so leads go through the same EmailJS send with the same
// WhatsApp fallback; on project pages the project is preselected.
// Design v2 (2026-11-30, per user's reference): project photo header,
// project name as the heading, two-column fields, pre-ticked consent,
// rust Submit.
const DEFAULT_HERO = "/assets/images/projects/eldeco-live-by-the-greens/hero.webp";

export default function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [projectName, setProjectName] = useState("Eldeco Group Projects");
  const [hero, setHero] = useState(DEFAULT_HERO);

  useEffect(() => {
    const path = window.location.pathname;
    let eligible = false;
    let name = "Eldeco Group Projects";
    let heroImg = DEFAULT_HERO;
    if (path === "/" || path === "/index.html" || path === "/projects.html") eligible = true;
    const pm = path.match(/^\/projects\/([a-z0-9-]+)\.html$/);
    if (pm) {
      eligible = true;
      const p = PROJECTS.find((x) => x.slug === pm[1]);
      if (p) {
        name = p.name;
        if (p.images && p.images.hero) heroImg = p.images.hero;
      }
    }
    if (/^\/areas\/[a-z0-9-]+\.html$/.test(path)) eligible = true;
    const bm = path.match(/^\/blogs\/([a-z0-9-]+)\.html$/);
    if (bm && blogBySlug[bm[1]] && blogBySlug[bm[1]].projectSlug) {
      const p = PROJECTS.find((x) => x.slug === blogBySlug[bm[1]].projectSlug);
      if (p) {
        eligible = true;
        name = p.name;
        if (p.images && p.images.hero) heroImg = p.images.hero;
      }
    }
    const lm = path.match(/^\/([a-z0-9-]+)\.html$/);
    if (lm && landingBySlug[lm[1]]) {
      eligible = true;
      name = landingBySlug[lm[1]].h1;
      const firstMatch = landingBySlug[lm[1]].matches()[0];
      if (firstMatch && firstMatch.images && firstMatch.images.hero) {
        heroImg = firstMatch.images.hero;
      }
    }
    if (!eligible) return;
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("leadpop-seen");
    } catch (e) {}
    if (seen) return;
    const t = setTimeout(() => {
      setProjectName(name);
      setHero(heroImg);
      setOpen(true);
      try {
        sessionStorage.setItem("leadpop-seen", "1");
      } catch (e) {}
    }, 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open ]);

  if (!open) return null;

  return (
    <div className="leadpop-overlay" onClick={() => setOpen(false)} role="presentation">
      <div className="leadpop-wrap leadpop-v2" role="dialog" aria-modal="true" aria-label="Enquire now" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="leadpop-close" aria-label="Close popup" onClick={() => setOpen(false)}>
          ×
        </button>
        <div className="leadpop-media" aria-hidden="true">
          <img src={hero} alt="" />
        </div>
        <h2 className="leadpop-h">{projectName}</h2>
        <p className="leadpop-sub">Find your dream home today with our expert assistance.</p>
        <EnquiryForm project={projectName} variant="popup" onSuccess={() => setOpen(false)} />
      </div>
    </div>
  );
}
