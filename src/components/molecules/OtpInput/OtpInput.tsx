import React, {
  ClipboardEvent,
  FC,
  KeyboardEvent,
  useEffect,
  useRef,
} from "react";

export interface OtpInputProps {
  /** Number of boxes */
  length: number;
  /** Current code, up to `length` characters */
  value: string;
  onChange: (value: string) => void;
  /** Called once every box is filled */
  onComplete: (code: string) => void;
  /** Accept letters as well as digits */
  allowLetters?: boolean;
  hasError?: boolean;
  disabled?: boolean;
  /** Id of the error message, linked through aria-describedby */
  errorId?: string;
  /** Accessible name for each box, e.g. (position) => `Digit ${position} of 6` */
  getBoxAriaLabel: (position: number) => string;
  /** Changing this moves focus back to the first box, e.g. after a wrong code */
  focusKey?: number;
  className?: string;
}

const DIGIT = /^[0-9]$/;
const ALPHANUMERIC = /^[A-Za-z0-9]$/;

/**
 * One-character boxes for a verification code. Typing advances, Backspace
 * steps back, paste fills from the focused box, and the last box completes.
 *
 * @param length - Number of boxes
 * @param value - Current code
 * @param onComplete - Called with the full code when the last box is filled
 * @param allowLetters - Accept letters as well as digits (default: false)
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
  getBoxAriaLabel,
  focusKey = 0,
  className = "",
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const characters = Array.from({ length }, (_, index) => value[index] ?? "");
  const pattern = allowLetters ? ALPHANUMERIC : DIGIT;

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, [focusKey]);

  const focusBox = (index: number) => {
    const target = Math.max(0, Math.min(index, length - 1));
    inputRefs.current[target]?.focus();
    inputRefs.current[target]?.select();
  };

  const fillFrom = (startIndex: number, typed: string[]) => {
    if (typed.length === 0) return;

    const next = [...characters];
    typed.slice(0, length - startIndex).forEach((character, offset) => {
      next[startIndex + offset] = character;
    });

    const code = next.join("");
    onChange(code);

    const nextEmpty = next.findIndex((character) => !character);

    if (nextEmpty === -1) {
      inputRefs.current[length - 1]?.blur();
      onComplete(code);
      return;
    }

    focusBox(Math.min(startIndex + typed.length, nextEmpty));
  };

  const accepted = (raw: string) =>
    raw.split("").filter((character) => pattern.test(character));

  const handleInput = (index: number, raw: string) => {
    const typed = accepted(raw);

    if (typed.length === 0) return;

    // A filled box receives the old character plus the new one; keep the new one.
    fillFrom(
      index,
      typed.length > 1 && characters[index] ? typed.slice(-1) : typed,
    );
  };

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace") {
      event.preventDefault();
      const next = [...characters];
      const target = next[index] ? index : index - 1;

      if (target < 0) return;

      next[target] = "";
      onChange(next.join(""));
      focusBox(target);
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusBox(index - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusBox(index + 1);
    }
  };

  const handlePaste = (
    index: number,
    event: ClipboardEvent<HTMLInputElement>,
  ) => {
    event.preventDefault();
    fillFrom(index, accepted(event.clipboardData.getData("text")));
  };

  return (
    <div className={`flex w-full gap-2 ${className}`} role="group">
      {characters.map((character, index) => (
        <input
          // Boxes are positional and never reorder.
          key={`otp-box-${index + 1}`}
          ref={(element) => {
            inputRefs.current[index] = element;
          }}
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
          onFocus={(event) => event.target.select()}
          className={`h1 focus:border-primary-accent focus:ring-primary-background h-14 min-w-0 flex-1 rounded-lg border bg-white text-center text-black transition-colors outline-none focus:ring-2 disabled:opacity-60 ${
            hasError ? "border-semantic-red-accent" : "border-tertiary-text"
          }`}
        />
      ))}
    </div>
  );
};

export default OtpInput;
