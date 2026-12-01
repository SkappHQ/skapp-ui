import React, { FC, useEffect, useRef } from "react";

export interface ColorSwatch {
  name: string;
  hex: string;
}

interface ColorPickerProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onPick: (hex: string | null) => void;
  swatches?: ColorSwatch[];
}

const SWATCHES_PER_ROW = 6;

const getSwatchId = (index: number) => `color-picker-swatch-${index}`;

const focusSwatch = (index: number) => {
  document.getElementById(getSwatchId(index))?.focus();
};

const DEFAULT_SWATCHES: ColorSwatch[] = [
  // First row
  { name: "Black", hex: "#404040" }, // neutral-700
  { name: "Blue", hex: "#0369a1" }, // sky-700
  { name: "Green", hex: "#15803d" }, // green-700
  { name: "Yellow", hex: "#a16207" }, // amber-700
  { name: "Red", hex: "#b91c1c" }, // red-700
  { name: "Purple", hex: "#7c3aed" }, // purple-700
  // Second row
  { name: "Gray", hex: "#6b7280" }, // neutral-500
  { name: "Light Blue", hex: "#0ea5e9" }, // sky-500
  { name: "Light Green", hex: "#22c55e" }, // green-500
  { name: "Orange", hex: "#f59e0b" }, // amber-500
  { name: "Light Red", hex: "#ef4444" }, // red-500
  { name: "Light Purple", hex: "#8b5cf6" }, // purple-500
];

const ColorPickerPopover: FC<ColorPickerProps> = ({
  open,
  anchorEl,
  onClose,
  onPick,
  swatches = DEFAULT_SWATCHES,
}) => {
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!popRef.current?.contains(t) && !anchorEl?.contains(t)) onClose();
    };
    document.addEventListener("mousedown", onDocClick);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
    };
  }, [open, anchorEl, onClose]);

  useEffect(() => {
    if (!open) return;
    focusSwatch(0);
  }, [open]);

  const closeAndReturnFocus = () => {
    onClose();
    anchorEl?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const currentIndex = swatches.findIndex(
      (_, index) => document.activeElement?.id === getSwatchId(index),
    );
    const lastIndex = swatches.length - 1;

    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        focusSwatch(currentIndex >= lastIndex ? 0 : currentIndex + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusSwatch(currentIndex <= 0 ? lastIndex : currentIndex - 1);
        break;
      case "ArrowDown":
        event.preventDefault();
        if (currentIndex + SWATCHES_PER_ROW <= lastIndex) {
          focusSwatch(currentIndex + SWATCHES_PER_ROW);
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (currentIndex - SWATCHES_PER_ROW >= 0) {
          focusSwatch(currentIndex - SWATCHES_PER_ROW);
        }
        break;
      case "Home":
        event.preventDefault();
        focusSwatch(0);
        break;
      case "End":
        event.preventDefault();
        focusSwatch(lastIndex);
        break;
      case "Escape":
        event.preventDefault();
        closeAndReturnFocus();
        break;
      case "Tab":
        if (
          (event.shiftKey && currentIndex === 0) ||
          (!event.shiftKey && currentIndex === lastIndex)
        ) {
          event.preventDefault();
          closeAndReturnFocus();
        }
        break;
    }
  };

  if (!open) return null;

  return (
    <div
      ref={popRef}
      className="flex flex-col items-start justify-center gap-3 rounded-lg bg-white px-3 py-2.5 shadow-[0px_3px_8px_0px_rgba(0,0,0,0.24)]"
      role="dialog"
      onKeyDown={handleKeyDown}
    >
      <div className="flex w-full flex-col items-start justify-start gap-3">
        <div className="flex w-full items-center justify-start gap-2.5">
          {swatches.slice(0, SWATCHES_PER_ROW).map(({ name, hex }, index) => (
            <button
              key={hex}
              id={getSwatchId(index)}
              type="button"
              className="size-7 rounded-full border border-gray-200 transition-all duration-200 hover:scale-110 hover:shadow-lg focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:outline-none"
              style={{ backgroundColor: hex }}
              onClick={() => onPick(hex)}
              aria-label={`Pick ${name}`}
              title={name}
            />
          ))}
        </div>
        <div className="flex w-full items-center justify-start gap-2.5">
          {swatches
            .slice(SWATCHES_PER_ROW, SWATCHES_PER_ROW * 2)
            .map(({ name, hex }, index) => (
              <button
                key={hex}
                id={getSwatchId(SWATCHES_PER_ROW + index)}
                type="button"
                className="size-7 rounded-full border border-gray-200 transition-all duration-200 hover:scale-110 hover:shadow-lg focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:outline-none"
                style={{ backgroundColor: hex }}
                onClick={() => onPick(hex)}
                aria-label={`Pick ${name}`}
                title={name}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default ColorPickerPopover;
