import React from "react";
import { Label } from "../../atoms";

export interface FilterSection {
  title: string;
  items: string[];
}

export interface SelectedFiltersDisplayProps {
  filterSections: FilterSection[];
  headerText?: string;
  noFiltersText?: string;
}

const SelectedFiltersDisplay = ({
  filterSections,
  headerText,
  noFiltersText = "No filters selected",
}: SelectedFiltersDisplayProps) => {
  const totalFilterCount = filterSections.reduce(
    (count, section) => count + section.items.length,
    0,
  );

  const renderChip = (label: string) => {
    return (
      <Label
        key={label}
        backgroundColor="bg-primary-background"
        textColor="text-primary-text"
        className="border-primary-accent h-8 min-w-0 border"
        title={label}
      >
        <span className="body3 truncate">{label}</span>
      </Label>
    );
  };

  const renderSection = (section: FilterSection) => {
    if (!section.items.length) return null;

    return (
      <div key={section.title} className="mb-4 flex flex-col gap-2">
        <p className="subtitle4 text-secondary-text">{section.title}</p>
        <div className="flex flex-row flex-wrap gap-2 space-x-1">
          {section.items.map(renderChip)}
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto px-6">
      {totalFilterCount > 0 ? (
        <>
          <p className="body2 text-secondary-text mb-4">
            {headerText || `${totalFilterCount} filter(s) selected`}
          </p>
          {filterSections.map(renderSection)}
        </>
      ) : (
        <p className="body2 text-secondary-text mb-4">{noFiltersText}</p>
      )}
    </div>
  );
};

export default SelectedFiltersDisplay;
