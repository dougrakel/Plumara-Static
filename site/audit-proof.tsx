import { siteUrl } from "../src/siteUrl";
type Portrait = { src: string; width: number; height: number };
type Testimonial = { name: string; role: string; practice: string; quote: string; photo: Portrait };
type Usage = { count: number; label: string; source: string; practices: readonly string[] };
type Founder = { name: string; reason: string; profile: string; photo: Portrait };
type Recognition = { title: string; publisher: string; url: string; date: string };
type Screenshot = { name: string; height: number; alt: string; caption: string };

type PublicProof = {
  testimonials?: readonly Testimonial[];
  usage?: Usage;
  founder?: Founder;
  recognition?: readonly Recognition[];
};

// Add only approved public material. Screenshots must use synthetic cases.
// Review each new image path against both public artifact allowlists.
const proof: PublicProof = {};

export function Testimonials() {
  if (!proof.testimonials?.length) return null;
  return <section className="plumara-section plumara-container" aria-labelledby="testimonials-heading">
    <h2 id="testimonials-heading">What reading practices say</h2>
    <div className="plumara-features">{proof.testimonials.map(({ name, role, practice, quote, photo }) =>
      <figure className="plumara-feature" key={name + practice}>
        <img {...photo} alt={name} loading="lazy" />
        <blockquote><p>{quote}</p></blockquote>
        <figcaption>{name}, {role}, {practice}</figcaption>
      </figure>
    )}</div>
  </section>;
}

export function UsageProof() {
  if (!proof.usage) return null;
  const { count, label, source, practices } = proof.usage;
  return <div className="plumara-hero__subscription">
    <p><strong>{count}</strong> {label}</p>
    <p>{source}</p>
    {practices.length > 0 && <ul>{practices.map(practice => <li key={practice}>{practice}</li>)}</ul>}
  </div>;
}

export function FounderProfile({ compact = false }: { compact?: boolean }) {
  if (!proof.founder) return null;
  const { name, reason, profile, photo } = proof.founder;
  if (compact) return <p>Founded by <a href={siteUrl("/trust/#founder")}>{name}</a></p>;
  return <section id="founder" aria-labelledby="founder-heading">
    <h2 id="founder-heading">Meet the founder</h2>
    <img {...photo} alt={name} loading="lazy" />
    <p><strong>{name}</strong></p>
    <p>{reason}</p>
    <a href={profile} rel="noreferrer">{name}’s profile</a>
  </section>;
}

export function ThirdPartyProof() {
  if (!proof.recognition?.length) return null;
  return <section aria-labelledby="recognition-heading">
    <h2 id="recognition-heading">Reviews and coverage</h2>
    <ul>{proof.recognition.map(({ title, publisher, url, date }) =>
      <li key={url}><a href={url} rel="noreferrer">{title}</a> · {publisher} · <time dateTime={date}>{date}</time></li>
    )}</ul>
  </section>;
}

const worklist = {
  name: "practice-worklist",
  height: 953,
  alt: "Plumara worklist showing pending cases, due times, and reader assignments",
  caption: "Fictional example: Track case status, deadlines, and reader assignments.",
};

const workflowDetails = [
  {
    name: "report-review-and-sign",
    height: 1245,
    alt: "Plumara report review with required fields complete and the signing controls visible",
    caption: "Fictional example: Check required fields, record actionable findings, and sign the report.",
  },
  {
    name: "practice-invoice",
    height: 1326,
    alt: "Plumara invoice register showing payment status and an expanded CBCT report line item",
    caption: "Fictional example: Review payment status and invoice line items.",
  },
];

function PortalScreenshot({ screenshot, hero = false }: { screenshot: Screenshot; hero?: boolean }) {
  const src = siteUrl(`/media/${screenshot.name}.png`);
  return <figure className="plumara-preview plumara-audit-screenshot">
    <a href={src} aria-label={`${screenshot.alt}. Open full-size screenshot.`}>
      <img src={src} srcSet={`${siteUrl(`/media/${screenshot.name}-720.png`)} 720w, ${src} 1440w`}
        sizes={hero ? "(max-width: 45rem) calc(100vw - 3.3rem), 50vw" : "(max-width: 45rem) calc(100vw - 2.5rem), 50vw"}
        width={1440} height={screenshot.height} alt={screenshot.alt} loading={hero ? "eager" : "lazy"} decoding="async" />
    </a>
    <figcaption>{screenshot.caption}</figcaption>
  </figure>;
}

export const worklistScreenshot = <PortalScreenshot screenshot={worklist} hero />;

export function WorkflowScreenshots() {
  return <section className="plumara-workflow-examples" aria-labelledby="workflow-examples-heading">
    <h3 id="workflow-examples-heading">See the practice workflow</h3>
    <p id="workflow-examples-note">The video and screenshots show fictional patients, practices, and cases.</p>
    <figure className="plumara-workflow-video">
      <video controls playsInline preload="none" width={1920} height={1080}
        poster={siteUrl("/media/plumara-practice-overview.jpg")} aria-label="Plumara practice workflow video" aria-describedby="workflow-video-description workflow-examples-note">
        <source src={siteUrl("/media/plumara-practice-overview.mp4")} type="video/mp4" />
      </video>
      <figcaption id="workflow-video-description">
        Watch a 14-second overview of the practice dashboard, referral worklist, and finalized report.
      </figcaption>
    </figure>
    <div className="plumara-platform-screenshots">
      {workflowDetails.map(screenshot => <PortalScreenshot key={screenshot.name} screenshot={screenshot} />)}
    </div>
  </section>;
}
