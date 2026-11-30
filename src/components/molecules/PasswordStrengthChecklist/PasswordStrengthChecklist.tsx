import React, { FC } from "react";
import { TickIcon } from "../../../icons";

export type PasswordStrengthLevel = "none" | "weak" | "fair" | "strong";

export interface PasswordRuleItem {
  id: string;
  label: string;
  isMet: boolean;
  /** Spans both columns, for a long rule on its own row */
  isFullWidth?: boolean;
}

export interface PasswordStrengthChecklistProps {
  strength: PasswordStrengthLevel;
  /** Shown to the right of the meter, e.g. "Fair". Empty for "none". */
  strengthLabel: string;
  rules: PasswordRuleItem[];
  className?: string;
}

const STRENGTH_BAR_STYLES: Record<PasswordStrengthLevel, string> = {
  none: "w-0",
  weak: "w-1/3 bg-semantic-red-accent",
  fair: "w-3/5 bg-semantic-amber-accent",
  strong: "w-full bg-semantic-success",
};

/**
 * Live password strength meter with a two-column rule checklist. Unmet rules
 * show an empty circle, met rules a green tick.
 *
 * @param strength - Meter level
 * @param strengthLabel - Text next to the meter
 * @param rules - Rules in display order, each with whether it is met
 */
const PasswordStrengthChecklist: FC<PasswordStrengthChecklistProps> = ({
  strength,
  strengthLabel,
  rules,
  className = "",
}) => (
  <div className={`flex w-full flex-col gap-2.5 ${className}`}>
    <div className="flex w-full items-center gap-3">
      <div className="bg-secondary-accent h-1 flex-1 overflow-hidden rounded">
        <div
          className={`h-1 rounded transition-all duration-200 ${STRENGTH_BAR_STYLES[strength]}`}
        />
      </div>
      <p
        className="subtitle3 text-secondary-text h-4 w-11 text-right leading-4"
        aria-live="polite"
      >
        {strengthLabel}
      </p>
    </div>
    <ul className="grid w-full grid-cols-2 gap-x-2 gap-y-1.5">
      {rules.map((rule) => (
        <li
          key={rule.id}
          className={`flex items-center gap-1.5 ${rule.isFullWidth ? "col-span-2" : ""}`}
        >
          {rule.isMet ? (
            <span className="bg-semantic-success flex size-3.5 shrink-0 items-center justify-center rounded-full text-white">
              <TickIcon width={10} height={10} />
            </span>
          ) : (
            <span className="border-tertiary-text size-3.5 shrink-0 rounded-full border-[0.094rem]" />
          )}
          <span
            className={`body3 ${rule.isMet ? "text-semantic-green-text" : "text-tertiary-text"}`}
          >
            {rule.label}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

export default PasswordStrengthChecklist;
