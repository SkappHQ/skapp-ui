import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "storybook/test";
import ContactNumberInput from "./ContactNumberInput";

const meta: Meta<typeof ContactNumberInput> = {
  title: "Components/Molecules/ContactNumberInput",
  component: ContactNumberInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A phone number input pairing a searchable country-code dropdown with a phone-number field. Fully controlled — it keeps no selection state of its own and reports changes through onCountryCodeChange, onUnicodeChange and onPhoneNumberChange; there is no combined onChange.\n\n" +
          "**Country identity is `unicode`** (the flag emoji). There is no `countryCode` prop — `onCountryCodeChange` is emit-only — so a parent holding only a dialling code must map it back to a `Country.unicode`. An unmatched `unicode` leaves the trigger unselected (blank flag and code) instead of falling back to the first country.\n\n" +
          "**Keyboard:** Enter, Space or ArrowDown opens the trigger. The search box and the option list are both focusable and both carry `aria-activedescendant`, so the same keys work wherever focus sits: ArrowUp/ArrowDown move the active option (wrapping at both ends), Home/End jump to the first/last match, Enter selects the active option — or the first match when none is active. Escape closes and returns focus to the trigger; Tab closes and lets focus move on. Space is unbound, so it stays typeable in the search field.\n\n" +
          "**Sizing:** the root fills its container — constrain it from outside, in a grid cell or a width-bounded wrapper.\n\n" +
          "**Country data:** names and dialling codes come from ITU-T Recommendation E.164 (11/2010, https://www.itu.int/itu-t/bulletin/annex.html); flag emoji from the Unicode Full Emoji List, built from each country's ISO 3166-1 alpha-2 code. Full citation and inclusion notes live in `countryList.ts`.",
      },
    },
  },
  tags: ["autodocs"],
  args: {
    label: "Contact no",
    // Seeds every story with a real country. Without it `unicode` is
    // undefined, which is now an unselected trigger rather than a silent
    // fallback to the first country in the list.
    unicode: "🇱🇰",
    state: "default",
    placeholder: {
      input: "Enter contact no",
      search: "Search",
    },
    message: "Enter your phone number",
    noResultsText: "No countries found",
    ariaLabels: {
      countryPicker: "Country code",
      selectedCountry: "Selected country",
    },
    // Required props: stories that don't wire real state (everything but
    // Default) still need something callable here, or typing/selecting
    // throws at runtime — TS enforcing "required" doesn't stop Storybook
    // from actually passing undefined when a story never supplies these.
    onUnicodeChange: () => {},
    onPhoneNumberChange: () => {},
  },
  argTypes: {
    unicode: {
      control: { type: "text" },
      description:
        'Controlled country, matched by flag emoji (must match a `Country.unicode` from the country list, e.g. "🇱🇰"). The component keeps no selection state of its own, so this prop alone decides which country shows — feed it back from `onUnicodeChange`. A value matching no country renders an unselected trigger.',
    },
    phoneNumber: {
      control: { type: "text" },
      description:
        "Controlled phone number. When set, the component ignores its own typed value and always shows this number.",
    },
    onCountryCodeChange: {
      control: false,
      description:
        'Called with the selected country\'s calling code (e.g. "+94") whenever the country changes.',
    },
    onUnicodeChange: {
      control: false,
      description:
        "Called with the selected country's flag emoji whenever the country changes.",
    },
    onPhoneNumberChange: {
      control: false,
      description: "Called with the typed phone number whenever it changes.",
    },
    label: {
      control: { type: "text" },
      description: "Label text shown above the control",
    },
    placeholder: {
      control: { type: "object" },
      description:
        "Placeholders: `input` (phone-number field) and `search` (search box inside the country picker popup).",
    },
    message: {
      control: { type: "text" },
      description: "Text shown below the control; styled per `state`.",
    },
    state: {
      control: { type: "select" },
      options: ["default", "success", "error"],
      description:
        'Styles `message` and the fields (default: "default"). "error" switches both fields into their error styling.',
    },
    id: {
      control: { type: "text" },
      description:
        "Base id used to derive the number input's id and the related aria ids (label, caption, listbox, options). Not generated when omitted — pass a unique value whenever more than one of these can appear on a page, or their ids will collide.",
    },
    required: {
      control: { type: "boolean" },
      description:
        "Marks the field as required and shows a required indicator on the label",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Disables both the country picker and the number field",
    },
    ariaLabels: {
      control: { type: "object" },
      description:
        "Accessible labels: `input` (phone-number field, falls back to `label`), `countryPicker` (trigger button and its popup panel), and `selectedCountry` (announced fragment for the currently selected country).",
    },
    noResultsText: {
      control: { type: "text" },
      description: "Text shown when a country search has no matches",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * ContactNumberInput is fully controlled, so Default wires unicode and
 * phoneNumber back from the granular callbacks itself — that's what
 * makes picking a country or typing a number actually show up while
 * browsing this story. There's no combined onChange.
 *
 * `unicode` is matched against each option's flag emoji, not its name — so
 * it must be fed back from onUnicodeChange to keep `unicode` (and so the
 * trigger) in sync.
 *
 * A "default value" isn't something the component provides on its own —
 * since it has no internal state, the parent's initial state IS the
 * default. Here that's `args.unicode ?? "🇱🇰"`: whatever the parent
 * seeds its own useState with is what the field starts showing.
 */
export const Default: Story = {
  render: function DefaultStory(args) {
    const [unicode, setUnicode] = useState(args.unicode ?? "🇱🇰");
    const [phoneNumber, setPhoneNumber] = useState(args.phoneNumber);

    return (
      <ContactNumberInput
        {...args}
        unicode={unicode}
        phoneNumber={phoneNumber}
        onUnicodeChange={setUnicode}
        onPhoneNumberChange={setPhoneNumber}
      />
    );
  },
};

/**
 * Focusing the number field moves it into its pressed state. The country
 * trigger stays neutral: only the number input reacts to focus.
 */
export const Pressed: Story = {
  parameters: {
    // Autodocs never runs play functions (`docs.autoplay` defaults to false),
    // and every inline story on the page shares one focus, so this renders in
    // its own frame — otherwise the docs page shows a plain default control.
    docs: { story: { inline: false, height: "160px" } },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByLabelText("Contact no"));
  },
};

export const Filled: Story = {
  args: { phoneNumber: "771234567" },
};

export const Required: Story = {
  args: { required: true },
};

export const Disabled: Story = {
  args: { disabled: true, phoneNumber: "771234567" },
};

export const Error: Story = {
  args: {
    phoneNumber: "07712345678",
    message: "Enter a valid phone number",
    state: "error",
  },
};

/**
 * The open country panel. Both boxes stay neutral while the panel is over
 * them; focus sits in the search box instead.
 */
export const Expanded: Story = {
  parameters: {
    // Same reason as Pressed, plus the panel closes on any outside click, so
    // a neighbouring inline story would dismiss it. `padded` keeps the control
    // at the top of the frame so the panel has room to open downwards —
    // `centered` would float it mid-frame and the panel would fall off the
    // bottom edge.
    layout: "padded",
    docs: { story: { inline: false, height: "420px" } },
  },
  // `padded` makes #storybook-root full-width, and this component's root is
  // `w-full`, so without a wrapper the number field stretches the whole frame
  // and this story reads wider than every other one.
  decorators: [
    (Story) => (
      <div className="w-[321px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: /Country code/ });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
};
