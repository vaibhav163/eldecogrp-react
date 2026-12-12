import React from "react";
import { PHONE, WA } from "../config.js";
import { BLOGS } from "../data/blogs.js";
import { Header, Footer, Breadcrumbs } from "../components/Layout.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";

export function BlogListPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="wrap">
            <span className="badge badge-alt">Authorized Channel Partner</span>
            <h1>Eldeco Group Project Blogs</h1>
            <p className="lead">
              Project overviews, launch updates and buying guides for Eldeco
              projects in Noida, Greater Noida and on the Yamuna Expressway —
              with verified details only.
            </p>
          </div>
        </section>
        <div className="wrap">
          <Breadcrumbs items={[["Home", "/"], ["Blogs", ""]]} />
        </div>
        <section>
          <div className="wrap">
            <div className="grid">
              {BLOGS.map((b) => (
                <article className="card" key={b.slug}>
                  <img loading="lazy" src={b.cover} alt={b.coverAlt} />
                  <div className="card-body">
                    <h3>{b.title}</h3>
                    <p className="loc">{b.dateLabel}</p>
                    <p>{b.excerpt}</p>
                    <div className="meta">
                      <a className="btn btn-primary" href={`/blogs/${b.slug}.html`}>
                        Read Blog →
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function BlogPostPage({ post }) {
  return (
    <>
      <Header />
      <main>
        <div className="wrap">
          <Breadcrumbs items={[["Home", "/"], ["Blogs", "/blogs.html"], [post.title, ""]]} />
        </div>
        <section>
          <div className="wrap">
            <span className="badge badge-alt">Authorized Channel Partner</span>
            <h1>{post.title}</h1>
            <p className="loc">{post.dateLabel}</p>
            <figure>
              <img src={post.cover} alt={post.coverAlt} style={{ width: "100%", height: "auto" }} />
              <figcaption>Artistic impression.</figcaption>
            </figure>
            <div dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
            {post.faqs && post.faqs.length > 0 && (
              <>
                <h2>Frequently Asked Questions</h2>
                {post.faqs.map((f) => (
                  <div key={f.q}>
                    <h3>{f.q}</h3>
                    <p>{f.a}</p>
                  </div>
                ))}
              </>
            )}
          </div>
        </section>
        <section id="enquire">
          <div className="wrap two-col">
            <div>
              <h2>Enquire Now</h2>
              <p>
                Tell us which Eldeco project you're considering — we'll reply on
                WhatsApp with the latest price, floor plans and availability.
              </p>
              <p>
                📞 Call: <a href={`tel:+91${PHONE}`}>+91 {PHONE}</a>
                <br />
                💬 WhatsApp:{" "}
                <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener">
                  Chat now
                </a>
              </p>
            </div>
            <aside>
              <EnquiryForm project={post.title} />
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
