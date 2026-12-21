import { useCallback, useId, useRef } from "react";
import type { KeyboardEvent, ReactNode } from "react";

import "./Tabs.css";

export interface TabDefinition {
  /** Stable identity, used in the URL-free selection state and the DOM ids. */
  id: string;
  label: string;
  /** An optional count or status shown after the label — a Badge, usually. */
  aside?: ReactNode;
}

export type TabsVariant = "underline" | "folder";

export interface TabsProps {
  /** The tab strip's own accessible name. Required: see below. */
  label: string;
  /**
   * How the strip is drawn.
   *
   * `underline` is the page-level strip. `folder` is for a strip *inside* one
   * of those panels: tabs drawn as file-folder tabs sitting on their panel, so
   * a nested strip does not read as a second set of peers to the one above it.
   * The distinction is visual only — both are the same widget to a screen
   * reader, which is why it is a variant rather than a second component.
   */
  variant?: TabsVariant;
  tabs: readonly TabDefinition[];
  selectedId: string;
  onSelect: (id: string) => void;
  /** The selected tab's panel. The caller renders one panel, not all of them. */
  children: ReactNode;
  className?: string;
}

/**
 * A tab strip and the one panel it is showing.
 *
 * **Manual activation, not automatic.** Arrow keys move focus along the strip
 * and `Enter`/`Space` selects — rather than selecting on focus, which is the
 * other pattern APG allows. The panels here are boards that fetch when they
 * mount, so arrowing past a tab would fire that tab's request; on the findings
 * boards that request is a practice's outstanding-findings listing, and a
 * keyboard user travelling from the first tab to the third would have asked the
 * server for a board they never looked at.
 *
 * **One panel is rendered, never three with two hidden.** `hidden` on a mounted
 * panel keeps its component alive, its timers running and its data loaded — and
 * on these boards that is a `Refresh` still counting down behind a tab nobody
 * has open. The caller renders the selected panel's content as `children`, so an
 * unselected board does not exist.
 *
 * **Roving tabindex.** Exactly one tab is in the tab sequence at a time, so
 * `Tab` moves out of the strip to the panel rather than through every tab in
 * it — the whole point of the pattern for a strip of any length.
 *
 * `label` is required because a page may hold more than one strip, and "tab
 * list" with no name tells a screen-reader user which of them they are in only
 * by accident of reading order.
 */
export function Tabs({
  label,
  variant = "underline",
  tabs,
  selectedId,
  onSelect,
  children,
  className,
}: TabsProps) {
  const base = useId();
  const stripRef = useRef<HTMLDivElement>(null);

  const tabId = (id: string) => `${base}-tab-${id}`;
  const panelId = (id: string) => `${base}-panel-${id}`;

  const focusTab = useCallback((index: number) => {
    const buttons = stripRef.current?.querySelectorAll<HTMLButtonElement>("[role=\"tab\"]");
    buttons?.[index]?.focus();
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    // Manual activation leaves selection behind as focus moves. Each arrow
    // continues from the focused tab, including before any tab is activated.
    const focused = Array.from(event.currentTarget.querySelectorAll("[role=\"tab\"]"))
      .findIndex((button) => button === event.target);
    const current = focused === -1 ? tabs.findIndex((tab) => tab.id === selectedId) : focused;
    const from = current === -1 ? 0 : current;
    const last = tabs.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = from === last ? 0 : from + 1;
    else if (event.key === "ArrowLeft") next = from === 0 ? last : from - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    // The strip owns these keys; left to bubble, Home and End also scroll the
    // document out from under the person using them.
    event.preventDefault();
    focusTab(next);
  };

  const selected = tabs.some((tab) => tab.id === selectedId) ? selectedId : tabs[0]?.id;

  return (
    <div data-variant={variant} className={["plumara-tabs", className].filter(Boolean).join(" ")}>
      <div className="plumara-tabs__strip" role="tablist" aria-label={label} ref={stripRef} onKeyDown={onKeyDown}>
        {tabs.map((tab) => {
          const isSelected = tab.id === selected;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={tabId(tab.id)}
              aria-selected={isSelected}
              aria-controls={panelId(tab.id)}
              /* Roving: only the selected tab is in the tab sequence. */
              tabIndex={isSelected ? 0 : -1}
              className="plumara-tabs__tab"
              onClick={() => { onSelect(tab.id); }}
            >
              <span className="plumara-tabs__label">{tab.label}</span>
              {tab.aside === undefined ? null : (
                <span className="plumara-tabs__aside">{tab.aside}</span>
              )}
            </button>
          );
        })}
      </div>
      {selected === undefined ? null : (
        <div
          role="tabpanel"
          id={panelId(selected)}
          aria-labelledby={tabId(selected)}
          className="plumara-tabs__panel"
          /*
           * Focusable so a keyboard user leaving the strip lands on the panel
           * itself rather than on whatever control happens to be first inside
           * it — APG's rule for a panel that is not itself a single control.
           * No focus ring: the person asked to go here.
           */
          tabIndex={0}
        >
          {children}
        </div>
      )}
    </div>
  );
}
