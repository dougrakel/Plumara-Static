import { useState } from "react";
import type { ReactNode } from "react";
import { PlumaraBrand } from "../branding/PlumaraBrand";
import type { MarketingLink } from "./navigation";
import "./landing.css";
import { siteUrl } from "../siteUrl";
import { DEMO_URL } from "./demo";

const PublicLink: MarketingLink = ({ to, ...props }) => <a href={siteUrl(to === "/" ? "/" : `${to}/`)} {...props} />;

export function MarketingArrow() {
  return <svg className="plumara-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

/** One banner for every public page; section links return to the home page. */
export function MarketingHeader({ Link = PublicLink, home = false, describeLogo = true, navigationExtra, navigationAction }: {
  Link?: MarketingLink;
  home?: boolean;
  describeLogo?: boolean;
  navigationExtra?: ReactNode;
  navigationAction?: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const homePath = home ? "" : siteUrl("/");
  return <header className="plumara-header">
    <div className="plumara-container plumara-header__inner">
      <Link className="plumara-home" to="/" aria-label="Plumara home"><PlumaraBrand describeLogo={describeLogo} /></Link>
      <button className="plumara-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="marketing-navigation" onClick={() => { setMenuOpen(!menuOpen); }}>{menuOpen ? "Close" : "Menu"}<span aria-hidden="true">{menuOpen ? "−" : "+"}</span></button>
      <nav id="marketing-navigation" className={`plumara-nav${menuOpen ? " plumara-nav--open" : ""}`} aria-label="Main navigation" onClick={() => { setMenuOpen(false); }}>
        <a href={`${homePath}#platform`}>Platform</a>
        <a href={`${homePath}#how-it-works`}>How it works</a>
        <a href={`${homePath}#pricing`}>Pricing</a>
        <a href={DEMO_URL}>Demo</a>
        <Link to="/trust">Trust & privacy</Link>
        <Link to="/agreements">Agreements</Link>
        {navigationAction}
        {navigationExtra ?? <a className="plumara-button plumara-button--small" href={siteUrl("/coming-soon/")}>Portal sign in <MarketingArrow /></a>}
      </nav>
    </div>
  </header>;
}
