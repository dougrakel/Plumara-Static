import { Badge, Button, Panel } from "@plumara/ui";
import type { PreviewWorklistItem } from "./api";
import { WORKLIST_COLUMNS } from "./workflow";
import { TIER_LABELS } from "./tiers";
import "./worklist-overview.css";

export interface OverviewPage {
  items: readonly Pick<PreviewWorklistItem, "item_id" | "given_name" | "family_name" | "practice_name" | "priority" | "status">[];
  next_cursor: string | null;
  truncated: boolean;
}

/** Summarizes exactly the loaded cases, with no requests or persistence. */
export function WorklistOverview({ page, onStatus }: {
  page: OverviewPage;
  onStatus: (status: string) => void;
}) {
  const received = page.items.filter(item => item.status === "received");
  return <div className="plumara-worklist-overview">
    <p>A clear view of your team's next steps.</p>
    <p className="plumara-worklist-overview__scope" role="note">
      Counts cover {page.items.length} loaded cases.
      {page.next_cursor || page.truncated ? " More cases are available; use Load more below to expand this overview." : " All available cases are loaded."}
    </p>
    <div className="plumara-worklist-overview__metrics" aria-label="Loaded case counts">
      {WORKLIST_COLUMNS.map(([value, label]) => <button type="button" key={value} onClick={() => { onStatus(value); }}>
        <strong>{page.items.filter(item => item.status === value).length}</strong><span>{label}</span>
      </button>)}
    </div>
    <div className="plumara-worklist-overview__panels">
      <Panel><h2>Ready for review</h2><p>Received cases in the practice's priority order.</p>
        {received.length === 0 ? <p>No received cases are loaded.</p> : <ul className="plumara-worklist-overview__cases" data-phi>
          {received.slice(0, 3).map(item => <li key={item.item_id}><strong>{item.family_name}, {item.given_name}</strong><span>{item.practice_name}</span><Badge tone={item.priority === "stat_business_day" ? "warning" : "neutral"}>{TIER_LABELS[item.priority]}</Badge></li>)}
        </ul>}
        <Button variant="secondary" onClick={() => { onStatus("received"); }}>Review received cases</Button>
      </Panel>
      <Panel><h2>Follow the connection</h2><ol>
        <li><strong>Received</strong><p>Inspect a case and claim it when its available actions permit.</p></li>
        <li><strong>Pending</strong><p>Open the report draft assigned to you and complete its required fields.</p></li>
        <li><strong>Completed → Finalized</strong><p>Review and sign, then follow report access and any required acknowledgment.</p></li>
      </ol></Panel>
    </div>
  </div>;
}
