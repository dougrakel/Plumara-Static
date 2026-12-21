import { useEffect } from "react";

import "./sticky-layout.css";

function pixels(element: HTMLElement, name: string, value: number) {
  const next = `${String(value)}px`;
  if (element.style.getPropertyValue(name) !== next) element.style.setProperty(name, next);
}

/** Keep the original table headings interactive inside horizontal scroll wrappers. */
export function installStickyLayout(root: HTMLElement): () => void {
  const heads = new Map<HTMLTableSectionElement, number>();
  const observed = new Set<Element>();
  let frame: number | undefined;

  const schedule = () => {
    if (frame === undefined) frame = window.requestAnimationFrame(update);
  };
  const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);

  function update() {
    frame = undefined;
    const nextObserved = new Set<Element>([root]);
    const offsets = new Map<Element, number>();
    for (const shell of root.querySelectorAll<HTMLElement>(".plumara-shell")) {
      const banner = shell.querySelector<HTMLElement>(".plumara-shell__header");
      const nav = shell.querySelector<HTMLElement>(".plumara-shell__nav");
      if (banner === null || nav === null) continue;
      nextObserved.add(banner);
      nextObserved.add(nav);
      const height = banner.getBoundingClientRect().height;
      pixels(shell, "--shell-header-height", height);
      const stacked = getComputedStyle(shell).getPropertyValue("--shell-stacked").trim() === "1";
      const offset = height + (stacked ? nav.getBoundingClientRect().height : 0);
      pixels(shell, "--sticky-offset", offset);
      offsets.set(shell, offset);
    }

    const current = new Set(root.querySelectorAll<HTMLTableSectionElement>("table > thead"));
    for (const head of heads.keys()) {
      if (!current.has(head)) {
        head.removeAttribute("data-sticky-table-head");
        head.style.removeProperty("--table-head-shift");
        heads.delete(head);
      }
    }

    // Read all table geometry before moving any header. The translation stays
    // within its own table, including when the table has more than one head row.
    const positions: { head: HTMLTableSectionElement; table: HTMLTableElement; shift: number; height: number }[] = [];
    for (const head of current) {
      const table = head.parentElement as HTMLTableElement;
      nextObserved.add(table);
      nextObserved.add(head);
      const bounds = head.getBoundingClientRect();
      const originalTop = bounds.top - (heads.get(head) ?? 0);
      const dialog = head.closest("dialog");
      let top = dialog === null ? offsets.get(head.closest(".plumara-shell") as Element) ?? 0
        : dialog.getBoundingClientRect().top + dialog.clientTop;
      // Tables in a vertically scrolling panel stop at that panel's top.
      // A horizontal-only wrapper has no vertical overflow and is skipped.
      for (let parent = table.parentElement; parent !== null && parent !== root; parent = parent.parentElement) {
        if (parent === dialog) break;
        if (/(auto|scroll|hidden)/.test(getComputedStyle(parent).overflowY)
          && parent.scrollHeight > parent.clientHeight + 1) {
          top = Math.max(top, parent.getBoundingClientRect().top + parent.clientTop);
          break;
        }
      }
      const available = table.getBoundingClientRect().bottom - originalTop - bounds.height;
      const shift = bounds.height === 0 ? 0 : Math.max(0, Math.min(top - originalTop, available));
      positions.push({ head, table, shift, height: bounds.height });
    }
    for (const { head, table, shift, height } of positions) {
      head.setAttribute("data-sticky-table-head", "");
      pixels(head, "--table-head-shift", shift);
      pixels(table, "--table-head-height", height);
      heads.set(head, shift);
    }
    for (const element of observed) {
      if (!nextObserved.has(element)) { resize?.unobserve(element); observed.delete(element); }
    }
    for (const element of nextObserved) {
      if (!observed.has(element)) { resize?.observe(element); observed.add(element); }
    }
  }

  const mutations = new MutationObserver(schedule);
  mutations.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "open", "class"] });
  window.addEventListener("scroll", schedule, { capture: true, passive: true });
  window.addEventListener("resize", schedule);
  update();
  return () => {
    if (frame !== undefined) window.cancelAnimationFrame(frame);
    mutations.disconnect();
    resize?.disconnect();
    window.removeEventListener("scroll", schedule, true);
    window.removeEventListener("resize", schedule);
    for (const head of heads.keys()) {
      head.removeAttribute("data-sticky-table-head");
      head.style.removeProperty("--table-head-shift");
      head.parentElement?.style.removeProperty("--table-head-height");
    }
    for (const shell of root.querySelectorAll<HTMLElement>(".plumara-shell")) {
      shell.style.removeProperty("--shell-header-height");
      shell.style.removeProperty("--sticky-offset");
    }
  };
}

export function StickyLayout() {
  useEffect(() => installStickyLayout(document.body), []);
  return null;
}
