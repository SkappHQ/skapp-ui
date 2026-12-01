import React, { InputHTMLAttributes } from "react";
import CheckTaskIcon from "../../../icons/CheckTaskIcon";

/**
 * Props for the CheckTask component.
 * Supports all native HTML input element attributes (e.g. id, name, tabIndex, aria-label) except onChange.
 *
 * @prop checked   - Whether the checkbox is checked. Defaults to false.
 * @prop disabled  - Locks the component; greyed out and unclickable. Defaults to false.
 * @prop onChange  - Fired on toggle; receives the new boolean value.
 * @prop className - Extra Tailwind classes on the root element; use only for margins and positioning.
 */
export interface CheckTaskProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  onChange: (checked: boolean) => void;
}

const CheckTask: React.FC<CheckTaskProps> = ({
  checked = false,
  disabled = false,
  onChange,
  className = "",
  ...props
}) => {
  const circleStyles = (() => {
    if (disabled && checked)
      return "bg-secondary-accent border-secondary-accent";

    if (disabled) return "bg-tertiary-background border-secondary-accent";

    if (checked)
      return "bg-semantic-green-accent border-semantic-green-accent group-hover:bg-semantic-green-text group-hover:border-semantic-green-text";

    return "bg-white border-secondary-accent group-hover:border-secondary-icon";
  })();

  const checkmarkStyles = (() => {
    if (disabled && checked) return "text-white";

    if (disabled) return "text-secondary-accent";

    if (checked) return "text-white";

    return "text-secondary-accent group-hover:text-secondary-icon";
  })();

  return (
    <label
      className={`group relative inline-flex h-6 w-6 ${disabled ? "cursor-not-allowed" : "cursor-pointer"} ${className}`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className={`focus-visible:ring-primary-accent h-6 w-6 cursor-pointer appearance-none rounded-full border-2 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed ${circleStyles}`}
        {...props}
      />

      <CheckTaskIcon
        className={`pointer-events-none absolute inset-0 h-6 w-6 transition-colors duration-150 ${checkmarkStyles}`}
      />
    </label>
  );
};

export default CheckTask;
