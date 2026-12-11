import React, {
  FC,
  ChangeEvent,
  KeyboardEvent,
  useCallback,
  useRef,
  useState,
} from "react";

import InputField from "../InputField/InputField";
import Popper from "../Popper/Popper";
import { DropdownArrowIcon, SearchIcon } from "../../../icons";

import { COUNTRIES, type Country } from "./countryList";

interface CountryDropdownOption extends Country {
  id: string;
  value: string;
  label: string;
}

type ContactNumberInputState = "default" | "success" | "error";

interface ContactNumberInputPlaceholder {
  input?: string;
  search?: string;
}

interface ContactNumberInputAriaLabels {
  input?: string;
  countryPicker?: string;
  selectedCountry?: string;
}

export interface ContactNumberInputProps {
  id?: string;
  label?: string;
  unicode: string;
  phoneNumber: string;
  onCountryCodeChange?: (countryCode: string) => void;
  onUnicodeChange: (unicode: string) => void;
  onPhoneNumberChange: (phoneNumber: string) => void;
  placeholder?: ContactNumberInputPlaceholder;
  required?: boolean;
  disabled?: boolean;
  message?: string;
  state?: ContactNumberInputState;
  ariaLabels?: ContactNumberInputAriaLabels;
  noResultsText?: string;
}

type CaptionRole = "alert" | "status";
type CaptionAriaLive = "assertive" | "polite";
type TriggerState = "default" | "error" | "disabled";

/**
 *
 * @param id - Base id for the number input and its related aria ids. Not generated when omitted; pass a unique value if more than one can appear on a page.
 * @param label - Label text shown above the control
 * @param unicode - Controlled country, matched by flag emoji against the country list
 * @param phoneNumber - Controlled phone number
 * @param onCountryCodeChange - Emit-only: called with the selected dialling code (e.g. "+94")
 * @param onUnicodeChange - Called with the selected flag emoji; feed this back into `unicode`
 * @param onPhoneNumberChange - Called with the typed phone number
 * @param placeholder - Placeholders for the number field (`input`) and country search (`search`)
 * @param required - Marks the field required and shows the required indicator
 * @param disabled - Disables both the country picker and the number field
 * @param message - Helper or error text shown below the control
 * @param state - Styles `message` and the fields ("default" | "success" | "error")
 * @param ariaLabels - Accessible labels for the number field, country picker and selected country
 * @param noResultsText - Text shown when a country search has no matches
 */
