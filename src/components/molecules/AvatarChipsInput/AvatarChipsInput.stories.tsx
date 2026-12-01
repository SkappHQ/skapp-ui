import React, { useState } from "react";
import { Meta, StoryObj } from "@storybook/react";
import AvatarChipsInput, { AvatarChipsInputResult } from "./AvatarChipsInput";
import { storyAvatars } from "../../../assets/stories";

const sampleImages = {
  user1: storyAvatars[0],
  user2: storyAvatars[1],
  user3: storyAvatars[2],
  user4: storyAvatars[3],
  user5: storyAvatars[4],
};

const defaultChips: AvatarChipsInputResult[] = [
  {
    type: "user",
    optionId: 1,
    chipContent: {
      label: "John Smith",
      avatarProps: {
        id: "avatar-john-smith",
        firstName: "John",
        lastName: "Smith",
      },
    },
  },
  {
    type: "user",
    optionId: 2,
    chipContent: {
      label: "Jane Doe",
      avatarProps: {
        id: "avatar-jane-doe",
        src: sampleImages.user1,
        alt: "Jane Doe",
      },
    },
  },
  {
    type: "user",
    optionId: 3,
    chipContent: {
      label: "Mike Davis",
      avatarProps: {
        id: "avatar-mike-davis",
        src: sampleImages.user5,
        alt: "Mike Davis",
      },
    },
  },
  {
    type: "user",
    optionId: 4,
    chipContent: {
      label: "Alice Johnson",
      avatarProps: {
        id: "avatar-alice-johnson",
        src: sampleImages.user2,
        alt: "Alice Johnson",
      },
    },
  },
  {
    type: "user",
    optionId: 5,
    chipContent: {
      label: "Bob Brown",
      avatarProps: {
        id: "avatar-bob-brown",
        src: sampleImages.user3,
        alt: "Bob Brown",
      },
    },
  },
  {
    type: "user",
    optionId: 6,
    chipContent: {
      label: "Charlie Green",
      avatarProps: {
        id: "avatar-charlie-green",
        src: sampleImages.user4,
        alt: "Charlie Green",
      },
    },
  },
  {
    type: "user",
    optionId: 7,
    chipContent: {
      label: "David Wilson",
      avatarProps: {
        id: "avatar-david-wilson",
        src: sampleImages.user1,
        alt: "David Wilson",
      },
    },
  },
  {
    type: "user",
    optionId: 8,
    chipContent: {
      label: "Emma Wilson",
      avatarProps: {
        id: "avatar-emma-wilson",
        src: sampleImages.user4,
        alt: "Emma Wilson",
      },
    },
  },
];

const meta: Meta<typeof AvatarChipsInput> = {
  title: "Components/Molecules/AvatarChipsInput",
  component: AvatarChipsInput,
  tags: ["autodocs"],
  argTypes: {
    showAvatars: {
      control: { type: "boolean" },
      description: "Whether to display avatars in chips and search results.",
    },
    onChipSelect: {
      action: "chip-selected",
      description: "Callback fired when a chip is selected.",
    },
    onChipRemove: {
      action: "chip-removed",
      description: "Callback fired when a chip is removed.",
    },
    tabIndex: {
      control: { type: "number" },
      description:
        "Tab order of the outer region container; pass -1 to remove it from the tab sequence.",
    },
  },
};

export default meta;

type Story = StoryObj<typeof AvatarChipsInput>;

