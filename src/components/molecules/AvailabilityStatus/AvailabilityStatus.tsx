import React, { FC, HTMLAttributes, RefObject, useId } from "react";

export type AvailabilityState =
  | "idle"
  | "checking"
  | "available"
  | "unavailable"
  | "error";

export interface AvailabilityStatusProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "className"> {
  state: AvailabilityState;
  /** Text for the current state; nothing renders for "idle" */
  message?: string;
  /** Alternatives offered when the value is unavailable; shown only with onSelectSuggestion */
  suggestions?: string[];
  onSelectSuggestion?: (suggestion: string) => void;
  /** Accessible name of the suggestion group, e.g. "Suggested domains" */
  suggestionsLabel?: string;
  /** Field to focus after a suggestion is picked, so focus isn't lost when the chips unmount */
  inputRef?: RefObject<HTMLInputElement | null>;
  /** Minimum height class kept in every state so the layout never shifts, e.g. "min-h-12" */
  reservedHeightClassName?: string;
  className?: string;
}

const MESSAGE_COLOURS: Record<AvailabilityState, string> = {
  idle: "",
  checking: "text-secondary-text",
  available: "text-semantic-green-text",
  unavailable: "text-semantic-red-accent",
  error: "text-semantic-red-accent",
};

/**
 * One-line live status for a value checked against the server, such as a
 * domain or username, with suggestion chips when it is taken. Only the
 * message is a live region; the suggestions sit outside it.
 *
 * @param state - idle | checking | available | unavailable | error
 * @param message - Text for the state
 * @param suggestions - Shown as chips when unavailable and onSelectSuggestion is set
 * @param onSelectSuggestion - Called with the picked suggestion
 * @param suggestionsLabel - Accessible name of the suggestion group
 * @param inputRef - Field focused after a suggestion is picked
 * @param reservedHeightClassName - Minimum height so content below never moves (use min-h-*, not h-*)
 * @param className - Additional CSS classes for the root
 * @param rest - All other native div attributes
 */
const AvailabilityStatus: FC<AvailabilityStatusProps> = ({
  state,
  message,
  suggestions = [],
  onSelectSuggestion,
  suggestionsLabel,
  inputRef,
  reservedHeightClassName = "min-h-5",
  className = "",
  ...rest
}) => {
  const generatedId = useId();
  const messageId = `${rest.id ?? generatedId}-message`;
  const showSuggestions =
    state === "unavailable" && suggestions.length > 0 && !!onSelectSuggestion;

  const handleSelectSuggestion = (suggestion: string) => {
    onSelectSuggestion?.(suggestion);
    inputRef?.current?.focus();
  };

  return (
    <div
      className={`flex flex-col gap-1 ${reservedHeightClassName} ${className}`}
      {...rest}
    >
      <div role="status" aria-live="polite">
        {state !== "idle" && message && (
          <p id={messageId} className={`body3 ${MESSAGE_COLOURS[state]}`}>
            {message}
          </p>
        )}
      </div>
      {showSuggestions && (
        <div
          role="group"
          aria-label={suggestionsLabel}
          aria-describedby={messageId}
          className="flex flex-wrap gap-2"
        >
          {suggestions.map((suggestion, index) => (
            <button
              // Suggestions are never reordered; the index keeps duplicates unique.
              key={`${suggestion}-${index}`}
              type="button"
              onClick={() => handleSelectSuggestion(suggestion)}
              className="body3 bg-tertiary-background hover:bg-secondary-accent focus-visible:outline-primary-text inline-flex cursor-pointer items-center rounded-[64px] px-3 py-2 focus-visible:outline-2"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AvailabilityStatus;
