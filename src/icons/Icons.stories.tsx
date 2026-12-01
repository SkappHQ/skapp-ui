import React, { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import * as Icons from "./index";

/**
 * A living palette of every icon exported from `src/icons`.
 *
 * Because the grid is driven by `import * as Icons`, any icon added to
 * `src/icons/index.ts` automatically shows up here — no need to touch this file.
 *
 * Icons in this set paint in different ways: some use `currentColor`, others have
 * hardcoded fills (white, brand colors, etc.). So a single tile background can
 * never show all of them. Each icon is therefore rendered on BOTH a light and a
 * dark cell — every icon stays visible on at least one side regardless of how it
 * paints. For `currentColor` icons the light cell forces a dark color and the
 * dark cell a light color, so those show clearly on both.
 */

type IconComponent = React.ComponentType;

const iconEntries = Object.entries(Icons)
  .filter(([, value]) => typeof value === "function")
  .sort(([a], [b]) => a.localeCompare(b)) as Array<[string, IconComponent]>;

interface PaletteProps {
  size: number;
}

const LIGHT_BG = "#f3f4f6";
const LIGHT_FG = "#111827";
const DARK_BG = "#1f2937";
const DARK_FG = "#f9fafb";

const IconPalette = ({ size }: PaletteProps) => {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return iconEntries;
    return iconEntries.filter(([name]) => name.toLowerCase().includes(q));
  }, [query]);

  const handleCopy = (name: string) => {
    navigator.clipboard?.writeText(name).then(
      () => {
        setCopied(name);
        window.setTimeout(() => setCopied(null), 1200);
      },
      () => setCopied(null)
    );
  };

  const cellStyle = (bg: string, fg: string): React.CSSProperties => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    height: size + 24,
    background: bg,
    color: fg,
  });

  const iconBox: React.CSSProperties = {
    display: "inline-flex",
    width: size,
    height: size,
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <div
      style={{
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        color: "#111827",
        padding: 16,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 20,
        }}
      >
        <input
          type="text"
          placeholder="Search icons…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            flex: "1 1 240px",
            padding: "8px 12px",
            border: "1px solid #d1d5db",
            borderRadius: 8,
            fontSize: 14,
            outline: "none",
          }}
        />
        <span style={{ fontSize: 13, color: "#6b7280", whiteSpace: "nowrap" }}>
          {filtered.length} / {iconEntries.length} icons
        </span>
      </div>

      {filtered.length === 0 ? (
        <p style={{ color: "#6b7280", fontSize: 14 }}>
          No icons match “{query}”.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: 12,
          }}
        >
          {filtered.map(([name, Icon]) => {
            const isCopied = copied === name;
            return (
              <button
                key={name}
                type="button"
                title={`Click to copy “${name}”`}
                onClick={() => handleCopy(name)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "stretch",
                  gap: 8,
                  padding: 8,
                  border: `1px solid ${isCopied ? "#3b82f6" : "#e5e7eb"}`,
                  borderRadius: 10,
                  background: "#ffffff",
                  cursor: "pointer",
                  transition: "border-color 120ms ease",
                }}
              >
                {/* Split light / dark preview so any icon color stays visible */}
                <div
                  style={{
                    display: "flex",
                    overflow: "hidden",
                    borderRadius: 8,
                    border: "1px solid #e5e7eb",
                  }}
                >
                  <div style={cellStyle(LIGHT_BG, LIGHT_FG)}>
                    <span style={iconBox}>
                      <Icon />
                    </span>
                  </div>
                  <div style={cellStyle(DARK_BG, DARK_FG)}>
                    <span style={iconBox}>
                      <Icon />
                    </span>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 11,
                    lineHeight: 1.3,
                    color: isCopied ? "#3b82f6" : "#374151",
                    textAlign: "center",
                    wordBreak: "break-word",
                    fontWeight: isCopied ? 600 : 400,
                  }}
                >
                  {isCopied ? "Copied!" : name}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

const meta: Meta<PaletteProps> = {
  title: "Icons",
  component: IconPalette,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Every icon exported from `src/icons`, each shown on a split light/dark tile so white, dark, and colored icons all stay visible. Click any icon to copy its export name.",
      },
    },
  },
  argTypes: {
    size: {
      control: { type: "range", min: 16, max: 64, step: 4 },
      description: "Bounding size (px) for each rendered icon.",
    },
  },
  args: {
    size: 24,
  },
};

export default meta;

type Story = StoryObj<PaletteProps>;

/** The full palette — every icon on a split light/dark tile. */
export const AllIcons: Story = {};
