import "./plumara-brand.css";
import { siteUrl } from "../siteUrl";

/** The product identity, independent of a practice’s portal branding. */
export function PlumaraBrand({ describeLogo = false }: { describeLogo?: boolean } = {}) {
  return <span className="plumara-brand"><img className="plumara-brand__icon" src={siteUrl("/brand/plumara-logo-256.png?v=w06")} width={40} height={40} alt={describeLogo ? "Plumara logo" : ""} decoding="async" /><span aria-hidden={describeLogo || undefined}>Plumara</span></span>;
}
