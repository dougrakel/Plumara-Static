import { renderToString } from "react-dom/server";
import { ComingSoonPage, HomePage, NotFoundPage, PublicAgreementsPage, PublicTrustPage } from "./pages";
import { WorkflowPage } from "./workflow-pages";

/** Build-time rendering only: scripts/build.mjs pours each page's HTML into its template. */
export const pages: Record<string, () => string> = {
  "index.html": () => renderToString(<HomePage />),
  "trust/index.html": () => renderToString(<PublicTrustPage />),
  "coming-soon/index.html": () => renderToString(<ComingSoonPage />),
  "radiology-workflow/index.html": () => renderToString(<WorkflowPage topic="radiology-workflow" />),
  "referral-management/index.html": () => renderToString(<WorkflowPage topic="referral-management" />),
  "radiology-reporting/index.html": () => renderToString(<WorkflowPage topic="radiology-reporting" />),
  "oral-radiology-case-management/index.html": () => renderToString(<WorkflowPage topic="oral-radiology-case-management" />),
  "vs/dentread/index.html": () => renderToString(<WorkflowPage topic="vs/dentread" />),
  "agreements/index.html": () => renderToString(<PublicAgreementsPage />),
  "404.html": () => renderToString(<NotFoundPage />),
};
