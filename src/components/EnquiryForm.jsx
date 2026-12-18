import React, { useRef, useState } from "react";
import { PHONE } from "../config.js";
import { enquiryWhatsAppUrl, sendEnquiryEmail, showToast, trackConversion } from "../lib/site.js";

// Enquiry form — submits through EmailJS so the lead arrives by email.
// If the email send fails, it falls back to opening WhatsApp with the same
// details (the site's original behaviour), so no enquiry is ever lost.
export default function EnquiryForm({ project = "", variant = "standard", onSuccess = null, options = null }) {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const proj = variant === "proj";
  const popup = variant === "popup";
  const noida2 = variant === "noida2";

  async function onSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const form = formRef.current;
    const fd = new FormData(form);
    const projectName = project || "Eldeco Group Projects";
    const d = {
      name: (fd.get("name") || "").toString(),
      phone: (fd.get("phone") || "").toString(),
      email: (fd.get("email") || "").toString(),
      interest: (fd.get("interest") || "").toString(),
      message: (fd.get("message") || "").toString(),
    };
    if (fd.get("consent")) d.message = (d.message ? d.message + " " : "") + "Consent: Yes — call/SMS/email/WhatsApp.";
    setSending(true);
    const ok = await sendEnquiryEmail(projectName, d);
    if (ok) {
      trackConversion("generate_lead", { project: projectName });
      showToast("Thank you! Your enquiry has been sent — our team will contact you shortly.");
      form.reset();
      if (onSuccess) onSuccess();
    } else {
      trackConversion("generate_lead", { project: projectName });
      showToast("Couldn't send online — opening WhatsApp…");
      window.open(enquiryWhatsAppUrl(projectName, d), "_blank");
    }
    setSending(false);
  }

  const fields = (
    <>
      <label>
        Name
        <input type="text" name="name" required placeholder="Your name" autoComplete="name" />
      </label>
      <label>
        Mobile
        <input type="tel" name="phone" required pattern="[0-9+ -]{10,15}" placeholder="10-digit mobile number" autoComplete="tel" />
      </label>
      <label>
        Email
        <input type="email" name="email" placeholder="Email (optional)" autoComplete="email" />
      </label>
      <label>
        Interested in
        <select name="interest" defaultValue="">
          <option value="">Select configuration</option>
          <option>2 BHK</option>
          <option>3 BHK</option>
          <option>4 BHK</option>
          <option>Penthouse / Duplex</option>
          <option>Other</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows="3" placeholder="I want price & availability details"></textarea>
      </label>
    </>
  );

  if (noida2) {
    return (
      <form ref={formRef} className="enquiry-form n2-form" data-project={project} onSubmit={onSubmit}>
        <div className="n2-form-row">
          <label>
            <span className="n2-sr">Your Name</span>
            <input type="text" name="name" required placeholder="Your Name" autoComplete="name" />
          </label>
          <label>
            <span className="n2-sr">Mobile Number</span>
            <input
              type="tel"
              name="phone"
              required
              pattern="[0-9]{10}"
              title="Please enter a 10-digit mobile number"
              inputMode="numeric"
              maxLength="10"
              placeholder="Mobile Number"
              autoComplete="tel"
            />
          </label>
        </div>
        <label>
          <span className="n2-sr">Email (Optional)</span>
          <input type="email" name="email" placeholder="Email (Optional)" autoComplete="email" />
        </label>
        <label>
          <span className="n2-sr">Interested in</span>
          <select name="interest" defaultValue="" aria-label="Interested in">
            <option value="">Interested in</option>
            {(options || []).map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
            <option value={`General Enquiry — ${project || "Eldeco Projects"}`}>General Enquiry</option>
          </select>
        </label>
        <label>
          <span className="n2-sr">Your Message (Optional)</span>
          <textarea name="message" rows="3" placeholder="Your Message (Optional)"></textarea>
        </label>
        <label className="n2-consent">
          <input type="checkbox" name="consent" defaultChecked required />
          <span>
            I authorize company representatives to Call, SMS, Email or WhatsApp me about its products and offers.
            This consent overrides any registration for DNC/NDNC.
          </span>
        </label>
        <button type="submit" className="n2-submit" disabled={sending}>
          {sending ? "Sending…" : "Get Details Now →"}
        </button>
      </form>
    );
  }

  if (proj) {
    return (
      <form ref={formRef} className="enquiry-form p-form" data-project={project} onSubmit={onSubmit}>
        <div className="p-form-strip">Express Your Interest</div>
        <div className="p-form-body">
          <p className="form-sub">Get price, floor plans &amp; a site visit on WhatsApp.</p>
          {fields}
          <button type="submit" className="p-submit" disabled={sending}>
            {sending ? "Sending…" : "Send Enquiry →"}
          </button>
          <p className="form-note">Submitting sends your enquiry to us instantly. No spam, ever.</p>
        </div>
      </form>
    );
  }

  if (popup) {
    return (
      <form ref={formRef} className="enquiry-form leadpop-form" data-project={project} onSubmit={onSubmit}>
        <label>
          Interested in
          <select name="interest" defaultValue="">
            <option value="">Select configuration</option>
            <option>2 BHK</option>
            <option>3 BHK</option>
            <option>4 BHK</option>
            <option>Penthouse / Duplex</option>
            <option>Other</option>
          </select>
        </label>
        <div className="leadpop-grid">
          <label>
            Your Name
            <input type="text" name="name" required placeholder="Your name" autoComplete="name" />
          </label>
          <label>
            Your Mobile Number
            <span className="leadpop-phone">
              <span className="leadpop-cc">+91</span>
              <input type="tel" name="phone" required pattern="[0-9+ -]{10,15}" placeholder="10-digit mobile number" autoComplete="tel" />
            </span>
          </label>
          <label>
            Your Email Address
            <input type="email" name="email" placeholder="you@example.com" autoComplete="email" />
          </label>
          <label>
            Message
            <input type="text" name="message" placeholder="I am interested in…" />
          </label>
        </div>
        <label className="leadpop-consent">
          <input type="checkbox" name="consent" defaultChecked required />
          <span>
            I authorize company representatives to Call, SMS, Email or WhatsApp me about its products and offers.
            This consent overrides any registration for DNC/NDNC.
          </span>
        </label>
        <button type="submit" className="leadpop-submit" disabled={sending}>
          {sending ? "Sending…" : "Submit"}
        </button>
        <p className="form-note">Submitting sends your enquiry to us instantly. No spam, ever.</p>
      </form>
    );
  }

  return (
    <form ref={formRef} className="enquiry-form" data-project={project} onSubmit={onSubmit}>
      <h3>Express Your Interest</h3>
      <p className="form-sub">Get price, floor plans &amp; a site visit on WhatsApp.</p>
      {fields}
      <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
        {sending ? "Sending…" : "Send Enquiry →"}
      </button>
      <p className="form-note">Submitting sends your enquiry to us instantly. No spam, ever.</p>
    </form>
  );
}
