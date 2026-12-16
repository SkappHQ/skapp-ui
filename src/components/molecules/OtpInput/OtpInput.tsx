import React, {
  ClipboardEvent,
  FC,
  FocusEvent,
  KeyboardEvent,
  useRef,
} from "react";

export interface OtpInputProps {
  length: number;
  value: string;
  onChange: (value: string) => void;
  onComplete: (code: string) => void;
  allowLetters?: boolean;
  hasError?: boolean;
  disabled?: boolean;
  errorId?: string;
  ariaLabel: string;
  getBoxAriaLabel: (position: number) => string;
  autoFocus?: boolean;
  className?: string;
}

const DIGIT = /^[0-9]$/;
const ALPHANUMERIC = /^[A-Za-z0-9]$/;

const BOX_BORDER_STYLES = {
  default: "border-tertiary-text",
  error: "border-semantic-red-accent",
} as const;

/**
 * One-character boxes for a verification code. The code is always filled
 * from the left: focus never lands past the first empty box, typing into a
 * filled box replaces it, and Backspace clears that box and the ones after
 * it, so characters never shift position. Arrows and Home/End move between
 * filled boxes, paste fills from the focused box, and the last box completes.
 *
 * @param length - Number of boxes
 * @param value - Current code, up to `length` characters
 * @param onChange - Called with the whole code whenever any box changes
 * @param onComplete - Called with the full code when the last box is filled
 * @param allowLetters - Accept letters as well as digits (default: false)
 * @param hasError - Show the error border and mark every box aria-invalid (default: false)
 * @param disabled - Disable every box (default: false)
 * @param errorId - Id of the error message, linked through aria-describedby while hasError is set
 * @param ariaLabel - Accessible name of the box group, e.g. "Verification code"
 * @param getBoxAriaLabel - Accessible name for the box at a 1-based position, e.g. (position) => `Digit ${position} of 6`
 * @param autoFocus - Focus the first box on mount (default: false). To refocus after a wrong code, change the component's `key` so it remounts
 * @param className - Extra classes for the box row
 */
const OtpInput: FC<OtpInputProps> = ({
  length,
  value,
  onChange,
  onComplete,
  allowLetters = false,
  hasError = false,
  disabled = false,
  errorId,
  ariaLabel,
  getBoxAriaLabel,
  autoFocus = false,
  className = "",
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const characters = Array.from({ length }, (_, index) => value[index] ?? "");
  const filledCount = Math.min(value.length, length);
  // The furthest box that can be edited: the first empty one, or the last box.
  const lastEditableIndex = Math.min(filledCount, length - 1);
  // Read by handleFocus, which can run before the parent re-renders with the new value.
  const lastEditableIndexRef = useRef(lastEditableIndex);
  lastEditableIndexRef.current = lastEditableIndex;
  const pattern = allowLetters ? ALPHANUMERIC : DIGIT;

  const focusBox = (index: number) => {
    const target = Math.max(0, Math.min(index, lastEditableIndexRef.current));
    inputRefs.current[target]?.focus();
    inputRefs.current[target]?.select();
  };

  const fillFrom = (focusedIndex: number, typed: string[]) => {
    if (typed.length === 0) return;

    const startIndex = Math.min(focusedIndex, filledCount);
    const next = [...characters];
    typed.slice(0, length - startIndex).forEach((character, offset) => {
      next[startIndex + offset] = character;
    });

    const code = next.join("");
    onChange(code);

    const nextEmpty = next.findIndex((character) => !character);
    lastEditableIndexRef.current = nextEmpty === -1 ? length - 1 : nextEmpty;

    if (nextEmpty === -1) {
      inputRefs.current[focusedIndex]?.blur();
      onComplete(code);
      return;
    }

    inputRefs.current[Math.min(startIndex + typed.length, nextEmpty)]?.focus();
  };

  const getAcceptedCharacters = (raw: string) =>
    raw.split("").filter((character) => pattern.test(character));

  const handleInput = (index: number, raw: string) => {
    const typed = getAcceptedCharacters(raw);

    if (typed.length === 0) return;

    // Typing into a filled box gives the old character plus the new one, on
    // either side of it depending on the caret; keep the new one. Anything
    // longer, such as an autofilled code, is used as it is.
    const old = characters[index];
    const isReplacingOne = raw.length === 2 && old !== "";
    const replacement = raw.startsWith(old) ? raw.slice(1) : raw.slice(0, 1);

    fillFrom(
      index,
      isReplacingOne ? getAcceptedCharacters(replacement) : typed,
    );
  };

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    switch (event.key) {
      case "Backspace": {
        event.preventDefault();
        const target = characters[index] ? index : index - 1;

        if (target < 0) return;

        // Clear from the target onward so later characters never shift left.
        onChange(value.slice(0, target));
        lastEditableIndexRef.current = target;
        inputRefs.current[target]?.focus();
        break;
      }
      case "ArrowLeft":
        event.preventDefault();
        focusBox(index - 1);
        break;
      case "ArrowRight":
        event.preventDefault();
        focusBox(index + 1);
        break;
      case "Home":
        event.preventDefault();
        focusBox(0);
        break;
      case "End":
        event.preventDefault();
        focusBox(lastEditableIndexRef.current);
        break;
      default:
        break;
    }
  };

  const handleFocus = (index: number, event: FocusEvent<HTMLInputElement>) => {
    if (index > lastEditableIndexRef.current) {
      focusBox(lastEditableIndexRef.current);
      return;
    }

    event.target.select();
  };

  const handlePaste = (
    index: number,
    event: ClipboardEvent<HTMLInputElement>,
  ) => {
    event.preventDefault();
    fillFrom(index, getAcceptedCharacters(event.clipboardData.getData("text")));
  };

  return (
    <div
      className={`flex w-full gap-2 ${className}`}
      role="group"
      aria-label={ariaLabel}
    >
      {characters.map((character, index) => (
        <input
          // Boxes are positional and never reorder.
          key={`otp-box-${index + 1}`}
          ref={(element) => {
            inputRefs.current[index] = element;
          }}
          autoFocus={autoFocus && index === 0}
          type="text"
          inputMode={allowLetters ? "text" : "numeric"}
          autoComplete={index === 0 ? "one-time-code" : "off"}
          autoCapitalize="none"
          spellCheck={false}
          maxLength={length}
          value={character}
          disabled={disabled}
          aria-label={getBoxAriaLabel(index + 1)}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errorId : undefined}
          onChange={(event) => handleInput(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
          onFocus={(event) => handleFocus(index, event)}
          className={`h1 focus:border-primary-accent focus:ring-primary-background h-14 min-w-0 flex-1 rounded-lg border bg-white text-center text-black transition-colors outline-none autofill:shadow-[inset_0_0_0_1000px_var(--color-white)] autofill:[-webkit-text-fill-color:var(--color-black)] focus:ring-2 disabled:opacity-60 ${BOX_BORDER_STYLES[hasError ? "error" : "default"]}`}
        />
      ))}
    </div>
  );
};

export default OtpInput;
