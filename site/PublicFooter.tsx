import { PlumaraBrand } from "../src/branding/PlumaraBrand";
import { COMPANY_NAME, PRODUCT_ATTRIBUTION } from "../src/marketing/publicContact";
import { DEMO_URL } from "../src/marketing/demo";
import { FounderProfile } from "./audit-proof";
import "./public-footer.css";
import { siteUrl } from "../src/siteUrl";

const groups = [
  { label: "Explore", links: [
    { label: "Plumara home", href: siteUrl("/") },
    { label: "Platform", href: siteUrl("/#platform") },
    { label: "How it works", href: siteUrl("/#how-it-works") },
    { label: "Pricing", href: siteUrl("/#pricing") },
  ] },
  { label: "Workflow", links: [
    { label: "Radiology workflow", href: siteUrl("/radiology-workflow/") },
    { label: "Referral management", href: siteUrl("/referral-management/") },
    { label: "Structured reporting", href: siteUrl("/radiology-reporting/") },
    { label: "Oral radiology case management", href: siteUrl("/oral-radiology-case-management/") },
    { label: "Plumara vs. Dentread OS", href: siteUrl("/vs/dentread/") },
  ] },
  { label: "Resources", links: [
    { label: "Trust & privacy", href: siteUrl("/trust/") },
    { label: "Customer agreements", href: siteUrl("/agreements/") },
    { label: "Practice portal", href: siteUrl("/coming-soon/") },
    { label: "Explore the fictional demo", href: DEMO_URL },
  ] },
] as const;

/** A single public site map, including on nested pages and error pages. */
export function PublicFooter() {
  return <footer className="plumara-public-footer">
    <div className="plumara-container">
      <div className="plumara-public-footer__heading">
        <a className="plumara-home" href={siteUrl("/")} aria-label="Plumara home"><PlumaraBrand describeLogo /></a>
        <p>Radiology, connected.<br />Built around your practice.</p>
      </div>
      <nav aria-labelledby="public-site-map-title">
        <h2 id="public-site-map-title">Site Map</h2>
        <div className="plumara-public-footer__groups">
          {groups.map(group => <div key={group.label}>
            <h3>{group.label}</h3>
            <ul>{group.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
          </div>)}
        </div>
      </nav>
      <div className="plumara-public-footer__company">
        <a className="plumara-public-footer__company-logo" href="https://pluma.solutions" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" aria-label="Pluma Solutions website (opens in a new tab)">
          <img src={siteUrl("/brand/pluma-solutions-logo-224.png")}
            srcSet={`${siteUrl("/brand/pluma-solutions-logo-112.png")} 112w, ${siteUrl("/brand/pluma-solutions-logo-224.png")} 224w, ${siteUrl("/brand/pluma-solutions-logo-336.png")} 336w`}
            sizes="7rem" width="224" height="219" alt="Pluma Solutions logo" loading="lazy" decoding="async" />
        </a>
        <div>
          <p>{PRODUCT_ATTRIBUTION}</p>
          <FounderProfile compact />
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
        </div>
      </div>
    </div>
  </footer>;
}
