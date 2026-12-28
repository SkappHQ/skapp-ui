import React, {
  useId,
  useRef,
  useState,
  useEffect,
  InputHTMLAttributes,
  ReactNode,
  FC,
  ChangeEvent,
  MouseEvent,
  FocusEvent,
  CSSProperties,
} from "react";
import Tooltip from "../../atoms/Tooltip/Tooltip";
import { InfoIcon, CloseIcon } from "../../../icons";
import "./InputField.css";

// Extended CSS Properties with custom CSS variables
interface ExtendedCSSProperties extends CSSProperties {
  "--hover-bg-color"?: string;
  "--hover-border-color"?: string;
  "--focus-border-color"?: string;
  "--focus-shadow-color"?: string;
}

// Type definitions
type TooltipPosition = "top" | "bottom" | "left" | "right";
type InputState = "default" | "pressed" | "filled" | "error";
type InputVariant = "sm" | "md" | "lg";

// Style override interface for advanced customization
export interface InputFieldStyleOverrides {
  container?: string;
  inputContainer?: string;
  labelContainer?: string;
  captionContainer?: string;
  inputWrapper?: string;
  input?: string;
  suffix?: string;
}

// Individual style customization props for common use cases
export interface InputFieldCustomStyles {
  borderRadius?: string;
  background?: string;
  border?: string;
  width?: string;
  gap?: string;
  padding?: string;
  // Hover state styles
  hoverStyles?: {
    backgroundColor?: string;
    borderColor?: string;
  };
  // Focus state styles
  focusStyles?: {
    borderColor?: string;
    shadowColor?: string;
  };
}

export interface InputFieldProps
  // Core functionality props
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  variant?: InputVariant;
  state?: InputState;
  errorMessage?: string;
  helperText?: string;

  // Icon props
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;

  suffix?: string;

  // Tooltip props
  tooltipContent?: string;
  tooltipPosition?: TooltipPosition;

  // Accessibility props
  ariaLabelTooltipButton?: string;
  ariaLabelClearButton?: string;

  // Styling props
  className?: string; // Applied to the root container
  styleOverrides?: InputFieldStyleOverrides; // For advanced style customization
  customStyles?: InputFieldCustomStyles; // For common style customizations
  fullWidth?: boolean; // Common use case for width
}

// Common style constants
const COMMON_STYLES = {
  containerBase: "w-64",
  shadowBase: "shadow-[0px_0px_4px_0px_rgba(0,0,0,0)]",
  shadowPressed: "shadow-[0px_0px_4px_0px_rgba(0,0,0,0.60)]",

  labelText: "subtitle1 leading-normal",
  captionText: "body3 leading-none",

  labelGap: "gap-2",

  bgDefault: "bg-tertiary-background",
  bgError: "bg-semantic-red-background",

  autofillDefault:
    "autofill:shadow-[inset_0_0_0_1000px_var(--color-tertiary-background)] autofill:[-webkit-text-fill-color:var(--color-black)]",
  autofillError:
    "autofill:shadow-[inset_0_0_0_1000px_var(--color-semantic-red-background)] autofill:[-webkit-text-fill-color:var(--color-semantic-red-accent)]",
  autofillDisabled:
    "autofill:shadow-[inset_0_0_0_1000px_var(--color-tertiary-background)] autofill:[-webkit-text-fill-color:var(--color-secondary-icon)]",

  textDefault: "text-black",
  textPlaceholder: "placeholder:text-secondary-text",
  textCaption: "text-gray-700",

  borderError: "border border-semantic-red-accent",
  borderPressed: "border border-primary-accent",
  borderDisabled: "border border-gray-300",
  borderDefault: "border border-transparent",
} as const;