export const Default: Story = {
  render: (args) => {
    const [selectedChips, setSelectedChips] = useState<
      AvatarChipsInputResult[]
    >(args.selectedChips || []);
    const [searchText, setSearchText] = useState("");

    const handleChipSelect = (chip: AvatarChipsInputResult) => {
      const updatedChips = [...selectedChips, chip];
      setSelectedChips(updatedChips);
      setSearchText("");
      args.onChipSelect?.(chip);
    };

    const handleChipRemove = (chip: AvatarChipsInputResult) => {
      const updatedChips = selectedChips.filter(
        (selected) => selected.chipContent.label !== chip.chipContent.label,
      );
      setSelectedChips(updatedChips);
      args.onChipRemove?.(chip);
    };

    const handleSearchTextChange = (newSearchText: string) => {
      setSearchText(newSearchText);
    };

    const filteredResults = defaultChips.filter(
      (result: AvatarChipsInputResult) =>
        result.chipContent.label
          .toLowerCase()
          .includes(searchText.toLowerCase()) &&
        !selectedChips.some(
          (selected) => selected.chipContent.label === result.chipContent.label,
        ),
    );

    return (
      <AvatarChipsInput
        {...args}
        filteredResults={filteredResults}
        selectedChips={selectedChips}
        searchText={searchText}
        onChipSelect={handleChipSelect}
        onChipRemove={handleChipRemove}
        onSearchTextChange={handleSearchTextChange}
        searchPlaceholder="Enter name or emails"
        selectedSearchPlaceholder="Enter more here"
        ariaLabelClearButton="Clear search input"
        ariaLabelSearch="Search"
        ariaLabelSearchResults="Search results"
        instructionText="When results are available, use up and down arrow keys to navigate and enter to select"
        noResultsText="No results found"
        resultsAvailableText="results available. Use up and down arrow keys to navigate."
        itemSelectedText="Item selected"
        searchClearedText="Search cleared"
        resultCountText={(current: number, total: number) =>
          `${current} of ${total}`
        }
        chipSelectedText={(label: string, count: number) =>
          `${label} selected. ${count} items selected.`
        }
        chipRemovedText={(label: string, count: number) =>
          `${label} removed from selection. ${count} items selected.`
        }
        regionAriaLabel="Avatar chip search and selection"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "The default state shows an empty search field with a search icon.",
      },
    },
  },
};

export const WithoutAvatars: Story = {
  render: (args) => {
    const [selectedChips, setSelectedChips] = useState<
      AvatarChipsInputResult[]
    >(args.selectedChips || []);
    const [searchText, setSearchText] = useState("");

    const handleChipSelect = (chip: AvatarChipsInputResult) => {
      const updatedChips = [...selectedChips, chip];
      setSelectedChips(updatedChips);
      setSearchText("");
      args.onChipSelect?.(chip);
    };

    const handleChipRemove = (chip: AvatarChipsInputResult) => {
      const updatedChips = selectedChips.filter(
        (selected) => selected.chipContent.label !== chip.chipContent.label,
      );
      setSelectedChips(updatedChips);
      args.onChipRemove?.(chip);
    };

    const handleSearchTextChange = (newSearchText: string) => {
      setSearchText(newSearchText);
    };

    const filteredResults = defaultChips.filter(
      (result: AvatarChipsInputResult) =>
        result.chipContent.label
          .toLowerCase()
          .includes(searchText.toLowerCase()) &&
        !selectedChips.some(
          (selected) => selected.chipContent.label === result.chipContent.label,
        ),
    );

    return (
      <AvatarChipsInput
        {...args}
        filteredResults={filteredResults}
        selectedChips={selectedChips}
        searchText={searchText}
        onChipSelect={handleChipSelect}
        onChipRemove={handleChipRemove}
        onSearchTextChange={handleSearchTextChange}
        showAvatars={false}
        searchPlaceholder="Enter name or emails"
        selectedSearchPlaceholder="Enter more here"
        ariaLabelClearButton="Clear search input"
        ariaLabelSearch="Search"
        ariaLabelSearchResults="Search results"
        instructionText="When results are available, use up and down arrow keys to navigate and enter to select"
        noResultsText="No results found"
        resultsAvailableText="results available. Use up and down arrow keys to navigate."
        itemSelectedText="Item selected"
        searchClearedText="Search cleared"
        resultCountText={(current: number, total: number) =>
          `${current} of ${total}`
        }
        chipSelectedText={(label: string, count: number) =>
          `${label} selected. ${count} items selected.`
        }
        chipRemovedText={(label: string, count: number) =>
          `${label} removed from selection. ${count} items selected.`
        }
        regionAriaLabel="Text-only chip search and selection"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows chips without avatars when showAvatars is set to false, displaying only text labels.",
      },
    },
  },
};

export const NotFocusableContainer: Story = {
  args: {
    selectedChips: defaultChips.slice(0, 2),
    tabIndex: -1,
    searchPlaceholder: "Enter name or emails",
    selectedSearchPlaceholder: "Enter more here",
    ariaLabelClearButton: "Clear search input",
    ariaLabelSearch: "Search",
    ariaLabelSearchResults: "Search results",
    regionAriaLabel: "Avatar chip search and selection",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Passing tabIndex={-1} removes the outer region container from the tab sequence, so pressing Tab moves focus directly to the search input instead of stopping on the wrapper first.",
      },
    },
  },
};
