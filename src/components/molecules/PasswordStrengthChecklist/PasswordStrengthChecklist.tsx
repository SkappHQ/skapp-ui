import React, { FC } from "react";
import { TickIcon } from "../../../icons";
import ProgressBar from "../../atoms/ProgressBar/ProgressBar";

export enum PasswordStrengthLevel {
  NONE = "none",
  WEAK = "weak",
  FAIR = "fair",
  STRONG = "strong",
}

export interface PasswordRuleItem {
  id: string;
  label: string;
  isMet: boolean;
  /** Spans both columns, for a long rule on its own row */
  isFullWidth?: boolean;
}

export interface PasswordStrengthChecklistAriaLabels {
  /** Read after a met rule, e.g. "met" */
  met: string;
  /** Read after an unmet rule, e.g. "not met" */
  unmet: string;
}

export interface PasswordStrengthChecklistProps {
  strength: PasswordStrengthLevel;
  /** Shown to the right of the meter, e.g. "Fair". Leave out for none. */
  strengthLabel?: string;
  rules: PasswordRuleItem[];
  /** Screen reader text for each rule's status */
  ariaLabels?: PasswordStrengthChecklistAriaLabels;
  className?: string;
}

const STRENGTH_METER: Record<
  PasswordStrengthLevel,
  { progress: number; color: string }
> = {
  [PasswordStrengthLevel.NONE]: { progress: 0, color: "" },
  [PasswordStrengthLevel.WEAK]: {
    progress: 33,
    color: "bg-semantic-red-accent",
  },
  [PasswordStrengthLevel.FAIR]: {
    progress: 60,
    color: "bg-semantic-amber-accent",
  },
  [PasswordStrengthLevel.STRONG]: {
    progress: 100,
    color: "bg-semantic-success",
  },
};

const RULE_STYLES = {
  met: {
    icon: "bg-semantic-success flex items-center justify-center text-white",
    label: "text-semantic-green-text",
  },
  unmet: {
    icon: "border-tertiary-text border-2",
    label: "text-tertiary-text",
  },
} as const;

/**
 * Live password strength meter with a two-column rule checklist. Unmet rules
 * show an empty circle, met rules a green tick.
 *
 * @param strength - Meter level
 * @param strengthLabel - Text next to the meter
 * @param rules - Rules in display order, each with whether it is met
 * @param ariaLabels - Screen reader text for met and unmet rules
 * @param className - Additional CSS classes for the root
 */
const PasswordStrengthChecklist: FC<PasswordStrengthChecklistProps> = ({
  strength,
  strengthLabel,
  rules,
  ariaLabels,
  className = "",
}) => (
  <div className={`flex w-full flex-col gap-2.5 ${className}`}>
    <div className="flex w-full items-center gap-3">
      <div className="flex-1">
        <ProgressBar
          mode="single"
          progress={STRENGTH_METER[strength].progress}
          max={100}
          height="h-1"
          color={STRENGTH_METER[strength].color}
          backgroundColor="bg-secondary-accent"
          screenReaderText={strengthLabel}
        />
      </div>
      <p
        className="subtitle3 text-secondary-text h-4 shrink-0 text-right leading-4 whitespace-nowrap"
        aria-live="polite"
      >
        {strengthLabel}
      </p>
    </div>
    <ul className="grid w-full grid-cols-2 gap-x-2 gap-y-1.5">
      {rules.map((rule) => {
        const ruleStyles = RULE_STYLES[rule.isMet ? "met" : "unmet"];

        return (
          <li
            key={rule.id}
            className={`flex items-center gap-1.5 ${rule.isFullWidth ? "col-span-2" : ""}`}
          >
            <span
              className={`size-3.5 shrink-0 rounded-full ${ruleStyles.icon}`}
            >
              {rule.isMet && <TickIcon width={10} height={10} />}
            </span>
            <span className={`body3 ${ruleStyles.label}`}>
              {rule.label}
              {ariaLabels && (
                <span className="sr-only">
                  {" "}
                  {rule.isMet ? ariaLabels.met : ariaLabels.unmet}
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  </div>
);

export default PasswordStrengthChecklist;