const ContactNumberInput: FC<ContactNumberInputProps> = ({
  id,
  label,
  unicode,
  phoneNumber,
  onCountryCodeChange,
  onUnicodeChange,
  onPhoneNumberChange,
  placeholder,
  required = false,
  disabled = false,
  message,
  state: messageState,
  ariaLabels,
  noResultsText,
}) => {
  const STATE_STYLES: Record<TriggerState, string> = {
    default:
      "bg-tertiary-background border border-transparent text-black focus-visible:border-primary-accent focus-visible:shadow-[0px_0px_4px_0px_rgba(0,0,0,0.60)]",
    error:
      "bg-semantic-red-background border border-semantic-red-accent text-black focus-visible:shadow-[0px_0px_4px_0px_rgba(0,0,0,0.60)]",
    disabled:
      "bg-tertiary-background border border-transparent text-secondary-background cursor-not-allowed",
  } as const;

  const CAPTION_STYLES: Record<
    ContactNumberInputState,
    { color: string; role?: CaptionRole; ariaLive?: CaptionAriaLive }
  > = {
    default: { color: "text-secondary-text" },
    success: {
      color: "text-semantic-green-accent",
      role: "status",
      ariaLive: "polite",
    },
    error: {
      color: "text-semantic-red-accent",
      role: "alert",
      ariaLive: "assertive",
    },
  };

  const getLabelColor = (): string => {
    if (messageState === "error") return "text-semantic-red-accent";
    if (disabled) return "text-secondary-icon";
    return "text-black";
  };

  const getTriggerState = (): TriggerState => {
    if (disabled) return "disabled";
    if (messageState === "error") return "error";
    return "default";
  };

  const numberInputId = `${id}-number`;
  const labelId = `${id}-label`;
  const captionId = `${id}-caption`;
  const listboxId = `${id}-country-listbox`;
  const getOptionId = (optionId: string) => `${id}-country-option-${optionId}`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const OPTIONS: CountryDropdownOption[] = COUNTRIES.map((country) => ({
    ...country,
    id: country.unicode,
    value: country.name,
    label: `${country.name} ${country.code}`,
  }));

  const selected = OPTIONS.find((option) => option.unicode === unicode);

  const filteredOptions = searchTerm
    ? OPTIONS.filter((option) =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : OPTIONS;

  const handleDropdownClose = useCallback(() => {
    setIsOpen(false);
    setSearchTerm("");
    setActiveIndex(-1);
  }, []);

  const handleDropdownOpen = () => {
    setIsOpen(true);
    setSearchTerm("");
    setActiveIndex(-1);
  };

  const handleCountryChange = useCallback(
    (selectedOption: CountryDropdownOption) => {
      onCountryCodeChange?.(selectedOption.code);
      onUnicodeChange(selectedOption.unicode);
      handleDropdownClose();
      triggerRef.current?.focus();
    },
    [handleDropdownClose, onCountryCodeChange, onUnicodeChange],
  );

  const handleNavigationKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const lastIndex = filteredOptions.length - 1;

    if (event.key === "Tab") {
      handleDropdownClose();
      return;
    }

    if (lastIndex < 0) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((current) => (current >= lastIndex ? 0 : current + 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((current) => (current <= 0 ? lastIndex : current - 1));
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(lastIndex);
        break;
      case "Enter":
        event.preventDefault();
        handleCountryChange(filteredOptions[Math.max(activeIndex, 0)]);
        break;
      default:
        break;
    }
  };

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLLIElement>,
    option: CountryDropdownOption,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCountryChange(option);
    }
  };

  const handlePhoneNumberChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onPhoneNumberChange(event.target.value);
    },
    [onPhoneNumberChange],
  );

  const labelColor = getLabelColor();
  const triggerState = getTriggerState();
  const {
    color: captionColor,
    role: captionRole,
    ariaLive: captionAriaLive,
  } = CAPTION_STYLES[messageState ?? "default"];

  return (
    <div className="inline-flex w-full flex-col items-start justify-start gap-1">
      {label && (
        <div className="inline-flex items-center gap-2 self-stretch pr-3">
          <label
            id={labelId}
            htmlFor={numberInputId}
            className={`subtitle1 flex-1 leading-normal ${labelColor}`}
          >
            {label}
            {required && (
              <span
                className="text-semantic-red-accent ml-1"
                aria-hidden="true"
              >
                *
              </span>
            )}
          </label>
        </div>
      )}

      <div
        ref={contentRef}
        className="inline-flex flex-col items-start gap-1 self-stretch"
      >
        <div className="flex items-start gap-1 self-stretch">
          <button
            ref={triggerRef}
            type="button"
            onClick={() =>
              isOpen ? handleDropdownClose() : handleDropdownOpen()
            }
            onKeyDown={(event) => {
              if (isOpen) return;
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                handleDropdownOpen();
              }
            }}
            disabled={disabled}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-controls={isOpen ? listboxId : undefined}
            aria-label={
              selected
                ? [
                    ariaLabels?.countryPicker,
                    ariaLabels?.selectedCountry,
                    selected.name,
                    selected.code,
                  ]
                    .filter(Boolean)
                    .join(" ")
                : ariaLabels?.countryPicker
            }
            className={`body1 flex w-[106px] shrink-0 items-center gap-1.5 rounded-lg px-3 py-3 leading-normal transition-all duration-150 ${STATE_STYLES[triggerState]} focus:outline-none`}
          >
            <span
              aria-hidden="true"
              className={`h-6 ${disabled ? "opacity-40" : ""}`}
            >
              {selected?.unicode}
            </span>
            <span className="h-6">{selected?.code}</span>
            <span
              aria-hidden="true"
              className={`flex h-4 w-4 items-center justify-center transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
            >
              <DropdownArrowIcon />
            </span>
          </button>

          <Popper
            anchorEl={contentRef.current}
            open={isOpen}
            handleClose={handleDropdownClose}
            position="bottom-start"
            id={`${id}-country-popper`}
            ariaRole="presentation"
            containerClassName="w-[321px] rounded-xl bg-white shadow-lg"
          >
            <div className="self-stretch bg-white px-4 pt-3 pb-2">
              <InputField
                id={`${id}-country-search`}
                type="search"
                value={searchTerm}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  setSearchTerm(event.target.value);
                  setActiveIndex(-1);
                }}
                onKeyDown={handleNavigationKeyDown}
                placeholder={placeholder?.search}
                variant="sm"
                rightIcon={<SearchIcon />}
                aria-label={placeholder?.search}
                aria-controls={listboxId}
                {...(activeIndex >= 0 &&
                  filteredOptions[activeIndex] && {
                    "aria-activedescendant": getOptionId(
                      filteredOptions[activeIndex].id,
                    ),
                  })}
                fullWidth
              />
            </div>

            <ul
              id={listboxId}
              role="listbox"
              aria-label={ariaLabels?.countryPicker}
              aria-multiselectable="false"
              {...(activeIndex >= 0 &&
                filteredOptions[activeIndex] && {
                  "aria-activedescendant": getOptionId(
                    filteredOptions[activeIndex].id,
                  ),
                })}
              tabIndex={0}
              onKeyDown={handleNavigationKeyDown}
              className="max-h-[230px] list-none overflow-x-hidden overflow-y-auto"
            >
              {filteredOptions.map((option) => {
                const isSelected = option.unicode === unicode;
                const isActive = filteredOptions[activeIndex]?.id === option.id;
                return (
                  <li
                    key={option.id}
                    id={getOptionId(option.id)}
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={-1}
                    onClick={() => handleCountryChange(option)}
                    onKeyDown={(event) => handleOptionKeyDown(event, option)}
                    onMouseEnter={() =>
                      setActiveIndex(
                        filteredOptions.findIndex((o) => o.id === option.id),
                      )
                    }
                    className={`body2 flex h-[46px] cursor-pointer items-center gap-2 px-3 ${isSelected && !isActive ? "bg-secondary-background" : ""} ${isActive ? "bg-primary-background" : ""}`}
                  >
                    <span aria-hidden="true">{option.unicode}</span>
                    <span className="flex-1 truncate text-black">
                      {option.name}
                    </span>
                    <span className="text-secondary-text">{option.code}</span>
                  </li>
                );
              })}
            </ul>

            {filteredOptions.length === 0 && (
              <output className="body2 text-secondary-text self-stretch px-4 py-3 text-center">
                {noResultsText}
              </output>
            )}
          </Popper>

          <InputField
            id={numberInputId}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            value={phoneNumber}
            onChange={handlePhoneNumberChange}
            placeholder={placeholder?.input}
            state={messageState === "error" ? "error" : "default"}
            required={required}
            disabled={disabled}
            aria-label={label ? undefined : ariaLabels?.input}
            aria-labelledby={label ? labelId : undefined}
            aria-describedby={message ? captionId : undefined}
            fullWidth
          />
        </div>

        {message && (
          <p
            id={captionId}
            className={`body3 self-stretch pl-1 leading-none ${captionColor}`}
            role={captionRole}
            aria-live={captionAriaLive}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default ContactNumberInput;
