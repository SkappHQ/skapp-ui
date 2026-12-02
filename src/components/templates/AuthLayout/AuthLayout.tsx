import React, {
  FC,
  FormEvent,
  Fragment,
  HTMLAttributeAnchorTarget,
  HTMLAttributes,
  ReactNode,
} from "react";
import Spinner from "../../atoms/Spinner/Spinner";

export interface AuthLayoutFooterLink {
  id: string;
  label: string;
  href: string;
  /** Defaults to "_blank" */
  target?: HTMLAttributeAnchorTarget;
}

export interface AuthLayoutProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "className" | "onSubmit"> {
  /** Product logo shown above the card */
  logo: ReactNode;
  heading: string;
  subheading?: ReactNode;
  /** Sign-in spacing: a 2.5rem logo gap and more room under the heading */
  isSpacious?: boolean;
  /** Links pinned to the bottom, separated by dots; open in a new tab unless the link sets target */
  footerLinks?: AuthLayoutFooterLink[];
  /** Visually hidden text added to links that open in a new tab, e.g. "(opens in a new tab)" */
  newTabLabel?: string;
  /** Custom footer content, used instead of footerLinks */
  footer?: ReactNode;
  /**
   * Makes the card a form; Enter in any field submits. Native validation is
   * off (noValidate) so the consumer controls validation and error display.
   */
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  /**
   * Page-level loading, e.g. while the session is being checked. Shows a
   * spinner and hides the logo and card without unmounting them. For a
   * submit in flight, use the submit button's loading state instead.
   */
  isLoading?: boolean;
  /** Announced while loading (default: "Loading") */
  loadingLabel?: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Full-viewport layout for sign-in and sign-up screens. The logo and a
 * 25rem card are centred in the stage and the footer is pinned to the bottom,
 * so on desktop the whole form sits above the fold. On short or narrow
 * screens only the stage scrolls.
 *
 * Renders its own `<main>` and `<footer>` landmarks, so use it as the page's
 * top-level shell, not inside another `<main>`.
 *
 * @param logo - Logo element
 * @param heading - Card heading
 * @param subheading - Optional line under the heading
 * @param isSpacious - Sign-in spacing (default: false)
 * @param footerLinks - Legal links pinned to the bottom
 * @param newTabLabel - Hidden hint for links that open in a new tab
 * @param footer - Custom footer content instead of footerLinks
 * @param onSubmit - Submit handler, called with the form event; the card renders as a form when set
 * @param isLoading - Page-level loading; shows a centred spinner and hides the content
 * @param loadingLabel - Announced while loading (default: "Loading")
 * @param className - Additional CSS classes for the root
 * @param rest - All other native div attributes
 */
const AuthLayout: FC<AuthLayoutProps> = ({
  logo,
  heading,
  subheading,
  isSpacious = false,
  footerLinks,
  newTabLabel,
  footer,
  onSubmit,
  isLoading = false,
  loadingLabel = "Loading",
  className = "",
  children,
  ...rest
}) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(event);
  };

  const footerContent =
    footer ||
    (footerLinks && footerLinks.length > 0
      ? footerLinks.map((link, index) => {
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
        })
      : null);

  const card = (
    <>
      <div
        className={`flex w-full flex-col items-center gap-2 text-center ${
          isSpacious ? "pb-4" : "pb-3"
        }`}
      >
        <h1 className="h1 w-full leading-6 text-black">{heading}</h1>
        {subheading && (
          <div className="body2 text-secondary-text w-full">{subheading}</div>
        )}
      </div>
      {children}
    </>
  );

  // Hidden rather than unmounted while loading, so typed values survive.
  const cardClassName = `mb-auto w-full max-w-[25rem] shrink-0 flex-col gap-4 ${
    isLoading ? "hidden" : "flex"
  }`;

  return (
    <div
      className={`flex h-dvh w-full flex-col items-center bg-white ${className}`}
      {...rest}
    >
      <main
        className={`flex min-h-0 w-full flex-1 flex-col items-center overflow-y-auto px-4 py-8 ${
          isSpacious ? "gap-10" : "gap-8"
        }`}
      >
        {isLoading && (
          <div className="m-auto" role="status">
            <Spinner size={32} />
            <span className="sr-only">{loadingLabel}</span>
          </div>
        )}
        <div
          className={`mt-auto shrink-0 justify-center ${
            isLoading ? "hidden" : "flex"
          }`}
        >
          {logo}
        </div>
        {onSubmit ? (
          <form noValidate onSubmit={handleSubmit} className={cardClassName}>
            {card}
          </form>
        ) : (
          <div className={cardClassName}>{card}</div>
        )}
      </main>
      {footerContent && (
        <footer className="body3 text-secondary-text flex w-full shrink-0 flex-wrap items-center justify-center gap-2 px-4 pt-2 pb-5 text-center">
          {footerContent}
        </footer>
      )}
    </div>
  );
};

export default AuthLayout;
