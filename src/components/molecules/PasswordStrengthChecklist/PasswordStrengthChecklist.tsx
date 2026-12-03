import React, { FC } from "react";
import { TickIcon } from "../../../icons";
import ProgressBar from "../../atoms/ProgressBar/ProgressBar";

export enum PasswordStrengthLevel {
  NONE = "NONE",
  WEAK = "WEAK",
  FAIR = "FAIR",
  STRONG = "STRONG",
}

export interface PasswordRuleItem {
  id: string;
  label: string;
  isMet: boolean;
  isFullWidth?: boolean;
}

export interface PasswordStrengthChecklistAriaLabels {
  met: string;
  unmet: string;
}

export interface PasswordStrengthChecklistProps {
  strength: PasswordStrengthLevel;
  strengthLabel?: string;
  rules: PasswordRuleItem[];
  ariaLabels: PasswordStrengthChecklistAriaLabels;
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

const RULE_WIDTH_STYLES = {
  full: "col-span-2",
  half: "",
} as const;

/**
 * Live password strength meter with a two-column rule checklist. Unmet rules
 * show an empty circle, met rules a green tick.
 *
 * @param strength - Meter level
 * @param strengthLabel - Text next to the meter, e.g. "Fair"; leave out for NONE
 * @param rules - Rules in display order, each with whether it is met; `isFullWidth` spans both columns, for a long rule on its own row
 * @param ariaLabels - Screen reader text read after each rule: `met` (e.g. "met") or `unmet` (e.g. "not met")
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
            className={`flex items-center gap-1.5 ${RULE_WIDTH_STYLES[rule.isFullWidth ? "full" : "half"]}`}
          >
            <span
              className={`size-3.5 shrink-0 rounded-full ${ruleStyles.icon}`}
            >
              {rule.isMet && <TickIcon width={10} height={10} />}
            </span>
            <span className={`body3 ${ruleStyles.label}`}>
              {rule.label}
              <span className="sr-only">
                {" "}
                {rule.isMet ? ariaLabels.met : ariaLabels.unmet}
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  </div>
);

export default PasswordStrengthChecklist;
