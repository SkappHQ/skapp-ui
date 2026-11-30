import React, { FC, MouseEvent } from "react";

export interface ActionPromptProps {
  /** Lead-in text, e.g. "Don’t have an account?" */
  prompt: string;
  /** Link text, e.g. "Sign up" */
  actionLabel: string;
  href?: string;
  /** For client-side navigation; call event.preventDefault() to skip the href */
  onActionClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

/**
 * A short line of text followed by a link, as used under auth forms:
 * "Don’t have an account? Sign up".
 *
 * @param prompt - Lead-in text
 * @param actionLabel - Link text
 * @param href - Link target
 * @param onActionClick - Optional click handler for client-side routing
 */
const ActionPrompt: FC<ActionPromptProps> = ({
  prompt,
  actionLabel,
  href,
  onActionClick,
  className = "",
}) => (
  <p
    className={`flex w-full flex-wrap items-center justify-center gap-1 ${className}`}
  >
    <span className="body2 text-secondary-text">{prompt}</span>
    <a
      href={href}
      onClick={onActionClick}
      className="subtitle3 text-primary-text focus-visible:outline-primary-text cursor-pointer leading-4 hover:underline focus-visible:outline-2"
    >
      {actionLabel}
    </a>
  </p>
);

export default ActionPrompt;
