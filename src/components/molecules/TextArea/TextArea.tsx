import React, {
  useId,
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  TextareaHTMLAttributes,
  CSSProperties,
} from "react";
import Tooltip from "../../atoms/Tooltip/Tooltip";
import { InfoIcon } from "../../../icons";
import "./TextArea.css";

// Extended CSS Properties with custom CSS variables
interface ExtendedCSSProperties extends CSSProperties {
  "--hover-bg-color"?: string;
  "--hover-border-color"?: string;
  "--focus-border-color"?: string;
  "--focus-shadow-color"?: string;
}

type TooltipPosition = "top" | "bottom" | "left" | "right";
type TextAreaState = "default" | "pressed" | "filled" | "error";

interface TextAreaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> {
  label?: string;
  state?: TextAreaState;
  errorMessage?: string;
  helperText?: string;
  tooltipContent?: string;
  tooltipPosition?: TooltipPosition;
  className?: string;
  isAutoGrow?: boolean;
  fieldClassName?: string;
  ariaLabelTooltipButton?: string;
  /**
   * Custom background color for the textarea
   */
  backgroundColor?: string;
  /**
   * Custom styles for the hover state
   */
  hoverStyles?: {
    backgroundColor?: string;
    borderColor?: string;
  };
  /**
   * Custom styles for the focus/pressed state
   */
  focusStyles?: {
    borderColor?: string;
    shadowColor?: string;
  };
}

const resizeToContent = (textArea: HTMLTextAreaElement) => {
  textArea.style.height = "auto";
  if (textArea.scrollHeight > 0) {
    textArea.style.height = `${textArea.scrollHeight}px`;
  }
};

const STATE_STYLES = {
  default: {
    textArea: "bg-[var(--color-tertiary-background)] border border-transparent",
    text: "text-black",
  },
  pressed: {
    textArea:
      "bg-[var(--color-tertiary-background)] border border-primary-accent",
    text: "text-black",
  },
  filled: {
    textArea: "bg-[var(--color-tertiary-background)] border border-transparent",
    text: "text-black",
  },
  error: {
    textArea:
      "bg-[var(--color-semantic-red-background)] border border-[var(--color-semantic-red-accent)]",
    text: "text-[var(--color-semantic-red-text)]",
  },
};

/**
 * A flexible TextArea component with multiple variants, states, and tooltip support
 *
 * This component uses CSS variables and React state for styling instead of direct DOM manipulation,
 * which eliminates potential security vulnerabilities associated with inline style changes in event handlers.
 *
 * @param label - Label text displayed above the textarea
 * @param state - Visual state of the textarea (default: "default")
 * @param errorMessage - Error message displayed below the textarea
 * @param helperText - Helper text displayed below the textarea when there's no error
 * @param tooltipContent - Content to display in tooltip next to the label
 * @param tooltipPosition - Position of the tooltip (default: "right")
 * @param ariaLabelTooltipButton - Accessibility label for the tooltip button
 * @param className - Additional CSS classes
 * @param fieldClassName - Additional CSS classes for the field box itself, e.g. a minimum height
 * @param isAutoGrow - Whether the textarea grows with its content, from `rows` rows up, instead of scrolling (default: false)
 * @param backgroundColor - Custom background color for the textarea (e.g., "white" or "#FFFFFF")
 * @param hoverStyles - Custom styles for hover state (backgroundColor and borderColor)
 * @param focusStyles - Custom styles for focus/pressed state (borderColor and shadowColor)
 * @param rest - All other native HTML textarea attributes
 * @returns TSX.Element - Rendered textarea component
 */

