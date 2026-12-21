import type { ReactNode, Ref, SelectHTMLAttributes } from "react";

import "./a11y.css";
import "./control.css";
import "./Select.css";
import { useControlAttributes } from "./useControlAttributes";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** `<option>` and `<optgroup>` elements. */
  children: ReactNode;
  ref?: Ref<HTMLSelectElement>;
}

/**
 * A dropdown.
 *
 * A native `<select>`, and that is the whole design decision. The custom
 * listbox this could have been is one of the most reliably broken widgets on
 * the web — typeahead, Home/End, PageUp/PageDown, the mobile wheel, and the
 * screen-reader modes that expect a real combobox all have to be rebuilt, and
 * something is always missing. Where a native select genuinely cannot do the
 * job (multi-select with search, say), that belongs in its own component with
 * its own test suite, not in a prop on this one.
 *
 * Wiring comes from the surrounding `FormField`, exactly as for `Input`.
 */
export function Select({ className, children, ...rest }: SelectProps) {
  const resolved = useControlAttributes("Select", rest);

  return (
    <select
      className={["plumara-control", "plumara-select", "plumara-focusable", className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
      {...resolved}
    >
      {children}
    </select>
  );
}
