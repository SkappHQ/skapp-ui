import React, { FC, useState } from "react";
import InputField, { InputFieldProps } from "../InputField/InputField";
import { EyeIcon, HideIcon } from "../../../icons";

export interface PasswordInputFieldProps
  extends Omit<InputFieldProps, "type" | "rightIcon" | "suffix"> {
  /** Accessible name of the toggle while the password is hidden */
  showPasswordLabel: string;
  /** Accessible name of the toggle while the password is visible */
  hidePasswordLabel: string;
}

/**
 * Password input, masked by default, with a show/hide toggle.
 *
 * @param showPasswordLabel - Toggle label while the password is masked
 * @param hidePasswordLabel - Toggle label while the password is visible
 * @param rest - Every other InputField prop
 */
const PasswordInputField: FC<PasswordInputFieldProps> = ({
  showPasswordLabel,
  hidePasswordLabel,
  id,
  ...rest
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const toggle = (
    <button
      type="button"
      onClick={() => setIsVisible((visible) => !visible)}
      aria-label={isVisible ? hidePasswordLabel : showPasswordLabel}
      aria-pressed={isVisible}
      aria-controls={id}
      className="focus-visible:outline-primary-text flex size-6 cursor-pointer items-center justify-center rounded focus-visible:outline-2"
    >
      {isVisible ? <HideIcon size={20} /> : <EyeIcon width={20} height={20} />}
    </button>
  );

  return (
    <InputField
      id={id}
      type={isVisible ? "text" : "password"}
      rightIcon={toggle}
      {...rest}
    />
  );
};

export default PasswordInputField;
