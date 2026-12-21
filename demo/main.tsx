import "../site/portfolio.css";
import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@plumara/ui/tokens.css";
import { Badge, Button, Dialog, FormField, Input, Notice, Panel, PanelHeader, Select, Table, Tabs } from "@plumara/ui";
import { COMPANY_NAME, PRODUCT_ATTRIBUTION } from "../src/marketing/publicContact";
import { PlumaraBrand } from "../src/branding/PlumaraBrand";
import { StickyLayout } from "../src/app/StickyLayout";
import { REFERRAL_STEPS, WORKLIST_COLUMNS } from "../src/intake/workflow";
import { WorklistOverview } from "../src/intake/WorklistOverview";
import { FindingCategoryChoice } from "../src/reporting/FindingCategoryChoice";
import { CATEGORY_LABELS } from "../src/reporting/findings";
import type { FindingCategory } from "../src/reporting/findings";
import { asOverviewPage, initialCases, MODALITIES, sampleIntake, selectCases, STATUSES, transitionCase } from "./data";
import type { CaseFilters, CaseStatus, DemoCase } from "./data";
import "./demo.css";

const caseLink = (item: DemoCase) => "#/cases/" + item.id;
const reportLink = (item: DemoCase) => "#/reports/" + (item.status === "Finalized" ? "view/" : "draft/") + item.id;
const nav = [
  { label: "Reading practice", items: [["/dashboard", "Dashboard"], ["/worklist", "Worklist"], ["/reports", "Sample reports"]] },
  { label: "Referring practice", items: [["/intake", "Make a Referral"], ["/referrals", "Your Referrals"]] },
  { label: "Demo guide", items: [["/tour", "Tour guide"]] },
] as const;
const NO_FILTERS: CaseFilters = { query: "", status: "", modality: "", sort: "priority" };
function readRoute() { return window.location.hash.slice(1) || "/"; }

function CaseCard({ item }: { item: DemoCase }) {
  return <Panel as="article"><PanelHeader aside={<Badge tone={item.priority === "STAT" ? "warning" : "neutral"}>{item.priority}</Badge>}><h3><a href={caseLink(item)}>{item.patient}</a></h3></PanelHeader><p>{item.modality} · {item.practice}</p><p className="demo-muted">{item.received} · sample date</p><Badge>{item.status}</Badge></Panel>;
}

