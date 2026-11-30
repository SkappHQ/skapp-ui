import React, { FC } from "react";
import Chip from "../../atoms/Chip/Chip";

export type AvailabilityState =
  | "idle"
  | "checking"
  | "available"
  | "unavailable"
  | "error";

export interface AvailabilityStatusProps {
  state: AvailabilityState;
  /** Text for the current state; nothing renders for "idle" */
  message?: string;
  /** Alternatives offered when the value is unavailable */
  suggestions?: string[];
  onSelectSuggestion?: (suggestion: string) => void;
  /** Height class kept in every state so the layout never shifts */
  reservedHeightClassName?: string;
  id?: string;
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
 * domain or username, with suggestion chips when it is taken.
 *
 * @param state - idle | checking | available | unavailable | error
 * @param message - Text for the state
 * @param suggestions - Shown as chips when unavailable
 * @param reservedHeightClassName - Fixed height so content below never moves
 */
const AvailabilityStatus: FC<AvailabilityStatusProps> = ({
  state,
  message,
  suggestions = [],
  onSelectSuggestion,
  reservedHeightClassName = "min-h-5",
  id,
  className = "",
}) => (
  <div
    id={id}
    role="status"
    aria-live="polite"
    className={`flex flex-col gap-1 ${reservedHeightClassName} ${className}`}
  >
    {state !== "idle" && message && (
      <p className={`body3 ${MESSAGE_COLOURS[state]}`}>{message}</p>
    )}
    {state === "unavailable" && suggestions.length > 0 && (
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <Chip
            key={suggestion}
            size="sm"
            label={suggestion}
            onClick={() => onSelectSuggestion?.(suggestion)}
          />
        ))}
      </div>
    )}
  </div>
);

export default AvailabilityStatus;