const TextArea: React.FC<TextAreaProps> = ({
  label,
  state = "default",
  errorMessage,
  helperText,
  tooltipContent,
  tooltipPosition = "top",
  className = "",
  isAutoGrow = false,
  fieldClassName = "",
  disabled = false,
  ariaLabelTooltipButton,
  backgroundColor,
  hoverStyles,
  focusStyles,
  ...rest
}) => {
  const id = useId();
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const [internalState, setInternalState] = useState<TextAreaState>(state);
  const [isHovered, setIsHovered] = useState(false);

  useLayoutEffect(() => {
    if (isAutoGrow && textAreaRef.current) {
      resizeToContent(textAreaRef.current);
    }
  }, [isAutoGrow, rest.value]);

  // Update internal state based on props
  useEffect(() => {
    if (errorMessage) {
      setInternalState("error");
    } else if (rest.value || rest.defaultValue) {
      setInternalState("filled");
    } else {
      setInternalState(state);
    }
  }, [state, errorMessage, rest.value, rest.defaultValue]);

  const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    if (internalState !== "error") {
      setInternalState("pressed");
    }
    rest.onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    if (internalState !== "error") {
      setInternalState(e.target.value ? "filled" : "default");
    }
    rest.onBlur?.(e);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (internalState === "error" && !errorMessage) {
      setInternalState(e.target.value ? "filled" : "default");
    }
    if (isAutoGrow) resizeToContent(e.target);
    rest.onChange?.(e);
  };

  // If error, override styles to make everything red
  const isError = !!errorMessage;
  const stateStyles = isError
    ? {
        textArea:
          "bg-[var(--color-semantic-red-background)] border border-[var(--color-semantic-red-accent)]",
        text: "text-[var(--color-semantic-red-text)]",
      }
    : STATE_STYLES[internalState];

  // Define CSS variables for styling
  const cssVariables: ExtendedCSSProperties = {
    backgroundColor: backgroundColor || undefined,
    "--hover-bg-color": hoverStyles?.backgroundColor || "inherit",
    "--hover-border-color": hoverStyles?.borderColor || "transparent",
    "--focus-border-color":
      focusStyles?.borderColor || "var(--color-primary-accent, #3b82f6)",
    "--focus-shadow-color":
      focusStyles?.shadowColor || "rgba(59, 130, 246, 0.6)",
  };

  // Dynamic classes based on state
  const getTextAreaContainerClasses = () => {
    let baseClasses = `self-stretch flex-1 ${stateStyles.textArea} rounded-lg flex flex-col items-start gap-1 overflow-hidden ${fieldClassName}`;

    if (!disabled) {
      baseClasses += " transition-all duration-150";

      // Add hover class if hover styles are provided
      if (
        isHovered &&
        (hoverStyles?.backgroundColor || hoverStyles?.borderColor)
      ) {
        baseClasses += " textarea-hover-active";
      }

      // Add focus class if focus styles are provided and the textarea is focused
      if (
        internalState === "pressed" &&
        (focusStyles?.borderColor || focusStyles?.shadowColor)
      ) {
        baseClasses += " textarea-focus-active";
      }
    }

    return baseClasses;
  };

  return (
    <div
      className={`inline-flex flex-col items-start justify-start gap-2 ${className}`}
      data-state={internalState}
    >
      {/* Label with optional tooltip */}
      {label && (
        <div className="flex w-full flex-row items-center justify-between gap-2 pr-3 text-base leading-normal font-medium">
          <div className="flex-1 justify-start">
            <label
              htmlFor={id}
              className={`font-family-sans flex items-center ${isError ? "text-[var(--color-semantic-red-accent)]" : ""}`}
            >
              {label}
              {rest.required && (
                <span
                  className="text-semantic-red-accent ml-1"
                  aria-hidden="true"
                >
                  *
                </span>
              )}
            </label>
          </div>
          {tooltipContent && (
            <Tooltip
              content={tooltipContent}
              position={tooltipPosition}
              disabled={disabled}
            >
              <button
                type="button"
                className={`mt-1 ml-1 flex h-5 w-5 items-center justify-center rounded ${
                  disabled
                    ? "text-secondary-background cursor-not-allowed"
                    : "cursor-pointer hover:text-gray-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:outline-none"
                } `}
                aria-label={ariaLabelTooltipButton}
                tabIndex={disabled ? -1 : 0}
                disabled={disabled}
              >
                <InfoIcon />
              </button>
            </Tooltip>
          )}
        </div>
      )}

      {/* TextArea container */}
      <div
        className="flex flex-1 flex-col items-start justify-start self-stretch"
        data-caption={!!helperText || !!errorMessage}
        data-input="true"
        data-label={!!label}
        data-left-icon="false"
        data-placeholder={!!rest.placeholder}
        data-pressed-text={internalState === "pressed"}
        data-right-icon="false"
        data-state={internalState}
        data-type="Default"
      >
        <div className="flex flex-1 flex-col items-center justify-start gap-1 self-stretch">
          <div
            className={getTextAreaContainerClasses()}
            style={cssVariables}
            onMouseEnter={() => !disabled && setIsHovered(true)}
            onMouseLeave={() => !disabled && setIsHovered(false)}
          >
            {/* TextArea input container with proper styling */}
            <div
              className={`inline-flex items-center justify-start self-stretch overflow-hidden px-3`}
            >
              <div
                className={`flex flex-1 items-center justify-start px-1 py-2`}
              >
                <textarea
                  id={id}
                  ref={textAreaRef}
                  className={`flex-1 resize-none bg-transparent ${isAutoGrow ? "overflow-hidden" : ""} outline-none ${stateStyles.text} text-base leading-normal font-normal ${isError ? "placeholder:text-[var(--color-semantic-red-accent)]" : "placeholder:text-secondary-text"} ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
                  disabled={disabled}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  {...rest}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Helper text or error message */}
      {(helperText || errorMessage) && (
        <div
          className={`text-xs leading-none font-normal ${isError ? "text-[var(--color-semantic-red-accent)]" : "text-[var(--color-helper-text)]"}`}
        >
          {errorMessage || helperText}
        </div>
      )}
    </div>
  );
};

export default TextArea;
export type { TextAreaProps };
