import React, { useMemo, useState } from "react";
import { PROJECTS } from "../data/projects.js";
import { PHONE, WA } from "../config.js";
import { NdPage, NdCrumbs } from "../components/NewLayout.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";

// All-projects listing (/projects.html) in the 18 Dec 2026 new design:
// same header/footer/cards as the redesigned homepage. Every project is in
// the prerendered HTML; search/filters only hide cards client-side.
const AREAS = ["Noida", "Greater Noida", "Yamuna Expressway"];

export default function ProjectsPage() {
  const [q, setQ] = useState("");
  const [area, setArea] = useState("");
  const [status, setStatus] = useState("");
  const shown = useMemo(() => {
    const needle = q.toLowerCase();
    return PROJECTS.map((p) => {
      const txt = `${p.name} ${p.location} ${p.config} ${p.area}`.toLowerCase();
      const ok = (!needle || txt.includes(needle)) && (!area || p.area === area) && (!status || p.status === status);
      return { p, ok };
    });
  }, [q, area, status]);
  const shownCount = shown.filter((s) => s.ok).length;
  const countIn = (a) => PROJECTS.filter((p) => p.area === a).length;
  return (
    <NdPage active="Projects">
      <section className="nd-hero"><div className="wrap">
        <NdCrumbs items={[["Home", "/"], ["All Eldeco Projects", ""]]} />
        <span className="eyebrow">Authorized Channel Partner</span>
        <h1>All Eldeco Group Projects in Noida, Greater Noida &amp; Yamuna Expressway</h1>
        <div className="gold-rule"></div>
        <p className="lead">All {PROJECTS.length} Eldeco Group projects listed here — {countIn("Noida")} in Noida, {countIn("Greater Noida")} in Greater Noida and {countIn("Yamuna Expressway")} on Yamuna Expressway. Prices are on request; enquire on WhatsApp for the latest price, floor plans and availability.</p>
        <div className="nd-hero-btns">
          <a className="btn btn-solid" href="#projects">View Projects</a>
          <a className="btn btn-outline" href={`https://wa.me/${WA}`} target="_blank" rel="noopener">Chat on WhatsApp</a>
        </div>
      </div></section>
      <div className="nd-stats"><div className="wrap">
        <div className="nd-stat"><b>{PROJECTS.length}</b><span>Projects listed</span></div>
        <div className="nd-stat"><b>{countIn("Noida")}</b><span>In Noida</span></div>
        <div className="nd-stat"><b>{countIn("Greater Noida")}</b><span>In Greater Noida</span></div>
        <div className="nd-stat"><b>{countIn("Yamuna Expressway")}</b><span>On Yamuna Expressway</span></div>
      </div></div>
      <section id="projects"><div className="wrap">
        <div className="sec-head">
          <h2>Eldeco Projects — {PROJECTS.length} Projects</h2>
          <div className="gold-rule"></div>
          <p>Search by project or sector, or filter by location and status. Prices are on request for every project.</p>
        </div>
        <div className="nd-search">
          <input type="search" placeholder="Search project, sector or configuration…" aria-label="Search projects" value={q} onChange={(e) => setQ(e.target.value)} />
          <select aria-label="Filter by location" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="">All Areas</option>{AREAS.map((a) => <option key={a}>{a}</option>)}
          </select>
          <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All Status</option><option>New Launch</option><option>Ongoing</option><option>Completed</option>
          </select>
        </div>
        <p className="nd-count" role="status">{shownCount} project{shownCount === 1 ? "" : "s"} found</p>
        {shownCount > 0 ? (
          <div className="nd-grid">
            {shown.map(({ p, ok }) => (
              <article className="nd-card" key={p.slug} style={ok ? undefined : { display: "none" }}>
                <div className="nd-card-img">
                  <img loading="lazy" src={p.images.hero} alt={`${p.name}, ${p.location} — Eldeco Group residential project`} />
                  <span className="nd-badge">{p.status}</span>
                </div>
                <div className="nd-card-body">
                  <h3>{p.name}</h3>
                  <p className="nd-card-meta">📍 {p.location}</p>
                  <p className="nd-card-meta">{p.config}</p>
                  <div className="nd-card-price"><a href="#enquire">Price on Request</a></div>
                  <a className="btn btn-solid" href={`/projects/${p.slug}.html`}>View Details →</a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="nd-empty">
            <h3>No projects match your search</h3>
            <p>Try a different sector or configuration — or ask us on WhatsApp, we'll find the right Eldeco home for you.</p>
            <a className="btn btn-solid" href={`https://wa.me/${WA}`} target="_blank" rel="noopener">Ask on WhatsApp</a>
          </div>
        )}
      </div></section>
      <section id="enquire" className="nd-cream"><div className="wrap nd-enquire-grid">
        <div className="nd-enquire-copy">
          <span className="eyebrow">Enquire Now</span>
          <h2>Find Your Next Home with Confidence</h2>
          <div className="gold-rule"></div>
          <p>Tell us which Eldeco project you're considering — we'll reply on WhatsApp with the latest price, floor plans and availability.</p>
          <ul className="nd-checks">
            <li><i>✓</i> Request Price &amp; Floor Plans</li>
            <li><i>✓</i> Check Unit Availability</li>
            <li><i>✓</i> Schedule a Site Visit</li>
          </ul>
          <p>📞 Call: <a href={`tel:+91${PHONE}`}>+91 {PHONE}</a><br />💬 WhatsApp: <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener">Chat now</a></p>
        </div>
        <aside className="nd-form-card"><EnquiryForm project="General Enquiry — Eldeco Projects" /></aside>
      </div></section>
    </NdPage>
  );
}
