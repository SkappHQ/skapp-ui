import React from "react";

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

const Toggle: React.FC<ToggleProps> = ({
  checked,
  onChange,
  disabled = false,
  className = "",
  ariaLabel,
}) => {
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <label
      className={`relative inline-flex cursor-pointer items-center ${disabled ? "pointer-events-none opacity-50" : ""} ${className}`.trim()}
      aria-label={ariaLabel}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        aria-label={ariaLabel}
        role="switch"
        aria-checked={checked}
        className="absolute top-0 left-0 z-10 h-7 w-14 cursor-pointer opacity-0 focus-visible:outline-none"
        style={{ margin: 0 }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      <div
        className="relative h-7 w-14 rounded-full transition-all duration-200"
        aria-hidden="true"
      >
        {/* Custom focus ring */}
        {isFocused && (
          <div className="ring-primary-accent pointer-events-none absolute inset-0 rounded-full ring-2" />
        )}
        <div
          className={`absolute h-7 w-14 rounded-[20px] transition-colors duration-200 ${checked ? "bg-semantic-green-200" : "bg-border-surface-secondary"}`}
        />
        {/* Thumb */}
        <div
          className={`absolute size-5 rounded-full bg-white transition-all duration-200 ${checked ? "top-[4px] left-[33px]" : "top-[4px] left-[3px]"}`}
        />
      </div>
    </label>
  );
};

export default Toggle;
