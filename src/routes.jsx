import React from "react";
import { PROJECTS } from "./data/projects.js";
import { CONTENT } from "./data/content.js";
import { LANDING_PAGES, NOIDA_2BHK_FAQS, NOIDA_3BHK_FAQS, GREATER_NOIDA_3BHK_FAQS, landingBySlug } from "./data/landing.js";
import { BLOGS, blogBySlug } from "./data/blogs.js";
import { DOMAIN } from "./config.js";
import HomePage, { HOME_FAQS } from "./pages/HomePage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import LiveGreensPage, { LG_FAQS } from "./pages/LiveGreensPage.jsx";
import AreaPage from "./pages/AreaPage.jsx";
import LandingPage, { DESIGN_FAQS } from "./pages/LandingPage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import { BlogListPage, BlogPostPage } from "./pages/BlogPages.jsx";
import { AboutPage, ContactPage, NotFoundPage } from "./pages/SimplePages.jsx";
import {
  areaPageName,
  faqLd,
  ldBreadcrumb,
  projectBreadcrumbItems,
  projectDesc,
  projectListingLd,
  projectTitle,
} from "./lib/site.js";

const bySlug = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));

function itemListLd(area) {
  const projects = PROJECTS.filter((p) => p.area === area.area);
  return projectListLd(area.h1, projects);
}

function projectListLd(name, projects) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `${DOMAIN}/projects/${p.slug}.html`,
    })),
  };
}

