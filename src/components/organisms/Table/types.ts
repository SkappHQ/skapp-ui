import React from "react";
import { ButtonV2Props } from "../../atoms/ButtonV2";

export type EmptyStateType = "no-data" | "no-search-results";

export interface TableColumn<T> {
  key: string;
  header: React.ReactNode;
  width?: string; // e.g., '25%'
  className?: string;
  render?: (value: T[keyof T], row: T, index: number) => React.ReactNode;
  columnAriaLabel?: string;
  getCellAriaLabel?: (value: T[keyof T], row: T, index: number) => string;
}

export interface TableRowType {
  id: string | number;
  [key: string]: unknown;
}

export interface EmptyStateConfig {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonIcon?: React.ReactElement;
  onButtonClick?: () => void;
  buttonVariant?: ButtonV2Props["variant"];
}

export enum TableVariant {
  DEFAULT,
  CARD 
}