function IntakeExample({ added, onSubmit }: { added: boolean; onSubmit: () => void }) {
  const [step, setStep] = useState(0);
  const [section, setSection] = useState("new");
  const [study, setStudy] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, [step, section]);
  return <div className="plumara-intake">
    <Notice tone="info">Referring-practice workflow. These are fixed fictional examples. Every save, verification and submission is simulated.</Notice>
    <Tabs label="Make a Referral sections" variant="folder" selectedId={section} onSelect={setSection} tabs={[{ id: "new", label: "New Referral" }, { id: "drafts", label: "Drafts" }, { id: "sent", label: "Sent" }]}>
    {section === "drafts" ? <section className="plumara-panel plumara-intake__panel"><h2>Draft referrals</h2><p>{added ? "No fictional drafts remain in this tab." : "Quinn Simulation · CBCT · fictional draft in this tab only."}</p>{!added ? <Button variant="secondary" onClick={() => { setSection("new"); }}>Resume fictional draft</Button> : null}</section> : null}
    {section === "sent" ? <section className="plumara-panel plumara-intake__panel"><h2>Sent referrals</h2><p>{added ? "Quinn Simulation · fictional submission demonstrated in this tab." : "No fictional referrals have been submitted in this tab."}</p><p>No referral or notification was sent.</p></section> : null}
    {section === "new" ? <div className="plumara-intake__stack">
    <ol className="plumara-intake__steps" aria-label="Intake progress">{REFERRAL_STEPS.map((label, index) => <li key={label} aria-current={step === index ? "step" : undefined}><span aria-hidden="true">{index + 1}</span> {label}</li>)}</ol>
    <p role="status">Fictional draft kept in this tab only.</p>
    <section className="plumara-panel plumara-intake__panel">
      <h2 ref={heading} tabIndex={-1}>{REFERRAL_STEPS[step]}</h2>
      {step === 0 ? <dl className="demo-facts"><div><dt>Patient</dt><dd>Quinn Simulation</dd></div><div><dt>Date of birth</dt><dd>Jan 1, 1900 (fictional)</dd></div><div><dt>Administrative sex</dt><dd>Unknown</dd></div><div><dt>Patient state</dt><dd>Oregon</dd></div><div><dt>Prior order</dt><dd>No prior order</dd></div></dl> : null}
      {step === 1 ? <><h3>Modality, field of view, and interpretation</h3><p>CBCT · full field of view · interpretation</p><h3>Turnaround tier</h3><p>Routine · predefined example</p><p>Charges and payment processing are unavailable in the public demo.</p></> : null}
      {step === 2 ? <><h3>Clinical question</h3><p>{sampleIntake.question}</p><h3>Specialty context</h3><p>General dentistry</p><h3>Region of interest</h3><p>Predefined fictional study</p></> : null}
      {step === 3 ? <><h3>Prior order</h3><p>No prior linked to this fictional draft.</p><h3>Existing study uploads</h3><p>The real workflow verifies study uploads before submission. This demo uses a predefined outcome.</p><Button disabled={study} onClick={() => { setStudy(true); }}>{study ? "Sample study verified and ready" : "Use predefined study-ready example"}</Button><p>No files are selected, uploaded, processed or stored.</p></> : null}
      {step === 4 ? <><dl className="demo-facts"><div><dt>Patient</dt><dd>Quinn Simulation</dd></div><div><dt>Service</dt><dd>CBCT · full field of view</dd></div><div><dt>Turnaround tier</dt><dd>Routine</dd></div><div><dt>Clinical question</dt><dd>{sampleIntake.question}</dd></div><div><dt>Attachments</dt><dd>1 predefined study-ready example</dd></div><div><dt>Payment</dt><dd>Simulated outcome only; no charge</dd></div></dl><Notice tone="warning">Submitting adds a fictional case to this tab's Received worklist. No referral, payment or notification is sent.</Notice></> : null}
    </section>
    <div className="demo-actions"><Button variant="secondary" disabled={step === 0} onClick={() => { setStep(current => current - 1); }}>Back</Button>
      {step < 4 ? <Button disabled={step === 3 && !study} onClick={() => { setStep(current => current + 1); }}>Save and continue</Button> : <Button disabled={added} onClick={onSubmit}>{added ? "Sample already submitted" : "Submit fictional referral"}</Button>}
    </div>
    </div> : null}
    </Tabs>
  </div>;
}

function ReportExample({ item, update }: { item: DemoCase; update: (patch: Partial<DemoCase>, message: string) => void }) {
  const [section, setSection] = useState("findings");
  const [category, setCategory] = useState<FindingCategory | null>(null);
  const [attested, setAttested] = useState(false);
  const complete = item.status === "Completed";
  return <section className="plumara-report" aria-label="Report draft">
    <header><div><h2>{item.modality} structured report</h2><p>Fictional template · version 1</p></div><Badge tone={complete ? "success" : "warning"}>{complete ? "Complete" : "Required fields remaining"}</Badge></header>
    <Notice tone="info">The same draft, completeness and Review &amp; Sign sequence as the product, using predefined narrative only. No clinical report is saved or signed.</Notice>
    <p role="status">{complete ? "Fictional draft complete in this tab." : "Select the predefined report to demonstrate completion of the required fields."}</p>
    <Tabs className="plumara-report__tabs" label="Report sections" variant="folder" selectedId={section} onSelect={setSection} tabs={[{ id: "findings", label: "Findings" }, { id: "impression", label: "Impression" }, { id: "review", label: "Review & Sign" }]}>
      {section === "findings" ? <fieldset className="plumara-report__template-section"><legend>Findings</legend><p>{item.findings}</p><p>Diagnostic imaging is unavailable in this demo.</p></fieldset> : null}
      {section === "impression" ? <fieldset className="plumara-report__template-section"><legend>Impression</legend><p>{item.impression}</p><Button variant="secondary" onClick={() => { setAttested(false); update({ impression: "Predefined alternate summary: the sample referral question has been addressed. Fictional narrative only." }, "Predefined text selected in memory. Nothing was saved or submitted."); }}>Select alternate example text</Button></fieldset> : null}
      {section !== "review" ? <Button disabled={complete} onClick={() => { update(transitionCase(item, "complete"), "Simulated draft save: all required fictional fields are complete. The case moved to Completed."); }}>{complete ? "Predefined report complete" : "Use predefined complete report"}</Button> : null}
      {section === "review" ? <><h3>Review &amp; Sign</h3><p>Review each section before signing.</p><ul className="plumara-report__review-sections">{["Findings", "Impression"].map(label => <li key={label}><Button variant="secondary" onClick={() => { setSection(label.toLowerCase()); }}>{label}</Button><span>{complete ? "Required fields complete" : "Required fields remaining"}</span></li>)}</ul>
        {complete ? <div className="plumara-report__complete">
          <FindingCategoryChoice idPrefix="demo-finding" legend="Actionable Finding" description="Choose a category for this fictional example. Notifications and acknowledgments below are simulated." value={category} onChange={value => { setCategory(value); setAttested(false); }} />
          <label><input type="checkbox" checked={attested} onChange={event => { setAttested(event.target.checked); }} /> I reviewed this fictional report (demo attestation only).</label>
          <Button disabled={!attested || category === null} onClick={() => { if (category !== null) update(transitionCase(item, "finalize", category), "Simulated finalization only. No report was signed, submitted, delivered or billed."); }}>Sign and finalize report</Button>
        </div> : <p>Complete the predefined report fields before reviewing and signing.</p>}
      </> : null}
    </Tabs>
  </section>;
}

