import React from "react";
import { PHONE, WA } from "../config.js";
import { BLOGS } from "../data/blogs.js";
import { NdPage, NdCrumbs } from "../components/NewLayout.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";

// Blogs list + posts in the 18 Dec 2026 new design (same header/footer/
// cards as the redesigned homepage). Post body, images, FAQs unchanged.
export function BlogListPage() {
  return (
    <NdPage active="Blogs">
      <section className="nd-hero"><div className="wrap">
        <NdCrumbs items={[["Home", "/"], ["Blogs", ""]]} />
        <span className="eyebrow">Authorized Channel Partner</span>
        <h1>Eldeco Group Project Blogs</h1>
        <div className="gold-rule"></div>
        <p className="lead">Project overviews, launch updates and buying guides for Eldeco projects in Noida, Greater Noida and on the Yamuna Expressway — with verified details only.</p>
      </div></section>
      <section><div className="wrap">
        <div className="nd-grid-3">
          {BLOGS.map((b) => (
            <article className="nd-card" key={b.slug}>
              <div className="nd-card-img"><img loading="lazy" src={b.cover} alt={b.coverAlt} /></div>
              <div className="nd-card-body">
                <p className="nd-card-meta">{b.dateLabel}</p>
                <h3>{b.title}</h3>
                <p>{b.excerpt}</p>
                <a className="btn btn-solid" href={`/blogs/${b.slug}.html`}>Read Blog →</a>
              </div>
            </article>
          ))}
        </div>
      </div></section>
    </NdPage>
  );
}

export function BlogPostPage({ post }) {
  return (
    <NdPage active="Blogs">
      <section className="nd-hero"><div className="wrap">
        <NdCrumbs items={[["Home", "/"], ["Blogs", "/blogs.html"], [post.title, ""]]} />
        <span className="eyebrow">Authorized Channel Partner</span>
        <h1>{post.title}</h1>
        <div className="gold-rule"></div>
        <p className="lead">{post.dateLabel}</p>
      </div></section>
      <section><div className="wrap">
        <div className="nd-prose">
          <img className="nd-cover" src={post.cover} alt={post.coverAlt} />
          <div dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
        </div>
        {post.faqs && post.faqs.length > 0 && (
          <div className="nd-faq">
            <div className="sec-head" style={{ marginTop: 48 }}>
              <h2>Frequently Asked Questions</h2>
              <div className="gold-rule"></div>
            </div>
            {post.faqs.map((f) => (
              <div className="nd-faq-item" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>
            ))}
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
        <aside className="nd-form-card"><EnquiryForm project={post.title} /></aside>
      </div></section>
    </NdPage>
  );
}
