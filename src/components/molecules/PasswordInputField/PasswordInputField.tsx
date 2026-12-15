import React, { FC, useState } from "react";
import InputField, { InputFieldProps } from "../InputField/InputField";
import { EyeIcon, HideIcon } from "../../../icons";

export interface PasswordInputFieldAriaLabels {
  showPassword: string;
  hidePassword: string;
}

export interface PasswordInputFieldProps
  extends Omit<InputFieldProps, "type" | "rightIcon" | "suffix"> {
  ariaLabels: PasswordInputFieldAriaLabels;
}

/**
 * Password input, masked by default, with a show/hide toggle. Edge's own reveal button is hidden, so only the toggle shows.
 *
 * @param ariaLabels - Accessible names of the toggle: `showPassword` while the password is masked, `hidePassword` while it is visible
 * @param rest - Every other InputField prop
 */
const PasswordInputField: FC<PasswordInputFieldProps> = ({
  ariaLabels,
  className = "",
  ...rest
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const handleToggleVisibility = () => {
    setIsVisible((visible) => !visible);
  };

  const toggle = (
    <button
      type="button"
      onClick={handleToggleVisibility}
      disabled={rest.disabled}
      aria-label={isVisible ? ariaLabels.hidePassword : ariaLabels.showPassword}
      className="focus-visible:outline-primary-text hover:text-primary-text flex size-full cursor-pointer items-center justify-center rounded focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:cursor-not-allowed disabled:hover:text-inherit"
    >
      {isVisible ? (
        <HideIcon size="100%" color="currentColor" />
      ) : (
        <EyeIcon width="100%" height="100%" fill="currentColor" />
      )}
    </button>
  );

  return (
    <InputField
      type={isVisible ? "text" : "password"}
      rightIcon={toggle}
      className={`[&_input::-ms-reveal]:hidden ${className}`}
      {...rest}
    />
  );
};

export default PasswordInputField;
