import { useCallback, useRef } from "react";

import { attachImageLoadRetry } from "../utils/imageUtils";

/**
 * Returns a callback ref that retries failed images inside the referenced element.
 * A callback ref also covers elements that mount after the first render.
 */
export const useImageLoadRetry = <T extends HTMLElement = HTMLElement>(): ((
  node: T | null,
) => void) => {
  const detachRef = useRef<(() => void) | null>(null);

  return useCallback((node: T | null) => {
    detachRef.current?.();
    detachRef.current = node ? attachImageLoadRetry(node) : null;
  }, []);
};
