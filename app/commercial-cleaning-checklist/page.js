import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Walkthrough from "../components/Walkthrough";
import SiteScripts from "../components/SiteScripts";
import styles from "../_industry/IndustryPage.module.css";
import { PHONE_DISPLAY, PHONE_TEL } from "../_industry/content";

const TITLE = "Free Commercial Cleaning Checklist (PDF)";
const DESCRIPTION =
  "Download a free commercial cleaning checklist for offices, practices, and commercial buildings, plus 10 questions to ask before hiring or switching cleaning companies.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/commercial-cleaning-checklist" },
  openGraph: {
    type: "website",
    url: "/commercial-cleaning-checklist",
    siteName: "Spotless Spaces",
    title: `${TITLE} | Spotless Spaces`,
    description: DESCRIPTION,
    images: [{ url: "/logo.jpg", width: 400, height: 400, alt: "Spotless Spaces logo" }],
  },
};

const FACILITIES = [
  "Office / professional suite",
  "Medical or dental office",
  "Multi-tenant / managed building",
  "School / private academy",
  "Church / place of worship",
  "Gym / fitness center",
  "Daycare / child care center",
  "Salon / spa / med spa",
  "Veterinary clinic",
  "Retail / dealership / warehouse",
  "Other",
];

export default function ChecklistPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Free Checklist</span>
        </div>

        <section className={styles.hero}>
          <p className={styles.eyebrow}>Free Download</p>
          <h1 className={styles.h1}>The Commercial Cleaning Checklist</h1>
          <p className={styles.intro}>
            See what a complete cleaning scope should cover for your office, practice, or building, room by room,
            with typical frequencies. Use it to compare quotes or check up on your current cleaning service. It also
            includes 10 questions to ask before you hire or switch cleaning companies.
          </p>
        </section>

        <section className={styles.section}>
          <div className="quote-card" style={{ maxWidth: "620px" }}>
            <div id="checklist-form">
              <h2 className={styles.h2} style={{ marginTop: 0 }}>Get the checklist</h2>
              <form name="checklist-download" id="checklist-form-tag" data-netlify="true" netlify-honeypot="bot-field">
                <input type="hidden" name="form-name" value="checklist-download" />
                <input type="hidden" name="subject" value="New Checklist Download (Commercial Lead)" />
                <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
                  <label>Leave this field blank<input name="bot-field" tabIndex="-1" autoComplete="off" /></label>
                </div>
                <div className="qb-row2">
                  <div className="qb-field">
                    <label htmlFor="c-name">Your name *</label>
                    <input type="text" name="name" id="c-name" required autoComplete="name" placeholder="Jamie Rivera" />
                  </div>
                  <div className="qb-field">
                    <label htmlFor="c-email">Work email *</label>
                    <input type="email" name="email" id="c-email" required autoComplete="email" placeholder="jamie@company.com" />
                  </div>
                </div>
                <div className="qb-row2">
                  <div className="qb-field">
                    <label htmlFor="c-business">Business name</label>
                    <input type="text" name="business" id="c-business" placeholder="Acme Offices LLC" />
                  </div>
                  <div className="qb-field">
                    <label htmlFor="c-facility">Facility type</label>
                    <select name="facility-type" id="c-facility" defaultValue="">
                      <option value="" disabled>Select one</option>
                      {FACILITIES.map((f) => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>
                </div>
                <p id="checklist-error" role="alert" style={{ display: "none", color: "#b42318", fontSize: ".9rem", fontWeight: 700, margin: "0 0 10px" }}></p>
                <button type="button" className="btn btn-gold" id="checklist-submit" style={{ width: "100%" }}>
                  Send Me the Checklist
                </button>
                <p style={{ textAlign: "center", fontSize: ".85rem", color: "var(--slate)", margin: "12px 0 0" }}>
                  The download opens right away. No spam, just a helpful follow-up from our team.
                </p>
              </form>
            </div>
            <div id="checklist-confirm" style={{ display: "none", textAlign: "center", padding: "10px 0" }}>
              <h3>Your checklist is ready<span id="checklist-confirm-name"></span>!</h3>
              <p>
                <a href="/Commercial_Cleaning_Checklist.pdf" target="_blank" rel="noopener" className="btn btn-gold" id="checklist-download-link">
                  Download the PDF
                </a>
              </p>
              <p style={{ color: "var(--slate)", maxWidth: "440px", margin: "14px auto 0" }}>
                Want the checklist built around your building? Request a free walkthrough below, or call{" "}
                <a href={`tel:${PHONE_TEL}`} data-location="checklist_confirm">{PHONE_DISPLAY}</a>.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.h2}>What&apos;s inside</h2>
          <div className={styles.grid}>
            <div className={styles.card}><h3 className={styles.h3}>Room-by-room tasks</h3><p>Lobbies, offices, conference rooms, restrooms, kitchens, and break rooms, with a checkbox for every task.</p></div>
            <div className={styles.card}><h3 className={styles.h3}>Typical frequencies</h3><p>Which tasks belong on every visit, and which are weekly, monthly, or quarterly.</p></div>
            <div className={styles.card}><h3 className={styles.h3}>Deep-clean schedule</h3><p>Periodic carpet, floor, wall, and blind cleaning that often gets left out of quotes.</p></div>
            <div className={styles.card}><h3 className={styles.h3}>10 questions to ask</h3><p>Insurance, crew consistency, supplies, contract terms, and more, before you sign with anyone.</p></div>
          </div>
        </section>
      </main>
      <Walkthrough />
      <Footer />
      <SiteScripts />
    </>
  );
}
