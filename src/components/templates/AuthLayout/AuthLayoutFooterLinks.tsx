import React, { FC, Fragment, HTMLAttributeAnchorTarget } from "react";

export interface AuthLayoutFooterLink {
  id: string;
  label: string;
  href: string;
  /** Defaults to "_blank" */
  target?: HTMLAttributeAnchorTarget;
}

export interface AuthLayoutFooterLinksProps {
  links: AuthLayoutFooterLink[];
  /** Visually hidden text added to links that open in a new tab */
  newTabLabel?: string;
}

/**
 * Footer links for AuthLayout, separated by dots.
 *
 * @param links - Links in display order
 * @param newTabLabel - Hidden hint for links that open in a new tab
 */
const AuthLayoutFooterLinks: FC<AuthLayoutFooterLinksProps> = ({
  links,
  newTabLabel,
}) => (
  <>
    {links.map((link, index) => {
      const target = link.target ?? "_blank";
      const opensNewTab = target === "_blank";

      return (
        <Fragment key={link.id}>
          {index > 0 && <span aria-hidden="true">·</span>}
          <a
            href={link.href}
            target={target}
            rel={opensNewTab ? "noopener noreferrer" : undefined}
            className="focus-visible:outline-primary-text underline underline-offset-2 hover:text-black focus-visible:outline-2"
          >
            {link.label}
            {opensNewTab && newTabLabel && (
              <span className="sr-only"> {newTabLabel}</span>
            )}
          </a>
        </Fragment>
      );
    })}
  </>
);

export default AuthLayoutFooterLinks;
