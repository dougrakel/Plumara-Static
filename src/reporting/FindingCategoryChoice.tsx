import { CATEGORIES, CATEGORY_DEFINITIONS, CATEGORY_LABELS } from "./findings";
import type { FindingCategory } from "./findings";

/**
 * The signer's actionable-findings choice, with the ACR definitions beside it.
 *
 * **Nothing is preselected, and that is the control.** ADR-0067 made
 * `finding_category` a required field with no server default precisely because
 * "nobody chose" and "the radiologist decided nothing needs communicating
 * urgently" are two different clinical statements, only one of which a
 * signature can honestly carry — and a radio group that arrives with *No
 * actionable finding* already ticked rebuilds that default in the browser and
 * signs it into an immutable envelope. So `value` starts null, the button this
 * gates stays disabled until it is not, and the safest statement is merely
 * *listed first* rather than chosen in advance (ADR-0068).
 *
 * A `fieldset` with a `legend` and one `name` across the radios: the group has
 * to be announced as a group, and the definitions are `aria-describedby` on
 * each input rather than loose text, so a screen-reader user choosing between
 * minutes and hours hears the difference on the option itself.
 */
export function FindingCategoryChoice({
  idPrefix,
  legend,
  description,
  value,
  disabled = false,
  onChange,
}: {
  idPrefix: string;
  legend: string;
  description: string;
  value: FindingCategory | null;
  disabled?: boolean;
  onChange: (value: FindingCategory) => void;
}) {
  const descriptionId = `${idPrefix}-description`;
  return (
    <fieldset className="plumara-finding-choice">
      <legend>{legend}</legend>
      <p id={descriptionId} className="plumara-finding-choice__description">
        {description}
      </p>
      {CATEGORIES.map((category) => {
        const inputId = `${idPrefix}-${category}`;
        const helpId = `${inputId}-help`;
        return (
          <label key={category} htmlFor={inputId} className="plumara-finding-choice__option">
            <input
              id={inputId}
              type="radio"
              name={`${idPrefix}-category`}
              value={category}
              checked={value === category}
              disabled={disabled}
              aria-describedby={`${descriptionId} ${helpId}`}
              onChange={() => {
                onChange(category);
              }}
            />
            <span>
              <strong>{CATEGORY_LABELS[category]}</strong>
              <span id={helpId} className="plumara-finding-choice__definition">
                {CATEGORY_DEFINITIONS[category]}
              </span>
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
