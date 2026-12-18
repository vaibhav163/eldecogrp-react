import React from "react";
import { getRoute } from "./routes.jsx";
import LeadPopup from "./components/LeadPopup.jsx";

// LeadPopup lives at the app root so it runs on EVERY page (home,
// landing, area, projects list, project pages, blogs, about, contact)
// exactly once — page footers no longer render their own copy.
export default function App({ path }) {
  return (
    <>
      {getRoute(path).element}
      <LeadPopup />
    </>
  );
}