// Style configurations
const SIZE_STYLES = {
  sm: {
    container: `${COMMON_STYLES.containerBase} gap-0.5`,
    input: "py-2.5 body2",
    suffix: "body2",
    label: COMMON_STYLES.labelText,
    icon: "w-4 h-4",
    iconContainer: "w-5 h-5",
    padding: "px-3",
    labelGap: COMMON_STYLES.labelGap,
    captionText: COMMON_STYLES.captionText,
  },
  md: {
    container: `${COMMON_STYLES.containerBase} gap-1`,
    input: "py-3 body1",
    suffix: "body1",
    label: COMMON_STYLES.labelText,
    icon: "w-5 h-5",
    iconContainer: "w-6 h-6",
    padding: "px-3",
    labelGap: COMMON_STYLES.labelGap,
    captionText: COMMON_STYLES.captionText,
  },
  lg: {
    container: `${COMMON_STYLES.containerBase} gap-1`,
    input: "py-4 body1",
    suffix: "body1",
    label: COMMON_STYLES.labelText,
    icon: "w-5 h-5",
    iconContainer: "w-6 h-6",
    padding: "px-4",
    labelGap: COMMON_STYLES.labelGap,
    captionText: COMMON_STYLES.captionText,
  },
} as const;

// Gap mapping for variants
const VARIANT_GAP_MAP = {
  sm: "gap-0.5",
  md: "gap-1",
  lg: "gap-1",
} as const;

const STATE_STYLES = {
  error: {
    background: COMMON_STYLES.bgError,
    border: COMMON_STYLES.borderError,
    shadow: COMMON_STYLES.shadowBase,
    input: `${COMMON_STYLES.bgError} text-semantic-red-accent placeholder:text-semantic-red-accent`,
    autofill: COMMON_STYLES.autofillError,
    label: "text-semantic-red-accent",
    caption: "text-semantic-red-accent",
    suffix: "text-semantic-red-accent",
    iconColor: "text-semantic-red-accent",
  },
  pressed: {
    background: COMMON_STYLES.bgDefault,
    border: COMMON_STYLES.borderPressed,
    shadow: COMMON_STYLES.shadowPressed,
    input: `${COMMON_STYLES.bgDefault} ${COMMON_STYLES.textDefault} ${COMMON_STYLES.textPlaceholder}`,
    autofill: COMMON_STYLES.autofillDefault,
    label: COMMON_STYLES.textDefault,
    caption: COMMON_STYLES.textCaption,
    suffix: "text-secondary-text",
    iconColor: COMMON_STYLES.textDefault,
  },
  filled: {
    background: COMMON_STYLES.bgDefault,
    border: COMMON_STYLES.borderDefault,
    shadow: COMMON_STYLES.shadowBase,
    input: `${COMMON_STYLES.bgDefault} ${COMMON_STYLES.textDefault} ${COMMON_STYLES.textPlaceholder}`,
    autofill: COMMON_STYLES.autofillDefault,
    label: COMMON_STYLES.textDefault,
    caption: COMMON_STYLES.textCaption,
    suffix: "text-secondary-text",
    iconColor: COMMON_STYLES.textDefault,
  },
  disabled: {
    background: COMMON_STYLES.bgDefault,
    border: COMMON_STYLES.borderDisabled,
    shadow: COMMON_STYLES.shadowBase,
    input: `${COMMON_STYLES.bgDefault} text-secondary-icon ${COMMON_STYLES.textPlaceholder} cursor-not-allowed select-none`,
    autofill: COMMON_STYLES.autofillDisabled,
    label: "text-secondary-icon",
    caption: COMMON_STYLES.textCaption,
    suffix: "text-secondary-icon",
    iconColor: "text-neutral-400",
  },
  default: {
    background: COMMON_STYLES.bgDefault,
    border: COMMON_STYLES.borderDefault,
    shadow: COMMON_STYLES.shadowBase,
    input: `${COMMON_STYLES.bgDefault} ${COMMON_STYLES.textDefault} ${COMMON_STYLES.textPlaceholder}`,
    autofill: COMMON_STYLES.autofillDefault,
    label: COMMON_STYLES.textDefault,
    caption: COMMON_STYLES.textCaption,
    suffix: "text-secondary-text",
    iconColor: COMMON_STYLES.textDefault,
  },
} as const;

