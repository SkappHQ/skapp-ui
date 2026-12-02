import React, { FC, FormEvent, HTMLAttributes, ReactNode } from "react";
import Spinner from "../../atoms/Spinner/Spinner";
import AuthLayoutFooterLinks, {
  AuthLayoutFooterLink,
} from "./AuthLayoutFooterLinks";

export type { AuthLayoutFooterLink };

export interface AuthLayoutAriaLabels {
  /** Announced while loading, e.g. "Loading" */
  loading?: string;
  /** Visually hidden text added to footer links that open in a new tab, e.g. "(opens in a new tab)" */
  newTab?: string;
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
  /** Screen reader texts; pass translated strings */
  ariaLabels?: AuthLayoutAriaLabels;
  className?: string;
  children?: ReactNode;
}

const SPACING_STYLES = {
  spacious: { stage: "gap-10", header: "pb-4" },
  compact: { stage: "gap-8", header: "pb-3" },
} as const;

const VISIBILITY_STYLES = {
  visible: "flex",
  hidden: "hidden",
} as const;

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
 * @param footer - Custom footer content instead of footerLinks
 * @param onSubmit - Submit handler, called with the form event; the card renders as a form when set
 * @param isLoading - Page-level loading; shows a centred spinner and hides the content
 * @param ariaLabels - Screen reader texts for the loading state and new-tab links
 * @param className - Additional CSS classes for the root
 * @param rest - All other native div attributes
 */
const AuthLayout: FC<AuthLayoutProps> = ({
  logo,
  heading,
  subheading,
  isSpacious = false,
  footerLinks,
  footer,
  onSubmit,
  isLoading = false,
  ariaLabels,
  className = "",
  children,
  ...rest
}) => {
  const spacing = SPACING_STYLES[isSpacious ? "spacious" : "compact"];
  // Hidden rather than unmounted while loading, so typed values survive.
  const contentVisibility = VISIBILITY_STYLES[isLoading ? "hidden" : "visible"];
  const hasFooterLinks = Boolean(footerLinks?.length);
  const hasFooter = Boolean(footer) || hasFooterLinks;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(event);
  };

  const card = (
    <>
      <div
        className={`flex w-full flex-col items-center gap-2 text-center ${spacing.header}`}
      >
        <h1 className="h1 w-full leading-6 text-black">{heading}</h1>
        {subheading && (
          <div className="body2 text-secondary-text w-full">{subheading}</div>
        )}
      </div>
      {children}
    </>
  );

  const cardClassName = `mb-auto w-full max-w-[25rem] shrink-0 flex-col gap-4 ${contentVisibility}`;

  return (
    <div
      className={`flex h-dvh w-full flex-col items-center bg-white ${className}`}
      {...rest}
    >
      <main
        className={`flex min-h-0 w-full flex-1 flex-col items-center overflow-y-auto px-4 py-8 ${spacing.stage}`}
      >
        {isLoading && (
          <div className="m-auto" role="status">
            <Spinner size={32} />
            {ariaLabels?.loading && (
              <span className="sr-only">{ariaLabels.loading}</span>
            )}
          </div>
        )}
        <div className={`mt-auto shrink-0 justify-center ${contentVisibility}`}>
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
      {hasFooter && (
        <footer className="body3 text-secondary-text flex w-full shrink-0 flex-wrap items-center justify-center gap-2 px-4 pt-2 pb-5 text-center">
          {footer || (
            <AuthLayoutFooterLinks
              links={footerLinks ?? []}
              newTabLabel={ariaLabels?.newTab}
            />
          )}
        </footer>
      )}
    </div>
  );
};

export default AuthLayout;
