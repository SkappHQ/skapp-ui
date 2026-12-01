const MAX_RETRIES = 3;
const BASE_DELAY_MS = 1000;

// Shared so nested containers retry a failed image once, not once per listener.
const handledErrors = new WeakSet<Event>();

// `img.src` is the resolved URL, so relative and protocol relative paths count too.
const isRetryableSource = (img: HTMLImageElement): boolean =>
  img.src.startsWith("http://") || img.src.startsWith("https://");

/**
 * Reloads images inside `root` that fail to load, up to 3 times after 1s, 2s and 4s.
 * A dropped connection to the CDN otherwise leaves a broken image until the page is reloaded.
 * The same src is set again, so the stored HTML never changes.
 */
export const attachImageLoadRetry = (root: HTMLElement): (() => void) => {
  const attempts = new WeakMap<
    HTMLImageElement,
    { src: string; count: number }
  >();
  const timers = new Set<ReturnType<typeof setTimeout>>();

  const handleError = (event: Event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || handledErrors.has(event)) return;
    handledErrors.add(event);

    const src = img.getAttribute("src") ?? "";
    if (!src || !isRetryableSource(img)) return;

    const previous = attempts.get(img);
    const count = previous?.src === src ? previous.count : 0;
    if (count >= MAX_RETRIES) return;

    attempts.set(img, { src, count: count + 1 });

    const timer = setTimeout(
      () => {
        timers.delete(timer);
        if (img.isConnected && img.getAttribute("src") === src) {
          img.src = src;
        }
      },
      BASE_DELAY_MS * 2 ** count,
    );
    timers.add(timer);
  };

  // Image error events do not bubble, so listen in the capture phase.
  root.addEventListener("error", handleError, true);

  return () => {
    root.removeEventListener("error", handleError, true);
    timers.forEach(clearTimeout);
    timers.clear();
  };
};
