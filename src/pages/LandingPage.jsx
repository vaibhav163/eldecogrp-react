import React from "react";
import { PHONE, WA } from "../config.js";
import { Header, Footer, Breadcrumbs } from "../components/Layout.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";

// SEO landing page (see src/data/landing.js). Mirrors AreaPage's structure;
// zero-match pages show an honest empty state plus labelled alternatives.
export default function LandingPage({ page }) {
  const matches = page.matches();
  const alternatives = page.alternatives ? page.alternatives() : [];
  return (
    <>
      <Header />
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
      <Footer />
    </>
  );
}
