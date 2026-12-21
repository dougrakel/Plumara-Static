import type { AriaAttributes } from "react";

import { useFieldContext } from "./FormField";

/**
 * The accessibility attributes a control carries, resolved from its own props
 * and the `FormField` around it.
 *
 * Shared by `Input` and `Select` so the two cannot drift: a select that forgot
 * to read `describedBy` would look identical on screen and lose its hint to
 * every screen reader, and that is not a difference code review catches.
 *
 * Precedence is caller-first for everything the caller can safely own — and
 * NOT for `id`, which the field owns. `FormField` has already written the
 * label's `for` against its id; a control that renamed itself would leave that
 * label pointing at nothing, costing the control its accessible name and
 * stopping the label focusing it. A caller who needs a particular id passes
 * `controlId` to `FormField`, which is the only place both halves can be set
 * together.
 */
export interface ResolvedControlAttributes {
  id?: string | undefined;
  "aria-describedby"?: string | undefined;
  "aria-invalid"?: AriaAttributes["aria-invalid"];
  required?: boolean | undefined;
}

export interface ControlCallerAttributes {
  id?: string | undefined;
  "aria-label"?: string | undefined;
  "aria-labelledby"?: string | undefined;
  "aria-describedby"?: string | undefined;
  "aria-invalid"?: AriaAttributes["aria-invalid"];
  required?: boolean | undefined;
}

export function useControlAttributes(
  componentName: string,
  caller: ControlCallerAttributes,
): ResolvedControlAttributes {
  const field = useFieldContext();

  /*
   * A control with no accessible name is the single most common serious
   * accessibility defect on a form, and it is invisible on screen — the label
   * is usually sitting right there, just not associated with anything.
   *
   * Storybook's axe run catches it for components that have a story. This
   * catches it in the app, at the call site, while someone is looking at it.
   * It is a warning rather than a throw because a missing label should not
   * take a clinic's form down, and dev-only because a console line in
   * production is noise the user cannot act on.
   *
   * An explicit `id` means the caller is wiring a label itself — a legitimate
   * pattern this cannot see the other half of — so it suppresses the warning.
   */
  if (import.meta.env.DEV) {
    const named =
      field !== null ||
      caller.id !== undefined ||
      caller["aria-label"] !== undefined ||
      caller["aria-labelledby"] !== undefined;

    if (!named) {
      console.error(
        `<${componentName}> has no accessible name. Wrap it in <FormField label="…">, ` +
          "or pass aria-label / aria-labelledby if the label lives elsewhere.",
      );
    }

    // Silently ignoring the id would be its own trap: the caller would go on
    // believing they had named the element, and every `document.getElementById`
    // written against it would return null.
    if (field !== null && caller.id !== undefined && caller.id !== field.controlId) {
      console.error(
        `<${componentName}> was given id="${caller.id}" inside a <FormField>, which owns the ` +
          "id so its label can point at it. The id was ignored — pass controlId to <FormField> " +
          "instead, and it will be used for both.",
      );
    }
  }

  const describedBy =
    [caller["aria-describedby"], field?.describedBy].filter((id) => id !== undefined).join(" ") ||
    undefined;

  return {
    // The field wins, not the caller — see the note above. Outside a field
    // there is no label to break, so the caller's id stands.
    id: field?.controlId ?? caller.id,
    "aria-describedby": describedBy,
    /*
     * The field's verdict wins; otherwise the caller's stands.
     *
     * Not `field?.invalid === true ? true : undefined` — this object is spread
     * over the caller's props, so a bare `undefined` here does not mean "no
     * opinion", it means "delete whatever they set". A control marked invalid
     * by its own caller outside a field was losing the attribute entirely, and
     * the input looked exactly the same with it gone.
     *
     * Inside a field the field owns invalidity (it is what renders the message
     * the attribute refers to), so it still takes precedence there.
     */
    "aria-invalid": field?.invalid === true ? true : caller["aria-invalid"],
    required: caller.required ?? field?.required,
  };
}
