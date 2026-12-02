import React, {
  FC,
  HTMLAttributes,
  HTMLAttributeAnchorTarget,
  MouseEvent,
} from "react";

export interface ActionPromptProps
  extends Omit<HTMLAttributes<HTMLParagraphElement>, "className" | "prompt"> {
  /** Lead-in text, e.g. "Don’t have an account?" */
  prompt: string;
  /** Link text, e.g. "Sign up" */
  actionLabel: string;
  /** Link target; without it the action renders as a button */
  href?: string;
  /** Link target window, e.g. "_blank" */
  target?: HTMLAttributeAnchorTarget;
  /** Link rel, e.g. "noopener noreferrer" */
  rel?: string;
  /** For client-side navigation; call event.preventDefault() to skip the href */
  onActionClick?: (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => void;
  className?: string;
}

const ACTION_CLASSES =
  "subtitle3 text-primary-text focus-visible:outline-primary-text cursor-pointer leading-4 hover:underline focus-visible:outline-2";

/**
 * A short line of text followed by a link, as used under auth forms:
 * "Don’t have an account? Sign up". Renders a button instead of a link when
 * no href is given, so the action stays keyboard reachable.
 *
 * @param prompt - Lead-in text
 * @param actionLabel - Link text
 * @param href - Link target
 * @param target - Link target window
 * @param rel - Link rel
 * @param onActionClick - Optional click handler for client-side routing
 * @param className - Additional CSS classes for the root
 * @param rest - All other native paragraph attributes
 */
const ActionPrompt: FC<ActionPromptProps> = ({
  prompt,
  actionLabel,
  href,
  target,
  rel,
  onActionClick,
  className = "",
  ...rest
}) => (
  <p
    className={`flex w-full flex-wrap items-center justify-center gap-1 ${className}`}
    {...rest}
  >
    <span className="body2 text-secondary-text">{prompt}</span>
    {href ? (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onActionClick}
        className={ACTION_CLASSES}
      >
        {actionLabel}
      </a>
    ) : (
      <button type="button" onClick={onActionClick} className={ACTION_CLASSES}>
        {actionLabel}
      </button>
    )}
  </p>
);

export default ActionPrompt;
