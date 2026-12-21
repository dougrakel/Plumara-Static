import type { HTMLAttributes, ReactNode, TdHTMLAttributes, ThHTMLAttributes } from "react";

import "./a11y.css";
import "./Table.css";

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  /**
   * What the table is a table of. Required.
   *
   * A screen reader lists a page's tables by caption; without one they are
   * "table", "table", "table", and the only way to tell them apart is to enter
   * each and read it. Hide it with `captionHidden` when the surrounding
   * heading already says it on screen — hidden from sight, never from the
   * accessibility tree.
   */
  caption: ReactNode;
  captionHidden?: boolean;
  children: ReactNode;
}

/**
 * A data table.
 *
 * Split into sub-components rather than taking rows as data, because the
 * things that make a table readable to a screen reader are structural — a real
 * `<thead>`, and a `<th>` with the right `scope` — and structure is what a
 * composition API can require. `TableHeaderCell` cannot be rendered without a
 * scope; that is the point of it existing.
 */
export function Table({ caption, captionHidden = false, className, children, ...rest }: TableProps) {
  return (
    <div className="plumara-table__scroll">
      <table className={["plumara-table", className].filter(Boolean).join(" ")} {...rest}>
        <caption className={captionHidden ? "plumara-visually-hidden" : "plumara-table__caption"}>
          {caption}
        </caption>
        {children}
      </table>
    </div>
  );
}

export type TableSectionProps = HTMLAttributes<HTMLTableSectionElement>;

export function TableHead({ className, ...rest }: TableSectionProps) {
  return <thead className={["plumara-table__head", className].filter(Boolean).join(" ")} {...rest} />;
}

export function TableBody(props: TableSectionProps) {
  return <tbody {...props} />;
}

export type TableRowProps = HTMLAttributes<HTMLTableRowElement>;

export function TableRow({ className, ...rest }: TableRowProps) {
  return <tr className={["plumara-table__row", className].filter(Boolean).join(" ")} {...rest} />;
}

export interface TableHeaderCellProps extends ThHTMLAttributes<HTMLTableCellElement> {
  /**
   * Which cells this one heads. `"col"` for a column heading in `<thead>`,
   * `"row"` for the leading cell of a body row.
   *
   * Not optional-with-no-default: a `<th>` without a scope leaves the mapping
   * to the browser's guess, and the guess is wrong exactly when the table is
   * complicated enough for the mapping to matter.
   */
  scope?: "col" | "row";
}

export function TableHeaderCell({ scope = "col", className, ...rest }: TableHeaderCellProps) {
  return (
    <th
      scope={scope}
      className={["plumara-table__header-cell", className].filter(Boolean).join(" ")}
      {...rest}
    />
  );
}

export type TableCellProps = TdHTMLAttributes<HTMLTableCellElement>;

export function TableCell({ className, ...rest }: TableCellProps) {
  return <td className={["plumara-table__cell", className].filter(Boolean).join(" ")} {...rest} />;
}
