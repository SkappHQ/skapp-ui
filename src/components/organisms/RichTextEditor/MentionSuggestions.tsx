import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import { Avatar } from "../../atoms";

export interface MentionItem {
  id: string;
  label: string;
  avatar?: string;
  email?: string;
}

export interface MentionSuggestionsProps {
  items: MentionItem[];
  command: (item: MentionItem) => void;
  width?: string;
}

export interface MentionSuggestionsRef {
  onKeyDown: (props: { event: KeyboardEvent }) => boolean;
}

const MentionSuggestions = forwardRef<
  MentionSuggestionsRef,
  MentionSuggestionsProps
>(({ items, command, width = "w-80" }, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectItem = (index: number) => {
    const item = items[index];
    if (item) {
      command(item);
    }
  };

  const upHandler = () => {
    setSelectedIndex((selectedIndex + items.length - 1) % items.length);
  };

  const downHandler = () => {
    setSelectedIndex((selectedIndex + 1) % items.length);
  };

  const enterHandler = () => {
    selectItem(selectedIndex);
  };

  useEffect(() => {
    setSelectedIndex(0);
  }, [items]);

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: { event: KeyboardEvent }) => {
      if (event.key === "ArrowUp") {
        upHandler();
        return true;
      }

      if (event.key === "ArrowDown") {
        downHandler();
        return true;
      }

      if (event.key === "Enter") {
        enterHandler();
        return true;
      }

      return false;
    },
  }));

  return (
    <div
      className={`border-secondary-accent max-h-60 overflow-y-auto rounded-lg border bg-white p-1 shadow-lg ${width}`}
    >
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
            index === selectedIndex
              ? "bg-primary-background text-primary-text"
              : "text-secondary-text hover:bg-tertiary-background"
          }`}
          onClick={() => selectItem(index)}
        >
          <div className="flex items-center gap-3">
            <Avatar
              id={`mention-avatar-${item.id}`}
              src={item.avatar}
              firstName={item.label.split(" ")[0]}
              lastName={item.label.split(" ")[1]}
              size="sm"
            />
            <span className="text-primary-text font-medium">{item.label}</span>
          </div>
        </button>
      ))}
    </div>
  );
});

MentionSuggestions.displayName = "MentionSuggestions";

export default MentionSuggestions;