export function getRoute(rawPath) {
  let path = rawPath || "/";
  if (path === "/index.html") path = "/";
  if (path === "/") {
    return {
      path, file: "index.html", bodyClass: "",
      head: {
        title: CONTENT.home.title, desc: CONTENT.home.desc, path: "/",
        ogImage: CONTENT.home.ogImage,
        preloadImage: "/assets/images/projects/eldeco-live-by-the-greens/hero.webp",
        lds: [CONTENT.home.graph, faqLd(HOME_FAQS)],
      },
      element: <HomePage />,
    };
  }
  const projMatch = path.match(/^\/projects\/([a-z0-9-]+)\.html$/);
  if (projMatch && bySlug[projMatch[1]]) {
    const p = bySlug[projMatch[1]];
    const desc = projectDesc(p);
    return {
      path, file: `projects/${p.slug}.html`, bodyClass: "proj",
      head: {
        title: projectTitle(p), desc, path,
        ogImage: DOMAIN + p.images.hero, projectFonts: true,
        lds: [ldBreadcrumb(projectBreadcrumbItems(p)), projectListingLd(p, desc), faqLd(p.slug === "eldeco-live-by-the-greens" ? LG_FAQS : p.faqs)],
      },
      element: p.slug === "eldeco-live-by-the-greens" ? <LiveGreensPage /> : <ProjectPage p={p} />,
    };
  }
  const areaMatch = path.match(/^\/areas\/([a-z0-9-]+)\.html$/);
  if (areaMatch) {
    const area = CONTENT.areas.find((a) => a.slug === areaMatch[1]);
    if (area) {
      return {
        path, file: `areas/${area.slug}.html`, bodyClass: "",
        head: {
          title: area.title, desc: area.desc, path, ogImage: area.ogImage,
          lds: [ldBreadcrumb([["Home", "/"], [area.h1, path]]), itemListLd(area), ...(DESIGN_FAQS[`areas/${area.slug}`] ? [faqLd(DESIGN_FAQS[`areas/${area.slug}`])] : [])],
        },
        element: <AreaPage area={area} />,
      };
    }
  }
  if (path === "/projects.html") {
    return {
      path, file: "projects.html", bodyClass: "",
      head: {
        title: "All Eldeco Group Projects in Noida, Greater Noida & Yamuna Expressway | Authorized Channel Partner",
        desc: "All 23 Eldeco Group projects in Noida, Greater Noida & Yamuna Expressway — new launch, ongoing and completed homes with RERA details. Price on request, enquire on WhatsApp.",
        path, ogImage: CONTENT.home.ogImage,
        lds: [
          ldBreadcrumb([["Home", "/"], ["All Eldeco Projects", path]]),
          { ...projectListLd("All Eldeco Group Projects in Noida, Greater Noida & Yamuna Expressway", PROJECTS),
            "@id": `${DOMAIN}/projects.html#projects` },
        ],
      },
      element: <ProjectsPage />,
    };
  }
  if (path === "/blogs.html") {
    return {
      path, file: "blogs.html", bodyClass: "",
      head: {
        title: "Eldeco Group Project Blogs — Launches, Updates & Buying Guides | Authorized Channel Partner",
        desc: "Eldeco Group project blogs — new launch overviews, project updates and buying guides for Noida, Greater Noida & Yamuna Expressway, with verified details only.",
        path, ogImage: CONTENT.home.ogImage,
        lds: [ldBreadcrumb([["Home", "/"], ["Blogs", path]])],
      },
      element: <BlogListPage />,
    };
  }
  const blogMatch = path.match(/^\/blogs\/([a-z0-9-]+)\.html$/);
  if (blogMatch && blogBySlug[blogMatch[1]]) {
    const post = blogBySlug[blogMatch[1]];
    return {
      path, file: `blogs/${post.slug}.html`, bodyClass: "",
      head: {
        title: post.metaTitle, desc: post.desc, path,
        ogImage: DOMAIN + post.cover,
        lds: [
          ldBreadcrumb([["Home", "/"], ["Blogs", "/blogs.html"], [post.title, path]]),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.desc,
            image: DOMAIN + post.cover,
            datePublished: post.date,
            author: { "@type": "Organization", name: "eldecogrp.com — Authorized Channel Partner" },
            mainEntityOfPage: `${DOMAIN}${path}`,
          },
          faqLd(post.faqs),
        ],
      },
      element: <BlogPostPage post={post} />,
    };
  }
  const landingMatch = path.match(/^\/([a-z0-9-]+)\.html$/);
  if (landingMatch && landingBySlug[landingMatch[1]]) {
    const page = landingBySlug[landingMatch[1]];
    const matches = page.matches();
    return {
      path, file: `${page.slug}.html`, bodyClass: "",
      head: {
        title: page.title, desc: page.desc, path,
        ogImage: matches.length ? DOMAIN + matches[0].images.hero : CONTENT.home.ogImage,
        lds: [
          ldBreadcrumb([["Home", "/"], [page.h1, path]]),
          projectListLd(page.h1, matches),
          ...(page.slug === "2-bhk-flats-in-noida" ? [faqLd(NOIDA_2BHK_FAQS)] : []),
          ...(page.slug === "3-bhk-flats-in-noida" ? [faqLd(NOIDA_3BHK_FAQS)] : []),
          ...(page.slug === "3-bhk-flats-in-greater-noida" ? [faqLd(GREATER_NOIDA_3BHK_FAQS)] : []),
          ...(DESIGN_FAQS[page.slug] && !["2-bhk-flats-in-noida", "3-bhk-flats-in-noida", "3-bhk-flats-in-greater-noida"].includes(page.slug)
            ? [faqLd(DESIGN_FAQS[page.slug])]
            : []),
        ],
      },
      element: <LandingPage page={page} />,
    };
  }
  if (path === "/about.html") {
    return {
      path, file: "about.html", bodyClass: "",
      head: {
        title: CONTENT.about.title, desc: CONTENT.about.desc, path,
        ogImage: CONTENT.about.ogImage,
        lds: [ldBreadcrumb([["Home", "/"], ["About Eldeco Group", path]])],
      },
      element: <AboutPage />,
    };
  }
  if (path === "/contact.html") {
    return {
      path, file: "contact.html", bodyClass: "",
      head: {
        title: CONTENT.contact.title, desc: CONTENT.contact.desc, path,
        ogImage: CONTENT.contact.ogImage,
        lds: [ldBreadcrumb([["Home", "/"], ["Contact Us", path]])],
      },
      element: <ContactPage />,
    };
  }
  // 404.html and any unknown path
  return {
    path: "/404.html", file: "404.html", bodyClass: "",
    head: {
      title: CONTENT.notFound.title, desc: CONTENT.notFound.desc, path: "/404.html",
      ogImage: CONTENT.notFound.ogImage, robots: "noindex, follow",
    },
    element: <NotFoundPage />,
  };
}

export function allRoutes() {
  const paths = [
    "/",
    ...CONTENT.areas.map((a) => `/areas/${a.slug}.html`),
    "/projects.html",
    "/about.html",
    "/contact.html",
    ...LANDING_PAGES.map((p) => `/${p.slug}.html`),
    "/blogs.html",
    ...BLOGS.map((b) => `/blogs/${b.slug}.html`),
    ...PROJECTS.map((p) => `/projects/${p.slug}.html`),
    "/404.html",
  ];
  return paths.map((p) => getRoute(p));
}

export { areaPageName };
