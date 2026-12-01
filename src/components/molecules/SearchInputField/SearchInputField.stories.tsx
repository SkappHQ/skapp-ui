import React, { useState } from "react";
import { Meta, StoryObj } from "@storybook/react";
import SearchInputField from "./SearchInputField";
import { AvatarChip } from "../AvatarChip";
import { storyAvatars } from "../../../assets/stories";

interface SimpleItem {
  id: number;
  name: string;
}

const simpleItems: SimpleItem[] = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Banana" },
  { id: 3, name: "Orange" },
  { id: 4, name: "Mango" },
  { id: 5, name: "Pineapple" },
];

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string;
}

const users: User[] = [
  {
    id: "1",
    firstName: "John",
    lastName: "Smith",
    email: "john@example.com",
  },
  {
    id: "2",
    firstName: "Jane",
    lastName: "Doe",
    email: "jane@example.com",
    avatarUrl: storyAvatars[0],
  },
];

const meta: Meta<typeof SearchInputField> = {
  title: "Components/Molecules/SearchInputField",
  component: SearchInputField,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof SearchInputField>;

export const SimpleList: Story = {
  render: () => {
    const [searchText, setSearchText] = useState("");
    const [selectedItem, setSelectedItem] = useState<SimpleItem | null>(null);
    const filteredItems = simpleItems.filter((item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase()),
    );
    const handleItemClick = (item: SimpleItem | null) => {
      setSearchText(item?.name || "");
      setSelectedItem(item);
    };

    return (
      <>
        <div className="mb-2">
          {selectedItem && <span>Selected Item: {selectedItem.name}</span>}
        </div>
        <SearchInputField<SimpleItem>
          searchText={searchText}
          onSearchTextChange={setSearchText}
          filteredResults={filteredItems}
          onItemSelect={handleItemClick}
          placeholder="Search fruits..."
          renderItem={(item) => (
            <div className="text-gray-900">{item.name}</div>
          )}
          selectedItemText={selectedItem?.name || ""}
        />
      </>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "A simple dropdown with text items.",
      },
    },
  },
};

export const WithAvatars: Story = {
  render: () => {
    const [searchText, setSearchText] = useState("");
    const [selectedItem, setSelectedItem] = useState<User | null>(null);
    const filteredUsers = users.filter(
      (user) =>
        user.firstName.toLowerCase().includes(searchText.toLowerCase()) ||
        user.lastName.toLowerCase().includes(searchText.toLowerCase()) ||
        user.email.toLowerCase().includes(searchText.toLowerCase()),
    );
    const handleItemClick = (item: User | null) => {
      setSearchText(item?.firstName || "");
      setSelectedItem(item);
    };

    return (
      <SearchInputField<User>
        searchText={searchText}
        filteredResults={filteredUsers}
        onSearchTextChange={setSearchText}
        onItemSelect={handleItemClick}
        placeholder="Search users..."
        renderItem={(user) => (
          <AvatarChip
            label={`${user.firstName} ${user.lastName}`}
            avatarProps={{
              id: user.id,
              firstName: user.firstName,
              lastName: user.lastName,
              src: user.avatarUrl,
            }}
            showActionButton={false}
          />
        )}
        selectedItemText={selectedItem ? selectedItem.firstName : ""}
        listboxId="avatar-search-results"
        inputId="avatar-search-input"
        descriptionId="avatar-search-description"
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
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: "A dropdown with avatar chips for each item.",
      },
    },
  },
};

export const DynamicListHeight: Story = {
  render: () => {
    const [searchText, setSearchText] = useState("");
    const [selectedItem, setSelectedItem] = useState<SimpleItem | null>(null);
    const filteredItems = simpleItems.filter((item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase()),
    );
    const handleItemClick = (item: SimpleItem | null) => {
      setSearchText(item?.name || "");
      setSelectedItem(item);
    };

    return (
      <>
        <div className="mb-2">
          {selectedItem && <span>Selected Item: {selectedItem.name}</span>}
        </div>
        <SearchInputField<SimpleItem>
          searchText={searchText}
          onSearchTextChange={setSearchText}
          filteredResults={filteredItems}
          onItemSelect={handleItemClick}
          placeholder="Search fruits..."
          renderItem={(item) => (
            <div className="text-gray-900">{item.name}</div>
          )}
          selectedItemText={selectedItem?.name || ""}
          resultPopoverMaxHeight={10}
        />
      </>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "A dropdown with a maximum height of 10vh.",
      },
    },
  },
};
