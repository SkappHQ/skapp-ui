const ANCHOR_GAP = 4;

const VIEWPORT_PADDING = 8;

const MIN_POPUP_HEIGHT = 120;

export const positionPopup = (
  anchorRect: DOMRect,
  popup: HTMLElement,
): void => {
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const scrollable = popup.firstElementChild as HTMLElement | null;

  if (scrollable) {
    scrollable.style.maxHeight = "";
  }
  popup.style.maxWidth = `${viewportWidth - VIEWPORT_PADDING * 2}px`;
  const { width, height } = popup.getBoundingClientRect();

  const spaceBelow =
    viewportHeight - anchorRect.bottom - ANCHOR_GAP - VIEWPORT_PADDING;
  const spaceAbove = anchorRect.top - ANCHOR_GAP - VIEWPORT_PADDING;
  const placeAbove = height > spaceBelow && spaceAbove > spaceBelow;

  const availableHeight = Math.max(
    placeAbove ? spaceAbove : spaceBelow,
    MIN_POPUP_HEIGHT,
  );
  if (scrollable && height > availableHeight) {
    scrollable.style.maxHeight = `${availableHeight}px`;
  }

  const popupHeight = Math.min(height, availableHeight);
  const top = placeAbove
    ? anchorRect.top - ANCHOR_GAP - popupHeight
    : anchorRect.bottom + ANCHOR_GAP;

  const left = Math.max(
    Math.min(anchorRect.left, viewportWidth - VIEWPORT_PADDING - width),
    VIEWPORT_PADDING,
  );

  Object.assign(popup.style, {
    top: `${clampToViewport(top, popupHeight, viewportHeight)}px`,
    left: `${left}px`,
    visibility: "visible",
  });
};

const clampToViewport = (
  top: number,
  popupHeight: number,
  viewportHeight: number,
): number =>
  Math.max(
    Math.min(top, viewportHeight - VIEWPORT_PADDING - popupHeight),
    VIEWPORT_PADDING,
  );

export const observePopupPosition = (update: () => void): (() => void) => {
  window.addEventListener("scroll", update, true);
  window.addEventListener("resize", update);

  return () => {
    window.removeEventListener("scroll", update, true);
    window.removeEventListener("resize", update);
  };
};
