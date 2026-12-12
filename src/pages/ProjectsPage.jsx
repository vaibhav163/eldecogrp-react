import React, { useMemo, useState } from "react";
import { PROJECTS } from "../data/projects.js";
import { PHONE, WA } from "../config.js";
import { Header, Footer, Breadcrumbs } from "../components/Layout.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";

// Standalone all-projects listing (/projects.html). Same card, controls and
// enquiry pattern as the homepage projects section; every project is in the
// prerendered HTML, search/filters only hide cards client-side.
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
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="wrap">
            <span className="badge badge-alt">Authorized Channel Partner</span>
            <h1>All Eldeco Group Projects in Noida, Greater Noida &amp; Yamuna Expressway</h1>
            <p className="lead">
              All {PROJECTS.length} Eldeco Group projects listed here — {countIn("Noida")} in Noida,{" "}
              {countIn("Greater Noida")} in Greater Noida and {countIn("Yamuna Expressway")} on Yamuna
              Expressway. Prices are on request; enquire on WhatsApp for the latest price, floor plans
              and availability.
            </p>
            <a className="btn btn-primary" href="#projects">View Projects</a>{" "}
            <a className="btn btn-wa" href={`https://wa.me/${WA}`} target="_blank" rel="noopener">Chat on WhatsApp</a>
          </div>
        </section>
        <div className="wrap">
          <Breadcrumbs items={[["Home", "/"], ["All Eldeco Projects", ""]]} />
        </div>
        <section id="projects">
          <div className="wrap">
            <h2>Eldeco Projects — {PROJECTS.length} Projects</h2>
            <div className="controls">
              <input
                type="search"
                id="q"
                placeholder="Search project, sector or configuration…"
                aria-label="Search projects"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
              <select id="f-area" aria-label="Filter by area" value={area} onChange={(e) => setArea(e.target.value)}>
                <option value="">All Areas</option>
                {AREAS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
              <select id="f-status" aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="">All Status</option>
                <option>Ongoing</option>
                <option>New Launch</option>
                <option>Completed</option>
              </select>
            </div>
            <div id="project-grid" className="grid">
              {shown.map(({ p, ok }) => (
                <ProjectCard key={p.slug} p={p} style={ok ? undefined : { display: "none" }} />
              ))}
            </div>
            <div id="empty-state" className="empty-state" hidden={shownCount !== 0}>
              <h3>No projects match your search</h3>
              <p>Try a different sector or configuration — or ask us on WhatsApp, we'll find the right Eldeco home for you.</p>
              <a className="btn btn-wa" href={`https://wa.me/${WA}`} target="_blank" rel="noopener">Ask on WhatsApp</a>
            </div>
          </div>
        </section>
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
              <EnquiryForm project="General Enquiry — Eldeco Projects" />
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