/**
 * A versatile input field component with support for labels, icons, tooltips, validation states, and helper text
 *
 * This component uses CSS variables and React state for styling instead of dangerouslySetInnerHTML,
 * which eliminates potential security vulnerabilities associated with direct DOM manipulation.
 *
 * @param label - Optional label text for the input field
 * @param variant - Size variant of the input field (default: "md")
 * @param state - Visual state of the input field (default: "default")
 * @param errorMessage - Error message to display when state is "error"
 * @param helperText - Helper text to display below the input
 * @param tooltipContent - Content to display in the tooltip
 * @param tooltipPosition - Position of the tooltip relative to the info icon (default: "top")
 * @param leftIcon - React element to display on the left side of the input
 * @param rightIcon - React element to display on the right side of the input
 * @param suffix - Fixed text shown after the value, such as ".skapp.com"
 * @param className - Additional CSS classes to apply to the root container
 * @param styleOverrides - Advanced style customization for different parts of the component
 * @param customStyles - Common style customizations (borderRadius, background, border, etc.)
 * @param fullWidth - Whether the input should take full width of its container
 * @param ariaLabelTooltipButton - ARIA label for the tooltip button
 * @param ariaLabelClearButton - ARIA label for the clear button
 * @param rest - All other native HTML input attributes
 * @returns TSX.Element - Rendered input field component
 */
