import { Editor } from "@tiptap/react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { DropdownArrowIcon } from "../../../icons";

type VariantKey = "paragraph" | "h1" | "h2" | "h3" | "h4" | "h5";

export interface TextVariant {
  key: VariantKey;
  label: string;
  level: 0 | 1 | 2 | 3 | 4 | 5;
}

interface TextVariantPickerProps {
  editor: Editor;
  variants?: TextVariant[];
}

const DEFAULT_VARIANTS: TextVariant[] = [
  { key: "paragraph", label: "Normal text", level: 0 },
  { key: "h1", label: "Heading 1", level: 1 },
  { key: "h2", label: "Heading 2", level: 2 },
  { key: "h3", label: "Heading 3", level: 3 },
  { key: "h4", label: "Heading 4", level: 4 },
  { key: "h5", label: "Heading 5", level: 5 },
];

const previewClasses: Record<VariantKey, string> = {
  paragraph: "text-[11px] font-normal font-[var(--app-font)]",
  h1: "text-[32px] font-bold font-[var(--app-font)]",
  h2: "text-[28px] font-bold font-[var(--app-font)]",
  h3: "text-[24px] font-bold font-[var(--app-font)]",
  h4: "text-[20px] font-bold font-[var(--app-font)]",
  h5: "text-[16px] font-bold font-[var(--app-font)]",
};

const TextVariantPicker: React.FC<TextVariantPickerProps> = ({
  editor,
  variants = DEFAULT_VARIANTS,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<boolean>(false);
  const triggerId = `${editor.instanceId}-text-variant-trigger`;

  const getOptionId = (index: number) =>
    `${editor.instanceId}-text-variant-option-${index}`;

  const focusOption = (index: number) => {
    document.getElementById(getOptionId(index))?.focus();
  };

  const active = useMemo(() => {
    const headingLevel = editor.getAttributes("heading")?.level;

    if (headingLevel) {
      return (
        variants.find((variant) => variant.level === headingLevel) ||
        DEFAULT_VARIANTS[0]
      );
    }

    return DEFAULT_VARIANTS[0];
  }, [editor, editor.state, variants]);

  const applyVariant = (key: VariantKey) => {
    const variant = variants.find((v) => v.key === key);
    if (!variant) return;

    if (variant.level === 0) {
      editor.chain().focus().setNode("paragraph").run();
    } else {
      editor.chain().focus().setNode("heading", { level: variant.level }).run();
    }

    editor.commands.focus();
    setOpen(false);
  };

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    focusOption(variants.findIndex((variant) => variant.key === active.key));
  }, [open]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const currentIndex = variants.findIndex(
      (_, index) => (event.target as HTMLElement).id === getOptionId(index),
    );
    const lastIndex = variants.length - 1;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) {
          setOpen(true);
        } else {
          focusOption(currentIndex >= lastIndex ? 0 : currentIndex + 1);
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!open) {
          setOpen(true);
        } else {
          focusOption(currentIndex <= 0 ? lastIndex : currentIndex - 1);
        }
        break;
      case "Home":
        if (!open) return;
        event.preventDefault();
        focusOption(0);
        break;
      case "End":
        if (!open) return;
        event.preventDefault();
        focusOption(lastIndex);
        break;
      case "Escape":
        if (!open) return;
        event.preventDefault();
        setOpen(false);
        document.getElementById(triggerId)?.focus();
        break;
    }
  };

  const handleBlur = (event: React.FocusEvent) => {
    const nextFocused = event.relatedTarget as Node | null;
    if (nextFocused && !rootRef.current?.contains(nextFocused)) {
      setOpen(false);
    }
  };

  if (!editor) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className="relative pr-4"
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <button
        id={triggerId}
        type="button"
        onClick={() => setOpen((open) => !open)}
        className="w-[90px] truncate text-left text-[13px]"
        title="Text style"
      >
        <div className="flex w-full flex-row items-center">
          <div className="w-full items-center">{active.label}</div>
          <div
            className={`transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          >
            <DropdownArrowIcon />
          </div>
        </div>
      </button>

      {open && (
        <div
          className="absolute z-[9999] mt-1 w-[200px] rounded-lg border border-gray-200 bg-white p-2 shadow-lg"
          role="listbox"
        >
          <div className="space-y-2">
            {variants.map((variant, index) => {
              const isActive = variant.key === active.key;
              return (
                <button
                  key={variant.key}
                  id={getOptionId(index)}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => applyVariant(variant.key)}
                  className={`w-full cursor-pointer rounded px-2 py-1 text-left ${
                    isActive ? "bg-gray-200" : ""
                  }`}
                >
                  <span className={previewClasses[variant.key]}>
                    {variant.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default TextVariantPicker;
