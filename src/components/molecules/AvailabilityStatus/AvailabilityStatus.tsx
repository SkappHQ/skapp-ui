import React, { FC, HTMLAttributes, RefObject, useId } from "react";

export enum AvailabilityState {
  IDLE = "idle",
  CHECKING = "checking",
  AVAILABLE = "available",
  UNAVAILABLE = "unavailable",
  ERROR = "error",
}

export interface AvailabilityStatusProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "className"> {
  state: AvailabilityState;
  /** Text for the current state; nothing renders for IDLE */
  message?: string;
  /** Alternatives offered when the value is unavailable; shown only with onSelectSuggestion */
  suggestions?: string[];
  onSelectSuggestion?: (suggestion: string) => void;
  /** Accessible name of the suggestion group, e.g. "Suggested domains" */
  suggestionsLabel?: string;
  /** Field to focus after a suggestion is picked, so focus isn't lost when the chips unmount */
  inputRef?: RefObject<HTMLInputElement | null>;
  /** Additional CSS classes for the root; pass a min-h-* class to keep the layout from shifting */
  className?: string;
}

const MESSAGE_COLOURS: Record<AvailabilityState, string> = {
  [AvailabilityState.IDLE]: "",
  [AvailabilityState.CHECKING]: "text-secondary-text",
  [AvailabilityState.AVAILABLE]: "text-semantic-green-text",
  [AvailabilityState.UNAVAILABLE]: "text-semantic-red-accent",
  [AvailabilityState.ERROR]: "text-semantic-red-accent",
};

/**
 * One-line live status for a value checked against the server, such as a
 * domain or username, with suggestion chips when it is taken. Only the
 * message is a live region; the suggestions sit outside it.
 *
 * @param state - AvailabilityState of the checked value
 * @param message - Text for the state
 * @param suggestions - Shown as chips when unavailable and onSelectSuggestion is set
 * @param onSelectSuggestion - Called with the picked suggestion
 * @param suggestionsLabel - Accessible name of the suggestion group
 * @param inputRef - Field focused after a suggestion is picked
 * @param className - Additional CSS classes for the root, e.g. a min-h-* class so content below never moves
 * @param rest - All other native div attributes
 */
const AvailabilityStatus: FC<AvailabilityStatusProps> = ({
  state,
  message,
  suggestions = [],
  onSelectSuggestion,
  suggestionsLabel,
  inputRef,
  className = "min-h-5",
  ...rest
}) => {
  const generatedId = useId();
  const messageId = `${rest.id ?? generatedId}-message`;
  const showSuggestions =
    state === AvailabilityState.UNAVAILABLE &&
    suggestions.length > 0 &&
    onSelectSuggestion;

  const handleSelectSuggestion = (suggestion: string) => {
    onSelectSuggestion?.(suggestion);
    inputRef?.current?.focus();
  };

  return (
    <div className={`flex flex-col gap-1 ${className}`} {...rest}>
      <div role="status">
        {state !== AvailabilityState.IDLE && message && (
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
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => handleSelectSuggestion(suggestion)}
              className="body3 bg-tertiary-background hover:bg-secondary-accent focus-visible:outline-primary-text inline-flex cursor-pointer items-center rounded-full px-3 py-2 focus-visible:outline-2"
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
