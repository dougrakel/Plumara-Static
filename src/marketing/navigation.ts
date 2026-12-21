import type { ComponentType, ReactNode } from "react";

/** Presentation links shared by the application and the independent public site. */
export type MarketingLink = ComponentType<{
  to: "/" | "/trust" | "/agreements";
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}>;
