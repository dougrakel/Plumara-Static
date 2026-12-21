/**
 * `@plumara/ui` — the design system.
 *
 * Importing anything from here also brings in `tokens.css`. That is
 * deliberate: every component is written against `var(--plumara-color-…)`, and a
 * custom property with nothing behind it resolves to nothing at all — so a
 * consumer who forgot the token sheet would get a page of unstyled controls
 * and black-on-black text rather than an error. `@plumara/ui/tokens.css` remains
 * separately importable for apps that need to control stylesheet order.
 */

import "./tokens.css";

export { Badge } from "./components/Badge";
export type { BadgeProps, BadgeTone } from "./components/Badge";

export { Button } from "./components/Button";
export type { ButtonProps, ButtonSize, ButtonVariant } from "./components/Button";

export { Dialog } from "./components/Dialog";
export type { DialogProps } from "./components/Dialog";

export { FormField, useFieldContext } from "./components/FormField";
export type { FieldContextValue, FormFieldProps } from "./components/FormField";

export { Input } from "./components/Input";
export type { InputProps } from "./components/Input";

export { Notice } from "./components/Notice";
export type { NoticeProps, NoticeTone } from "./components/Notice";

export { Panel, PanelFooter, PanelHeader } from "./components/Panel";
export type { PanelFooterProps, PanelHeaderProps, PanelProps, PanelSurface } from "./components/Panel";

export { Select } from "./components/Select";
export type { SelectProps } from "./components/Select";

export { Tabs } from "./components/Tabs";
export type { TabDefinition, TabsProps, TabsVariant } from "./components/Tabs";

export {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "./components/Table";
export type {
  TableCellProps,
  TableHeaderCellProps,
  TableProps,
  TableRowProps,
  TableSectionProps,
} from "./components/Table";

export { Toast, ToastRegion } from "./components/Toast";
export type { ToastMessage, ToastProps, ToastRegionProps, ToastTone } from "./components/Toast";

/*
 * The token layer itself, for the one consumer that needs to write to it: a
 * tenant palette arriving over the network (1.1c) re-points these properties at
 * runtime, and the application applying it must be able to say which names are
 * real and which cascade blocks to write them under. Both are facts about the
 * design system, so they are published by the design system rather than
 * transcribed into an app that would drift from it.
 */
export { SEMANTIC_COLOR_PREFIX, SEMANTIC_COLOR_TOKENS, THEME_SELECTORS } from "./semantic-tokens";
export type { ThemeSelector } from "./semantic-tokens";