function App() {
  const [route, setRoute] = useState(readRoute);
  const [cases, setCases] = useState(initialCases);
  const [notice, setNotice] = useState("");
  const [filters, setFilters] = useState<CaseFilters>({ ...NO_FILTERS });
  const [status, setStatus] = useState<CaseStatus>("Received");
  const [referralsTab, setReferralsTab] = useState("finalized");
  const [resetCount, setResetCount] = useState(0);
  const [intakeOpen, setIntakeOpen] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const onRoute = () => { setRoute(readRoute()); setIntakeOpen(false); };
    window.addEventListener("hashchange", onRoute);
    return () => { window.removeEventListener("hashchange", onRoute); };
  }, []);
  const caseRoute = route.startsWith("/cases/");
  const reportRoute = route.startsWith("/reports/draft/") || route.startsWith("/reports/view/");
  const item = caseRoute || reportRoute ? cases.find(entry => route.endsWith("/" + entry.id)) : undefined;
  const titles: Record<string, string> = { "/": "Your expertise. A clearer workflow.", "/dashboard": "Practice dashboard", "/worklist": "Worklist", "/intake": "Make a Referral", "/referrals": "Your Referrals", "/reports": "Sample reports", "/tour": "Explore the workflow" };
  const title = titles[route] ?? (item ? caseRoute ? "Worklist" : item.status === "Finalized" ? "Report" : "Report Draft" : "Demo page not found");
  useEffect(() => {
    document.title = title + " · Plumara demo";
    heading.current?.focus();
    window.scrollTo(0, 0);
  }, [route, title]);
  const reset = () => {
    setCases(initialCases()); setFilters({ ...NO_FILTERS }); setStatus("Received"); setReferralsTab("finalized");
    setIntakeOpen(false); setResetCount(current => current + 1);
    if (route.endsWith("/demo-107")) window.location.hash = "/worklist";
    setNotice("Demo reset. All fictional cases and simulated changes are restored.");
  };
  const update = (id: string, patch: Partial<DemoCase>, message: string) => {
    setCases(current => current.map(entry => entry.id === id ? { ...entry, ...patch } : entry));
    setNotice(message);
  };
  const shown = selectCases(cases, { ...filters, status });
  const hasIntake = cases.some(entry => entry.id === sampleIntake.id);
  const addSample = () => {
    if (!hasIntake) setCases(current => [...current, { ...sampleIntake }]);
    setFilters({ ...NO_FILTERS }); setStatus("Received"); window.location.hash = "/worklist";
    setNotice("Simulated referral submitted and study-ready intake accepted. Quinn Simulation is on Received. No files, payments or notifications were sent.");
  };
  const intro = route === "/";
  const finalReport = item?.status === "Finalized";
  return <div className={intro ? "demo" : "demo demo-workspace plumara-shell"}>
    <StickyLayout />
    <a className="demo-skip" href="#main" onClick={event => { event.preventDefault(); heading.current?.focus(); }}>Skip to main content</a>
    {intro ? <>
      <header className="demo-header"><a href="#/" aria-label="Plumara demo home"><PlumaraBrand /></a><Badge tone="warning">Public demo</Badge><Button variant="secondary" onClick={reset}>Reset demo</Button></header>
      <div className="demo-banner"><strong>Fictional data only.</strong> Product workflow demo · no clinical use · changes reset on refresh.</div>
    </> : <header className="plumara-shell__header">
      <div className="plumara-shell__identity"><a href="#/" aria-label="Plumara demo home"><PlumaraBrand /></a><span className="plumara-shell__workspace">Cedar &amp; Coast Radiology</span></div>
      <div className="demo-workspace__label"><Badge tone="warning">Public demo</Badge></div>
      <div className="plumara-shell__tools"><Button variant="ghost" size="sm" onClick={reset}>Reset demo</Button></div>
      <div className="demo-banner"><strong>Fictional data only.</strong> Product workflow demo · no clinical use · changes reset on refresh.</div>
    </header>}
    <div className={intro ? "demo-landing" : "plumara-shell__body"}>
      {!intro ? <aside className="plumara-shell__sidebar"><nav className="plumara-shell__nav" aria-label="Demo navigation">{nav.map(group => <div className="plumara-shell__nav-group" key={group.label}><span className="plumara-shell__nav-group-label" id={"demo-nav-" + group.label.replaceAll(" ", "-")}>{group.label}</span><ul className="plumara-shell__nav-list" aria-labelledby={"demo-nav-" + group.label.replaceAll(" ", "-")}>{group.items.map(([path, label]) => <li key={path}><a className="plumara-shell__nav-link" href={"#" + path} aria-current={route === path ? "page" : undefined}>{label}</a></li>)}</ul></div>)}</nav></aside> : null}
      <main id="main" className={intro ? "demo-main" : "demo-main plumara-shell__main plumara-page"}>
        {intro ? <p className="demo-eyebrow">RADIOLOGY, CONNECTED</p> : null}<h1 className={intro ? undefined : "plumara-page-heading"} ref={heading} tabIndex={-1}>{title}</h1><p className="demo-announcement" role="status" aria-live="polite">{title}</p><p className="demo-status" role="status" aria-live="polite">{notice}</p>
        {intro ? <div className="demo-hero"><div><p className="demo-lede">From referral to report, explore the details that keep your practice connected.</p><p>Follow Plumara's referral, worklist and report workflow with six fictional cases.</p><a className="demo-cta" href="#/dashboard">Try the demo <span aria-hidden="true">→</span></a><p className="demo-muted">Immediate access · no registration · no patient information</p><p>This tour follows the product's stages. Uploads, payment, study interpretation, notifications and signatures use predefined examples; account security is not simulated.</p></div><Panel className="demo-hero-preview" surface="raised"><p className="demo-eyebrow">YOUR SAMPLE WORKSPACE</p><h2>A connected case workflow</h2><div className="demo-metrics"><div><strong>6</strong><span>Fictional cases</span></div><div><strong>3</strong><span>Imaging types</span></div><div><strong>4</strong><span>Worklist stages</span></div></div>{cases.slice(0, 3).map(entry => <CaseCard item={entry} key={entry.id} />)}</Panel></div> : null}
        {route === "/dashboard" ? <>
          <div className="demo-toolbar"><Button onClick={() => { setIntakeOpen(true); }}>Demonstrate intake</Button></div>
          <WorklistOverview page={asOverviewPage(cases)} onStatus={value => { setStatus(WORKLIST_COLUMNS.find(([id]) => id === value)?.[1] ?? "Received"); setFilters({ ...NO_FILTERS }); window.location.hash = "/worklist"; }} />
        </> : null}
        {route === "/intake" ? <IntakeExample key={resetCount} added={hasIntake} onSubmit={addSample} /> : null}
        {route === "/worklist" || (caseRoute && item) ? <section className="plumara-worklist" aria-label="Fictional practice reader worklist">
          <div className="demo-toolbar"><p>Fixed sample snapshot · all fictional cases loaded.</p><Button onClick={() => { setIntakeOpen(true); }}>Demonstrate intake</Button></div>
          <search className="plumara-toolbar plumara-worklist__controls-bar" aria-label="Sort and filter the worklist">
            <FormField label="Patient or referring practice" controlId="demo-search"><Input type="search" value={filters.query} maxLength={80} autoComplete="off" placeholder="Fictional examples only" onChange={event => { setFilters(current => ({ ...current, query: event.target.value })); }} /></FormField>
            <FormField label="Imaging type" controlId="demo-modality"><Select value={filters.modality} onChange={event => { setFilters(current => ({ ...current, modality: event.target.value })); }}><option value="">Every modality</option>{MODALITIES.map(value => <option key={value}>{value}</option>)}</Select></FormField>
            <FormField label="Sort by" controlId="demo-sort"><Select value={filters.sort} onChange={event => { setFilters(current => ({ ...current, sort: event.target.value })); }}><option value="priority">Priority order (the practice's own)</option><option value="newest">Received (newest first)</option><option value="oldest">Received (oldest first)</option><option value="patient">Patient name (A–Z)</option></Select></FormField>
            <Button variant="ghost" onClick={() => { setFilters({ ...NO_FILTERS }); }}>Clear filters</Button>
          </search>
          <Tabs label="Worklist status" variant="folder" selectedId={status} onSelect={value => { setStatus(value as CaseStatus); }} tabs={STATUSES.map(value => ({ id: value, label: value, aside: <Badge>{selectCases(cases, { ...filters, status: value }).length}</Badge> }))}>
            <p role="status">{shown.length} fictional cases shown</p>
            {shown.length === 0 ? <p className="plumara-worklist__empty">No cases match this status and the current filters.</p> : null}
            <div className="plumara-intake__review-table plumara-worklist__table" role="region" aria-label="Worklist cases table" tabIndex={0}><table><caption>{status} cases</caption><thead><tr>{["Patient", "Date of birth", "Submitting practice", "Tier", "Received", "Time remaining", "Reader"].map(label => <th scope="col" data-column={label === "Patient" ? "patient" : undefined} key={label}>{label}</th>)}</tr></thead><tbody>{shown.map(entry => <tr key={entry.id}><th scope="row" data-column="patient"><a className="plumara-worklist__patient" href={caseLink(entry)} aria-haspopup="dialog">{entry.patient}</a></th><td>Jan 1, 1900</td><td>{entry.practice}</td><td><Badge tone={entry.priority === "STAT" ? "warning" : "neutral"}>{entry.priority}</Badge></td><td>{entry.received}</td><td>{entry.status === "Received" ? "Fixed sample deadline" : entry.status === "Pending" ? "Claimed" : entry.status === "Completed" ? "Report completed" : "Signed (demo)"}</td><td>{entry.status === "Received" ? "Unassigned" : "Dr. Rowan Example"}</td></tr>)}</tbody></table></div>
          </Tabs>
        </section> : null}
        {reportRoute && item ? <><p><a href="#/worklist">Back to the Worklist</a></p><section className="plumara-report-draft__case"><strong>{item.patient}</strong><span>Date of birth: Jan 1, 1900 · fictional</span><span>Referring practice: {item.practice}</span><p><strong>Clinical question:</strong> {item.question}</p></section>
          {finalReport ? <section className="plumara-report plumara-report--final demo-report" aria-label="Final report"><header><h2>{item.modality} report</h2><Badge tone="success">Finalized (simulated)</Badge></header><h3>Findings</h3><p>{item.findings}</p><h3>Impression</h3><p>{item.impression}</p><h3>Reader</h3><p>Dr. Rowan Example · fictional. No actual signature or credential validation.</p><h3>Actionable Finding</h3><p>{CATEGORY_LABELS[item.category ?? "none"]}</p><h3>Delivery and acknowledgment</h3><p>{item.reportOpened ? "Opened by the fictional referring practice (simulated)." : "Not yet opened in this tab."}</p><Button variant="secondary" onClick={() => { update(item.id, { reportOpened: true }, "Simulated report access receipt. No report or notification was delivered."); }}>Open as referring practice</Button>
            {item.category === "category_1" || item.category === "category_2" ? <><p>{item.acknowledged ? "Acknowledged by the fictional referring practice." : "Awaiting the referring practice's acknowledgment."}</p><Button disabled={!item.reportOpened || item.acknowledged} onClick={() => { update(item.id, { acknowledged: true }, "Simulated acknowledgment recorded in memory. No communication was sent."); }}>Acknowledge fictional finding</Button></> : <p>No explicit acknowledgment is required for this example.</p>}
            <Notice tone="info">No report was signed, submitted, delivered, downloaded or billed. Reset or refresh restores the examples.</Notice></section> : item.status === "Pending" || item.status === "Completed" ? <ReportExample key={item.id + ":" + String(resetCount)} item={item} update={(patch, message) => { update(item.id, patch, message); }} /> : <Notice tone="warning">Claim the received case before opening its report draft.</Notice>}
        </> : null}
        {route === "/referrals" ? <><p>Referring-practice view of the fictional workflow.</p><Tabs label="Referral sections" variant="folder" selectedId={referralsTab} onSelect={setReferralsTab} tabs={[{ id: "finalized", label: "Finalized" }, { id: "submitted", label: "Submitted Referrals" }]}>
          <section className="plumara-arrivals" aria-label="Fictional referrals"><div className="plumara-arrivals__heading"><div><h2>{referralsTab === "finalized" ? "Finalized referrals" : "Submitted referrals"}</h2><p>{referralsTab === "finalized" ? "Fictional referrals with sample reports ready to view." : "Fictional referrals awaiting a sample report."}</p></div></div>
          <Table caption={referralsTab === "finalized" ? "Finalized referrals" : "Submitted referrals"}><thead><tr>{["Patient", "DOB", "Status", "Tier", "Deadline", "Submitted", "Report", "Updates"].map(label => <th scope="col" data-column={label === "Patient" ? "patient" : undefined} key={label}>{label}</th>)}</tr></thead><tbody>{cases.filter(entry => referralsTab === "finalized" ? entry.status === "Finalized" : entry.status !== "Finalized").map(entry => <tr key={entry.id}><th scope="row" data-column="patient"><a href={caseLink(entry)}>{entry.patient}</a></th><td>Jan 1, 1900</td><td>{entry.status}</td><td><Badge tone={entry.priority === "STAT" ? "warning" : "neutral"}>{entry.priority}</Badge></td><td>{entry.status === "Finalized" ? "Finalized" : "Fixed sample deadline"}</td><td>{entry.received}</td><td>{entry.status === "Finalized" ? <a href={reportLink(entry)}>View Report</a> : "Not available"}</td><td><a href={caseLink(entry)}>Referral Updates</a></td></tr>)}</tbody></Table></section>
        </Tabs></> : null}
        {route === "/reports" ? <><p className="demo-lede">Complete the draft, review and sign, then follow report access.</p><Notice tone="info">Report text is predefined. Select a pending or completed example to follow the real stage sequence.</Notice><div className="demo-report-grid">{cases.filter(entry => entry.status !== "Received").map(entry => <Panel key={entry.id}><PanelHeader aside={<Badge>{entry.status}</Badge>}><h2>{entry.patient}</h2><p>{entry.modality}</p></PanelHeader><p>{entry.impression}</p><a href={reportLink(entry)}>{entry.status === "Finalized" ? "Open final report" : "Open Report Draft"}</a></Panel>)}</div></> : null}
        {route === "/tour" ? <><p className="demo-lede">The product's workflow, with fictional examples.</p><ol className="demo-steps"><li><a href="#/intake">Make a Referral</a><p>Follow all five intake steps. Use the predefined study-ready example and submit the fictional referral.</p></li><li><a href="#/worklist">Received → Pending</a><p>Open Quinn Simulation, inspect its case details, and claim the case.</p></li><li><a href="#/reports">Completed → Finalized</a><p>Open the report draft. Select complete example text, Review &amp; Sign, choose an actionable finding, and confirm the demo attestation.</p></li><li><a href="#/referrals">Your Referrals</a><p>Open the final report as the referring practice and demonstrate its receipt or acknowledgment.</p></li></ol><Panel><h2>What this demo shows</h2><p>Explore the dashboard, worklist, case details, referral steps, report signing and referring-practice receipt using fictional examples.</p><p>Authentication, clinical validation, file processing, payments, signatures and notification delivery are unavailable in this demo. Predefined outcomes illustrate their place in the workflow.</p><Button onClick={() => { setIntakeOpen(true); }}>Demonstrate intake</Button></Panel></> : null}
        {!intro && !titles[route] && !item ? <Panel><p>This link is outside the fictional workflow.</p><a href="#/dashboard">Return to the dashboard</a></Panel> : null}
      </main>
    </div>
    <footer className="demo-footer"><p>Plumara · Public product demo · Fictional examples only · No clinical use</p><p>{PRODUCT_ATTRIBUTION}</p><nav aria-label="Plumara website"><a href="../">Plumara website</a></nav><p>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p></footer>
    <Dialog open={intakeOpen} onClose={() => { setIntakeOpen(false); }} title="Demonstrate fictional intake" closeButtonLabel="Close sample intake" footer={<Button onClick={() => { window.location.hash = "/intake"; setIntakeOpen(false); }}>Start the five-step referral</Button>}><p>Quinn Simulation · Fictional Cedar Dental · CBCT · Routine</p><p>Follow the product's Patient, Service, Clinical question, Priors and attachments, and Review steps using only predefined examples.</p><Notice tone="info">No upload, payment or clinical submission occurs. Refresh or Reset demo removes every simulated change.</Notice></Dialog>
    {/* Native close events belong to this case route and must not outlive it. */}
    {caseRoute && item ? <Dialog key={item.id} open onClose={() => { if (readRoute() === route) window.location.hash = "/worklist"; }} title="Case details" closeButtonLabel="Close case details" closeOnBackdropClick>
      <article className="demo-case"><header><h2>{item.patient}</h2><Badge>{item.status}</Badge></header><p>{item.id} · fictional patient</p><dl className="demo-facts"><div><dt>Date of birth</dt><dd>Jan 1, 1900</dd></div><div><dt>Submitting practice</dt><dd>{item.practice}</dd></div><div><dt>Tier</dt><dd>{item.priority}</dd></div><div><dt>Received</dt><dd>{item.received} (sample date)</dd></div><div><dt>Reader</dt><dd>{item.status === "Received" ? "Unassigned" : "Dr. Rowan Example"}</dd></div></dl><h3>Clinical question</h3><p>{item.question}</p>
        <div className="demo-actions"><Button disabled={item.status !== "Received"} onClick={() => { setStatus("Pending"); update(item.id, transitionCase(item, "claim"), "Simulated claim. This fictional case is now pending in this tab only."); }}>Claim case</Button><Button variant="secondary" disabled={item.status !== "Pending"} onClick={() => { setStatus("Received"); update(item.id, transitionCase(item, "release"), "Simulated release. This fictional case is back on Received."); }}>Release case</Button></div>
        {item.status !== "Received" ? <a href={reportLink(item)}>{item.status === "Finalized" ? "View Report" : "Open Report Draft"}</a> : <p>Claim this case to open its report draft.</p>}
        <h3>Reference images and study download</h3><Notice tone="info">No patient images are included. Diagnostic interpretation and study download are unavailable; the fictional study-ready outcome is predefined.</Notice><h3>Referral Updates</h3><p>Fictional referrer: “Please review the selected sample question.”</p><Button variant="secondary" onClick={() => { setNotice("Simulated reply: Sample question received. No message or email was sent."); }}>Use predefined reply</Button><h3>Case Timeline</h3><ol className="demo-steps"><li>Case received on the worklist<p>{item.received} · fixed sample date</p></li>{item.status !== "Received" ? <li>Case claimed by fictional reader</li> : null}{item.status === "Completed" || item.status === "Finalized" ? <li>Report completed (simulated)</li> : null}{item.status === "Finalized" ? <li>Report finalized (simulated)</li> : null}</ol>
      </article>
    </Dialog> : null}
  </div>;
}
const root = document.getElementById("root");
if (root === null) throw new Error("Missing demo root");
createRoot(root).render(<StrictMode><App /></StrictMode>);