const InputField: FC<InputFieldProps> = ({
  label,
  state = "default",
  errorMessage,
  helperText,
  tooltipContent,
  tooltipPosition = "top",
  className = "",
  styleOverrides,
  customStyles,
  fullWidth = false,
  leftIcon,
  rightIcon,
  suffix,
  variant = "md",
  ariaLabelTooltipButton,
  ariaLabelClearButton,
  "aria-describedby": ariaDescribedBy,
  ...rest // Capture all other native HTML input attributes
}) => {
  // IDs and refs
  const inputId = useId();
  const finalId = rest.id || inputId;
  const helperId = `${finalId}-helper`;
  const errorId = `${finalId}-error`;
  const suffixId = `${finalId}-suffix`;
  const inputRef = useRef<HTMLInputElement>(null);

  // State management
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  // Determine actual state based on props and internal state
  const getActualState = (): InputState => {
    if (state === "error") {
      return "error";
    }
    if (isFocused) return "pressed";
    if (hasValue) return "filled";
    return state;
  };

  const actualState = getActualState();
  const isDisabled = rest.disabled || false;

  // Effects
  useEffect(() => {
    const currentValue = rest.value || rest.defaultValue || "";
    setHasValue(String(currentValue).length > 0);
  }, [rest.value, rest.defaultValue]);

  // Event handlers
  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    rest?.onFocus?.(e);
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    rest?.onBlur?.(e);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setHasValue(e.target.value.length > 0);
    rest?.onChange?.(e);
  };

  // Custom clear button logic
  const showClearButton =
    rest.type === "search" && hasValue && !isDisabled && !rest.readOnly;

  const handleClear = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const input = document.getElementById(finalId) as HTMLInputElement | null;
    if (input && rest.onChange) {
      input.value = "";

      // Create a proper synthetic ChangeEvent
      const syntheticEvent = {
        target: input,
        currentTarget: input,
        bubbles: true,
        cancelable: true,
        defaultPrevented: false,
        eventPhase: 2,
        isTrusted: false,
        nativeEvent: e.nativeEvent,
        preventDefault: () => {},
        isDefaultPrevented: () => false,
        stopPropagation: () => {},
        isPropagationStopped: () => false,
        persist: () => {},
        timeStamp: Date.now(),
        type: "change",
      } as ChangeEvent<HTMLInputElement>;

      rest.onChange(syntheticEvent);
      input.focus();
    }
    setHasValue(false);
  };

  const handleSuffixClick = () => {
    inputRef.current?.focus();
  };

  // Accessibility setup
  const buildAriaDescribedBy = () => {
    let describedBy = ariaDescribedBy || "";
    if (suffix) {
      describedBy = describedBy ? `${describedBy} ${suffixId}` : suffixId;
    }
    if (helperText) {
      describedBy = describedBy ? `${describedBy} ${helperId}` : helperId;
    }
    if (errorMessage && actualState === "error") {
      describedBy = describedBy ? `${describedBy} ${errorId}` : errorId;
    }
    return describedBy;
  };

  // Style calculations with overrides
  const currentSize = SIZE_STYLES[variant];
  const stateStyles = STATE_STYLES[isDisabled ? "disabled" : actualState];
  const shouldApplyAutofillStyles =
    !customStyles?.background &&
    !styleOverrides?.inputContainer &&
    !styleOverrides?.input;
  const describedBy = buildAriaDescribedBy();

  // Build container styles with overrides
  const getContainerStyles = () => {
    if (styleOverrides?.container) return styleOverrides.container;

    const baseWidth = fullWidth
      ? "w-full"
      : customStyles?.width || COMMON_STYLES.containerBase;
    const baseGap = customStyles?.gap || VARIANT_GAP_MAP[variant];

    return `${baseWidth} ${baseGap} inline-flex flex-col items-center justify-start`;
  };

  const getInputContainerStyles = () => {
    if (styleOverrides?.inputContainer) return styleOverrides.inputContainer;

    const baseBackground = customStyles?.background || stateStyles.background;
    const baseBorder = customStyles?.border || stateStyles.border;
    const borderRadius = customStyles?.borderRadius || "rounded-lg";

    // Create classes based on hover and focus state
    let dynamicClasses = "";

    // For hover state
    if (
      !isDisabled &&
      isHovered &&
      (customStyles?.hoverStyles?.backgroundColor ||
        customStyles?.hoverStyles?.borderColor)
    ) {
      dynamicClasses += " hover-active";
    }

    // For focus state
    if (
      isFocused &&
      (customStyles?.focusStyles?.borderColor ||
        customStyles?.focusStyles?.shadowColor)
    ) {
      dynamicClasses += " focus-active";
    }

    return `self-stretch ${baseBackground} ${baseBorder} ${stateStyles.shadow} flex flex-col items-start justify-start gap-1 overflow-hidden ${borderRadius} transition-all duration-150 ${dynamicClasses}`;
  };

  const getInputWrapperStyles = () => {
    if (styleOverrides?.inputWrapper) return styleOverrides.inputWrapper;

    const basePadding = customStyles?.padding || currentSize.padding;

    return `self-stretch ${basePadding} inline-flex items-center justify-start overflow-hidden`;
  };

  const getLabelContainerStyles = () => {
    if (styleOverrides?.labelContainer) return styleOverrides.labelContainer;

    return `inline-flex self-stretch pr-3 ${
      variant === "lg" ? "justify-center" : "justify-start"
    } items-center ${currentSize.labelGap}`;
  };

  const getCaptionContainerStyles = () => {
    if (styleOverrides?.captionContainer)
      return styleOverrides.captionContainer;

    return "self-stretch";
  };

  // Render helper components
  const renderLabel = () => {
    if (!label) return null;
    return (
      <div className={getLabelContainerStyles()}>
        <div className="flex-1 justify-start">
          <label
            htmlFor={finalId}
            className={`${currentSize.label} ${stateStyles.label}`}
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
            disabled={isDisabled}
          >
            <button
              type="button"
              className={`${currentSize.iconContainer} flex items-center justify-center ${stateStyles.iconColor} ${isDisabled ? "cursor-not-allowed" : "cursor-pointer hover:text-gray-700"} rounded focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:outline-none`}
              aria-label={ariaLabelTooltipButton}
              tabIndex={isDisabled ? -1 : 0}
              disabled={isDisabled}
            >
              <InfoIcon />
            </button>
          </Tooltip>
        )}
      </div>
    );
  };

  const renderIcon = (icon: ReactNode, position: "left" | "right") => {
    if (!icon) return null;

    return (
      <div
        className={`${currentSize.iconContainer} relative overflow-hidden ${
          position === "left" ? "mr-1" : "ml-1"
        } flex items-center`}
      >
        <div
          className={`${currentSize.icon} ${stateStyles.iconColor} flex items-center justify-center`}
        >
          {icon}
        </div>
      </div>
    );
  };

  const renderCaption = () => {
    if (!helperText && !(actualState === "error" && errorMessage)) {
      return null;
    }
    return (
      <div className={getCaptionContainerStyles()}>
        {actualState === "error" && errorMessage ? (
          <p
            id={errorId}
            className={`${stateStyles.caption} ${currentSize.captionText} justify-start`}
            role="alert"
            aria-live="assertive"
          >
            {errorMessage}
          </p>
        ) : (
          helperText && (
            <p
              id={helperId}
              className={`${stateStyles.caption} ${currentSize.captionText} justify-start`}
              role="status"
              aria-live="polite"
            >
              {helperText}
            </p>
          )
        )}
      </div>
    );
  };

  // Create CSS variables for custom styling
  const [isHovered, setIsHovered] = useState(false);

  // Define CSS variables that will be applied inline to the container
  const cssVariables: ExtendedCSSProperties = {
    "--hover-bg-color": customStyles?.hoverStyles?.backgroundColor || "inherit",
    "--hover-border-color":
      customStyles?.hoverStyles?.borderColor || "transparent",
    "--focus-border-color":
      customStyles?.focusStyles?.borderColor ||
      "var(--color-primary-accent, #3b82f6)",
    "--focus-shadow-color":
      customStyles?.focusStyles?.shadowColor || "rgba(59, 130, 246, 0.6)",
  };

  return (
    <div className={`${getContainerStyles()} ${className}`}>
      {/* Label and Tooltip */}
      {renderLabel()}

      {/* Input Container */}
      <div
        className={getInputContainerStyles()}
        style={cssVariables}
        onMouseEnter={() => !isDisabled && setIsHovered(true)}
        onMouseLeave={() => !isDisabled && setIsHovered(false)}
      >
        <div className={getInputWrapperStyles()}>
          {/* Left Icon */}
          {renderIcon(leftIcon, "left")}

          {/* Input Field */}
          <div className="flex min-w-0 flex-1 items-center justify-start px-0">
            <input
              ref={inputRef}
              id={finalId}
              aria-describedby={describedBy || undefined}
              aria-invalid={actualState === "error" ? "true" : undefined}
              aria-required={rest.required ? "true" : undefined}
              disabled={isDisabled}
              {...rest}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handleChange}
              className={`w-full flex-1 justify-center truncate border-0 bg-transparent leading-normal font-normal tracking-wide outline-none [&::-ms-reveal]:hidden ${currentSize.input} ${stateStyles.input} ${shouldApplyAutofillStyles ? stateStyles.autofill : ""} ${showClearButton ? "hide-native-clear" : ""} ${styleOverrides?.input || ""}`}
            />
            {/* Custom clear button for search */}
            {showClearButton && (
              <button
                type="button"
                tabIndex={isDisabled ? -1 : 0}
                aria-label={ariaLabelClearButton}
                className={`ml-1 ${currentSize.iconContainer} focus:ring-primary-accent flex items-center justify-center rounded text-gray-400 hover:text-gray-700 focus:ring-2 focus:outline-none`}
                onClick={handleClear}
                disabled={isDisabled}
              >
                <CloseIcon />
              </button>
            )}
          </div>

          {suffix && (
            <span
              id={suffixId}
              className={
                styleOverrides?.suffix ||
                `${currentSize.suffix} ${stateStyles.suffix} ml-1 shrink-0 cursor-text whitespace-nowrap`
              }
              onClick={handleSuffixClick}
            >
              {suffix}
            </span>
          )}

          {/* Right Icon (hide if clear button is shown) */}
          {!showClearButton && renderIcon(rightIcon, "right")}
        </div>
      </div>

      {/* Caption (Helper Text and Error Message) */}
      {renderCaption()}
    </div>
  );
};

export default InputField;
