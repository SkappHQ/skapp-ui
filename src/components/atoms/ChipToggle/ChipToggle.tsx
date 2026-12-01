import React, { useRef, useLayoutEffect, useState, useId } from "react";
import { Label } from "../Label";

export interface ChipToggleOption {
  id: string;
  label: string;
  badge?: {
    text: string;
    backgroundColor?: string;
    textColor?: string;
  };
}

export interface ChipToggleProps {
  leftOption: ChipToggleOption;
  rightOption: ChipToggleOption;
  selectedId: string;
  onChange: (id: string) => void;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const ChipToggle: React.FC<ChipToggleProps> = ({
  leftOption,
  rightOption,
  selectedId,
  onChange,
  disabled = false,
  className = "",
  ariaLabel,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLLabelElement>(null);
  const rightRef = useRef<HTMLLabelElement>(null);

  const resolvedId =
    selectedId === leftOption.id || selectedId === rightOption.id
      ? selectedId
      : leftOption.id;

  // Generates a unique name attribute to group these specific radio inputs together
  const radioGroupName = useId();

  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
  } | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const leftLabel = leftRef.current;
    const rightLabel = rightRef.current;
    if (!container || !leftLabel || !rightLabel) return;

    const containerRect = container.getBoundingClientRect();
    const selectedLabel = resolvedId === leftOption.id ? leftLabel : rightLabel;
    const selectedRect = selectedLabel.getBoundingClientRect();

    setPillStyle({
      left: selectedRect.left - containerRect.left,
      width: selectedRect.width,
    });
  }, [resolvedId, leftOption.id, rightOption.id]);

  const renderOption = (
    option: ChipToggleOption,
    isSelected: boolean,
    ref: React.RefObject<HTMLLabelElement | null>,
  ) => {
    return (
      <label
        ref={ref}
        key={option.id}
        style={{ position: "relative", zIndex: 1 }}
        className={`flex items-center justify-center gap-2 rounded-[30px] ${
          option.badge ? "pr-1.5 pl-4" : "px-4"
        } py-1.5 outline-none ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        } has-[:focus-visible]:ring-primary-accent has-[:focus-visible]:ring-2`}
      >
        <input
          type="radio"
          name={radioGroupName}
          value={option.id}
          checked={isSelected}
          onChange={() => !disabled && onChange(option.id)}
          disabled={disabled}
          className="sr-only"
        />
        <span className="subtitle4 text-secondary-text tracking-[0.48px]">
          {option.label}
        </span>
        {option.badge && (
          <span
            style={{
              display: "inline-flex",
              animation: "badgePop 200ms ease-out",
            }}
          >
            <Label
              backgroundColor={
                option.badge.backgroundColor || "bg-label-bg-purple"
              }
              textColor={option.badge.textColor || "text-label-text-purple"}
            >
              {option.badge.text}
            </Label>
          </span>
        )}
      </label>
    );
  };

  return (
    <div
      ref={containerRef}
      role="radiogroup"
      aria-label={ariaLabel}
      className={`bg-tertiary-background inline-flex items-center gap-1 rounded-[30px] p-1 ${
        disabled ? "pointer-events-none opacity-50" : ""
      } ${className}`}
      style={{ position: "relative" }}
    >
      {/* Sliding pill */}
      {pillStyle && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 4,
            bottom: 4,
            left: pillStyle.left,
            width: pillStyle.width,
            borderRadius: 30,
            background: "white",
            boxShadow:
              "0 1px 4px rgba(0,0,0,0.12), 0 0.5px 1px rgba(0,0,0,0.08)",
            transition:
              "left 280ms cubic-bezier(0.4, 0, 0.2, 1), width 280ms cubic-bezier(0.4, 0, 0.2, 1)",
            pointerEvents: "none",
          }}
        />
      )}
      {renderOption(leftOption, resolvedId === leftOption.id, leftRef)}
      {renderOption(rightOption, resolvedId === rightOption.id, rightRef)}
    </div>
  );
};

export default ChipToggle;
