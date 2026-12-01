import * as React from "react";
import {
  RoundedGreenTickIcon,
  RadioButtonCheckedIcon,
  RadioButtonUncheckedIcon,
} from "../../../icons";

type RadioButtonType = "tick" | "dot";

interface RadioButtonProps {
  isSelected: boolean;
  className?: string;
  variant?: RadioButtonType;
}

/**
 * A RadioButton component that displays a selectable radio button
 *
 * @param isSelected - Whether the radio button is selected
 * @param className - Additional CSS classes
 * @param variant - "tick" shows a green tick when selected (default), "dot" shows a filled/outlined circle
 * @returns TSX.Element - Rendered radio button component
 */
const RadioButton: React.FC<RadioButtonProps> = ({
  isSelected,
  className = "",
  variant = "tick",
}) => {
  if (variant === "dot") {
    return (
      <div
        className={`relative flex size-6 items-center justify-center overflow-hidden ${className}`}
      >
        {isSelected ? (
          <RadioButtonCheckedIcon className="size-6" />
        ) : (
          <RadioButtonUncheckedIcon className="size-6" />
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative flex size-6 items-center justify-center overflow-hidden ${className}`}
    >
      {isSelected ? (
        <RoundedGreenTickIcon className="size-5" />
      ) : (
        <div className="size-5 rounded-full border-2 border-[#E4E4E7]" />
      )}
    </div>
  );
};

export default RadioButton;
export type { RadioButtonProps };
