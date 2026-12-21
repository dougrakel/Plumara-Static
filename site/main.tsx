import "./portfolio.css";
import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { ComingSoonPage, HomePage, NotFoundPage, PublicAgreementsPage, PublicTrustPage } from "./pages";
import { isWorkflowTopic, WorkflowPage } from "./workflow-pages";

const root = document.getElementById("root");
if (root === null) throw new Error("Public website root is missing");
const page = document.documentElement.dataset.page;
if (page !== "home" && page !== "trust" && page !== "agreements" && page !== "coming-soon" && page !== "not-found" && !isWorkflowTopic(page)) throw new Error("Unknown public website page");
hydrateRoot(root, <StrictMode>{page === "not-found" ? <NotFoundPage /> : page === "agreements" ? <PublicAgreementsPage /> : page === "trust" ? <PublicTrustPage /> : page === "coming-soon" ? <ComingSoonPage /> : isWorkflowTopic(page) ? <WorkflowPage topic={page} /> : <HomePage />}</StrictMode>);
