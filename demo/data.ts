/** Authored for this public tour. Never sourced from records, exports or seed_demo. */
import { WORKLIST_COLUMNS } from "../src/intake/workflow";
import type { FindingCategory } from "../src/reporting/findings";
import type { OverviewPage } from "../src/intake/WorklistOverview";
export type CaseStatus = typeof WORKLIST_COLUMNS[number][1];
export type Modality = "CBCT" | "Panoramic" | "TMJ MRI";
export interface DemoCase {
  id: string;
  patient: string;
  practice: string;
  modality: Modality;
  priority: "Routine" | "Priority" | "STAT";
  status: CaseStatus;
  received: string;
  question: string;
  findings: string;
  impression: string;
  category?: FindingCategory;
  acknowledged?: boolean;
  reportOpened?: boolean;
}
export const STATUSES: readonly CaseStatus[] = WORKLIST_COLUMNS.map(([, label]) => label);
export const MODALITIES: readonly Modality[] = ["CBCT", "Panoramic", "TMJ MRI"];
/** Fictional projection for the same request-free dashboard used by the product. */
export function asOverviewPage(cases: readonly DemoCase[]): OverviewPage {
  const priorities = { STAT: "stat_business_day", Priority: "priority_24h", Routine: "routine" } as const;
  return { next_cursor: null, truncated: false, items: cases.map(item => {
    const [given_name = "", ...family] = item.patient.split(" ");
    return { item_id: item.id, given_name, family_name: family.join(" "), practice_name: item.practice,
      priority: priorities[item.priority], status: WORKLIST_COLUMNS.find(([, label]) => label === item.status)?.[0] ?? "received" };
  }) };
}
export function initialCases(): DemoCase[] {
  return [
    { id: "demo-101", patient: "Avery Example", practice: "Fictional Cedar Dental", modality: "CBCT", priority: "STAT", status: "Received", received: "2026-01-08", question: "Fictional implant planning study: demonstrate anatomic review.", findings: "Illustrative template: describe the ridge, adjacent structures and image limitations here.", impression: "Sample implant planning summary. No images have been interpreted." },
    { id: "demo-102", patient: "Jordan Sample", practice: "Fictional Harbor Dental", modality: "Panoramic", priority: "Routine", status: "Received", received: "2026-01-07", question: "Fictional third-molar evaluation.", findings: "Illustrative template: describe third-molar position and adjacent anatomy.", impression: "Sample third-molar summary for the product tour only." },
    { id: "demo-103", patient: "Morgan Fiction", practice: "Fictional Cedar Dental", modality: "TMJ MRI", priority: "Priority", status: "Pending", received: "2026-01-06", question: "Fictional TMJ study: demonstrate structured reporting.", findings: "Illustrative template: describe disc position, joint spaces and study limitations.", impression: "Sample TMJ summary. This is not a clinical interpretation." },
    { id: "demo-104", patient: "Casey Placeholder", practice: "Fictional Meadow Dental", modality: "CBCT", priority: "Routine", status: "Completed", received: "2026-01-05", question: "Fictional endodontic evaluation.", findings: "Illustrative template: describe the tooth, surrounding bone and limitations.", impression: "Sample endodontic summary awaiting simulated finalization." },
    { id: "demo-105", patient: "Riley Demonstration", practice: "Fictional Harbor Dental", modality: "CBCT", priority: "Priority", status: "Finalized", received: "2026-01-04", question: "Fictional prior-study comparison.", findings: "Illustrative comparison: the selected fictional prior is displayed alongside the current study summary.", impression: "Example comparison narrative. No real studies or patient images are included." },
    { id: "demo-106", patient: "Taylor Testcase", practice: "Fictional Meadow Dental", modality: "Panoramic", priority: "Routine", status: "Finalized", received: "2026-01-03", question: "Fictional screening study.", findings: "Illustrative template: a systematic review of the dentition and supporting structures.", impression: "Sample screening narrative for demonstration only." },
  ];
}
export const sampleIntake: DemoCase = {
  id: "demo-107", patient: "Quinn Simulation", practice: "Fictional Cedar Dental", modality: "CBCT", priority: "Routine", status: "Received", received: "2026-01-09",
  question: "Predefined fictional referral added by the sample intake workflow.",
  findings: "Illustrative template: the fictional referral is ready for review.",
  impression: "Predefined example only. No files were uploaded or processed.",
};
export interface CaseFilters {
  query: string;
  status: string;
  modality: string;
  sort: string;
}
export function selectCases(cases: readonly DemoCase[], filters: CaseFilters): DemoCase[] {
  const query = filters.query.trim().toLowerCase();
  const priority = { STAT: 0, Priority: 1, Routine: 2 };
  return cases.filter(item =>
    (!query || [item.patient, item.practice, item.id].some(value => value.toLowerCase().includes(query))) &&
    (!filters.status || item.status === filters.status) &&
    (!filters.modality || item.modality === filters.modality)
  ).sort((a, b) => {
    if (filters.sort === "patient") return a.patient.localeCompare(b.patient);
    if (filters.sort === "oldest") return a.received.localeCompare(b.received);
    if (filters.sort === "priority") return priority[a.priority] - priority[b.priority] || b.received.localeCompare(a.received);
    return b.received.localeCompare(a.received);
  });
}

/** Same stage order as the product: claim, complete required fields, then sign. */
export function transitionCase(item: DemoCase, action: "claim" | "release" | "complete" | "finalize", category?: FindingCategory): DemoCase {
  if (action === "claim" && item.status === "Received") return { ...item, status: "Pending" };
  if (action === "release" && item.status === "Pending") return { ...item, status: "Received" };
  if (action === "complete" && item.status === "Pending") return { ...item, status: "Completed" };
  if (action === "finalize" && item.status === "Completed" && category !== undefined) return { ...item, status: "Finalized", category };
  return item;
}
