import React, { FC, FormEvent, Fragment, ReactNode } from "react";
import Spinner from "../../atoms/Spinner/Spinner";

export interface AuthLayoutFooterLink {
  id: string;
  label: string;
  href: string;
}

export interface AuthLayoutProps {
  /** Product logo shown above the card */
  logo: ReactNode;
  heading: string;
  subheading?: ReactNode;
  /** Sign-in spacing: a 2.5rem logo gap and more room under the heading */
  isSpacious?: boolean;
  /** Links pinned to the bottom, separated by dots; open in a new tab */
  footerLinks?: AuthLayoutFooterLink[];
  /** Custom footer content, used instead of footerLinks */
  footer?: ReactNode;
  /** Makes the card a form; Enter in any field submits */
  onSubmit?: () => void;
  /** Shows a spinner in place of the logo and card */
  isLoading?: boolean;
  /** Accessible name of the spinner */
  loadingLabel?: string;
  children?: ReactNode;
}

/**
 * Full-viewport layout for sign-in and sign-up screens. The logo and a
 * 25rem card are centred in the stage and the footer is pinned to the bottom,
 * so on desktop the whole form sits above the fold. On short or narrow
 * screens only the stage scrolls.
 *
 * @param logo - Logo element
 * @param heading - Card heading
 * @param subheading - Optional line under the heading
 * @param footerLinks - Legal links pinned to the bottom
 * @param footer - Custom footer content instead of footerLinks
 * @param onSubmit - Submit handler; the card renders as a form when set
 * @param isLoading - Show a centred spinner instead of the content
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
  loadingLabel,
  children,
}) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.();
  };

  const card = (
    <>
      <div
        className={`flex w-full flex-col items-center gap-2 text-center ${
          isSpacious ? "pb-4" : "pb-3"
        }`}
      >
        <h1 className="h1 w-full leading-6 text-black">{heading}</h1>
        {subheading && (
          <p className="body2 text-secondary-text w-full">{subheading}</p>
        )}
      </div>
      {children}
    </>
  );

  const cardClassName =
    "mb-auto flex w-full max-w-[25rem] shrink-0 flex-col gap-4";

  return (
    <div className="flex h-dvh w-full flex-col items-center bg-white">
      <main
        className={`flex min-h-0 w-full flex-1 flex-col items-center overflow-y-auto px-4 py-8 ${
          isSpacious ? "gap-10" : "gap-8"
        }`}
      >
        {isLoading ? (
          <div className="m-auto" role="status" aria-label={loadingLabel}>
            <Spinner size={32} />
          </div>
        ) : (
          <>
            <div className="mt-auto flex shrink-0 justify-center">{logo}</div>
            {onSubmit ? (
              <form
                noValidate
                onSubmit={handleSubmit}
                className={cardClassName}
              >
                {card}
              </form>
            ) : (
              <div className={cardClassName}>{card}</div>
            )}
          </>
        )}
      </main>
      {(footer || footerLinks?.length) && (
        <footer className="body3 text-secondary-text flex w-full shrink-0 flex-wrap items-center justify-center gap-2 px-4 pt-2 pb-5 text-center">
          {footer ??
            footerLinks?.map((link, index) => (
              <Fragment key={link.id}>
                {index > 0 && <span aria-hidden="true">·</span>}
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-visible:outline-primary-text underline underline-offset-2 hover:text-black focus-visible:outline-2"
                >
                  {link.label}
                </a>
              </Fragment>
            ))}
        </footer>
      )}
    </div>
  );
};

export default AuthLayout;
