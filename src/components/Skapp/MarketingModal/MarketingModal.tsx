import React, { useEffect, useRef, useState } from "react";
import BasicModal, {
  DEFAULT_OVERLAY_Z_INDEX,
  DialogRole,
  ZIndex,
} from "../../atoms/BasicModal/BasicModal";
import { Badge } from "../../atoms/Badge";
import { ButtonV2, ButtonV2Props } from "../../atoms/ButtonV2";
import { IconButton } from "../../atoms/IconButton";
import { CloseIcon, EastArrowIcon } from "../../../icons";

type MarketingModalSize = "small" | "large";

/**
 * Where the stage (animation or image) sits.
 * - `topStage`: stage above the caption (small and large)
 * - `sideStage`: stage beside the caption (large only)
 * - `fullBleedStage`: stage fills the modal, caption on a dark gradient (large only).
 *   The close button is black with no background, so the stage needs a light top-right corner
 * - `textOnly`: no stage (small only)
 *
 * A slide without a `stage` always renders the text-only layout.
 */
type MarketingModalVariant =
  | "topStage"
  | "sideStage"
  | "fullBleedStage"
  | "textOnly";

interface MarketingModalBullet {
  /** Stable id, used as the bullet's React key. */
  id: string;
  text: string;
}

interface MarketingModalSlide {
  /** Stable id, used as the slide's React key. */
  id: string;
  /** Animation or image shown in the stage. Ignored by the `textOnly` variant. */
  stage?: React.ReactNode;
  tag?: string;
  title: string;
  body: React.ReactNode;
  /** Optional key benefits listed under the body. */
  bullets?: MarketingModalBullet[];
}

/** Every user-facing string. The consumer passes them, translated. */
interface MarketingModalLabels {
  next: string;
  close: string;
  /** Accessible name of the pagination dots group. */
  slides: string;
  /** Accessible name of one pagination dot (1-based slide number). */
  goToSlide: (slideNumber: number, slideTitle: string) => string;
}

/** Text colour classes for the caption title and body. */
interface MarketingModalCaptionText {
  title: string;
  body: string;
}

/** Layout classes for the full-bleed caption row and its text. */
interface MarketingModalFullBleedCaptionLayout {
  container: string;
  text: string;
}

/**
 * Props for MarketingModal. More than one slide switches to Carousel mode, which adds
 * pagination dots and a Next button; the last slide shows `primaryButton`, or no
 * primary button when it is omitted. `slides` must not be empty: the parent decides
 * whether to open the modal at all.
 * `secondaryButton` only renders on large single-slide modals.
 * `onSlideChange` fires when the user moves to another slide. The slide index resets
 * to 0 when the modal closes, without calling `onSlideChange`.
 * `zIndex` defaults to the shared overlay z-index; a partial override is merged.
 * `className` is appended to the default dialog classes.
 */
interface MarketingModalProps {
  isOpen: boolean;
  id: string;
  onClose: () => void;
  slides: MarketingModalSlide[];
  size?: MarketingModalSize;
  variant?: MarketingModalVariant;
  primaryButton?: ButtonV2Props;
  secondaryButton?: ButtonV2Props;
  labels: MarketingModalLabels;
  onSlideChange?: (index: number) => void;
  showCloseButton?: boolean;
  backdropVariant?: "dark" | "blur";
  zIndex?: ZIndex;
  role?: DialogRole;
  className?: string;
}

/** Dialog width per size: Large is 1150 px, Small is 553 px. */
const DIALOG_WIDTH: Record<MarketingModalSize, string> = {
  large: "w-[71.875rem]",
  small: "w-[34.5625rem]",
};

/** Top stage height per size, for one slide or a carousel. */
const TOP_STAGE_HEIGHT: Record<
  MarketingModalSize,
  Record<"single" | "carousel", string>
> = {
  large: { single: "h-[33.75rem]", carousel: "h-[31.25rem]" },
  small: { single: "h-[19.4375rem]", carousel: "h-[19.4375rem]" },
};

const CAPTION_PADDING: Record<MarketingModalSize, string> = {
  large: "px-8 py-6",
  small: "p-5",
};

/** Matches the ButtonV2 `lg` and `md` heights; update together if button sizes change. */
const CAROUSEL_FOOTER_MIN_HEIGHT: Record<MarketingModalSize, string> = {
  large: "min-h-14",
  small: "min-h-11",
};

/** Offsets are set for the close icon's cropped viewBox; update together. */
const CLOSE_BUTTON_POSITION: Record<MarketingModalSize, string> = {
  large: "top-4.5 right-4.5",
  small: "top-2.5 right-2.5",
};

/** Caption text on a light surface, or on the full-bleed scrim. */
const CAPTION_TEXT: Record<"onSurface" | "onScrim", MarketingModalCaptionText> =
  {
    onSurface: { title: "text-black", body: "text-body-text" },
    onScrim: { title: "text-white", body: "text-white" },
  };

const CAPTION_GAP: Record<"sideStage" | "default", string> = {
  sideStage: "gap-4",
  default: "gap-3",
};

/** Keeps the caption clear of the close button when it sits in the column. */
const CLOSE_BUTTON_SPACE: Record<"reserved" | "none", string> = {
  reserved: "pr-8",
  none: "",
};

const PAGINATION_DOT: Record<"active" | "inactive", string> = {
  active: "bg-primary w-5",
  inactive: "bg-secondary-accent w-2 group-hover:bg-secondary-icon",
};

const FULL_BLEED_CAPTION_PADDING = "px-8 pt-6 pb-13.5";

/** Full-bleed caption: actions sit beside the text, or below it in a carousel. */
const FULL_BLEED_CAPTION_LAYOUT: Record<
  "single" | "carousel",
  MarketingModalFullBleedCaptionLayout
> = {
  single: {
    container: "md:flex-row md:items-end",
    text: "min-w-0 md:flex-1",
  },
  carousel: { container: "", text: "" },
};

const STAGE_CONTAINER =
  "flex items-center justify-center overflow-hidden bg-pale-blue";

/** Variants that keep the close button inside the caption column. */
const VARIANTS_RESERVING_CLOSE_SPACE: MarketingModalVariant[] = [
  "textOnly",
  "sideStage",
];

const getSupportedVariant = (
  size: MarketingModalSize,
  variant: MarketingModalVariant,
): MarketingModalVariant => {
  if (
    size === "small" &&
    (variant === "sideStage" || variant === "fullBleedStage")
  ) {
    return "topStage";
  }
  if (size === "large" && variant === "textOnly") {
    return "topStage";
  }
  return variant;
};

const MarketingModal: React.FC<MarketingModalProps> = ({
  isOpen,
  id,
  onClose,
  slides,
  size = "small",
  variant = "topStage",
  primaryButton,
  secondaryButton,
  labels,
  onSlideChange,
  showCloseButton = true,
  backdropVariant = "dark",
  zIndex,
  role = "dialog",
  className,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!isOpen) setActiveIndex(0);
  }, [isOpen]);

  const isLarge = size === "large";
  const buttonSize = isLarge ? "lg" : "md";
  const isCarousel = slides.length > 1;
  const currentIndex = Math.min(activeIndex, slides.length - 1);
  const isLastSlide = currentIndex === slides.length - 1;
  const slide = slides[currentIndex];
  const layoutVariant = slide.stage
    ? getSupportedVariant(size, variant)
    : "textOnly";
  const isFullBleed = layoutVariant === "fullBleedStage";
  const captionPadding = CAPTION_PADDING[size];
  const fullBleedCaptionLayout =
    FULL_BLEED_CAPTION_LAYOUT[isCarousel ? "carousel" : "single"];
  const textColors = CAPTION_TEXT[isFullBleed ? "onScrim" : "onSurface"];
  const captionGap =
    CAPTION_GAP[layoutVariant === "sideStage" ? "sideStage" : "default"];
  const visibleSecondaryButton =
    isLarge && !isCarousel ? secondaryButton : undefined;
  const isCloseButtonVisible =
    showCloseButton || !(primaryButton || visibleSecondaryButton);
  const closeButtonSpace =
    CLOSE_BUTTON_SPACE[
      isCloseButtonVisible &&
      VARIANTS_RESERVING_CLOSE_SPACE.includes(layoutVariant)
        ? "reserved"
        : "none"
    ];

  const goToSlide = (index: number) => {
    if (index === currentIndex) return;
    setActiveIndex(index);
    onSlideChange?.(index);
  };

  const handleNextClick = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex === slides.length - 1 && !primaryButton) {
      dotRefs.current[nextIndex]?.focus();
    }
    goToSlide(nextIndex);
  };

  const arrowIcon = <EastArrowIcon color="currentColor" />;

  const getPrimaryButtonProps = (): ButtonV2Props | undefined => {
    if (isCarousel && !isLastSlide) {
      return {
        children: labels.next,
        icon: arrowIcon,
        onClick: handleNextClick,
      };
    }
    if (primaryButton) return { icon: arrowIcon, ...primaryButton };
    return undefined;
  };

  const primaryButtonProps = getPrimaryButtonProps();
  const hasActions = Boolean(primaryButtonProps || visibleSecondaryButton);

  const caption = (
    <div
      className={`flex w-full flex-col items-start ${captionGap} ${closeButtonSpace}`}
      aria-live={isCarousel ? "polite" : undefined}
    >
      {slide.tag && (
        <Badge
          size="sm"
          backgroundColor="bg-semantic-purple-background"
          textColor="text-semantic-purple-text"
          className="whitespace-nowrap"
        >
          {slide.tag}
        </Badge>
      )}
      <h1
        id={`${id}-title`}
        className={`h1 w-full leading-6 tracking-[0.07px] break-words ${textColors.title}`}
      >
        {slide.title}
      </h1>
      <div
        id={`${id}-content`}
        className={`body1 flex w-full flex-col ${captionGap} leading-normal break-words ${textColors.body}`}
      >
        <div>{slide.body}</div>
        {slide.bullets && slide.bullets.length > 0 && (
          <ul className="flex w-full flex-col gap-1">
            {slide.bullets.map((bullet) => (
              <li key={bullet.id} className="flex gap-2">
                <span aria-hidden="true">•</span>
                <span>{bullet.text}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

  // The secondary button never renders in a carousel, so with `primaryButton` set the
  // primary button stays this wrapper's only child on every slide and React keeps its DOM
  // node (and keyboard focus) when Next turns into the last slide's action. Without
  // `primaryButton`, focus moves to the active dot.
  const actions = hasActions && (
    <div className="ml-auto flex flex-wrap items-center justify-end gap-3">
      {visibleSecondaryButton && (
        <ButtonV2
          variant="tertiary"
          size={buttonSize}
          hasMinWidth={false}
          {...visibleSecondaryButton}
        />
      )}
      {primaryButtonProps && (
        <ButtonV2
          variant="primary"
          size={buttonSize}
          iconPosition="end"
          hasMinWidth={false}
          {...primaryButtonProps}
        />
      )}
    </div>
  );

  const footer = isCarousel ? (
    <div
      className={`flex w-full flex-wrap items-end gap-3 ${CAROUSEL_FOOTER_MIN_HEIGHT[size]}`}
    >
      <div className="flex" role="group" aria-label={labels.slides}>
        {slides.map((dotSlide, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={dotSlide.id}
              ref={(element) => {
                dotRefs.current[index] = element;
              }}
              type="button"
              aria-current={isActive ? "step" : undefined}
              aria-label={labels.goToSlide(index + 1, dotSlide.title)}
              onClick={() => goToSlide(index)}
              className="group flex min-h-6 min-w-6 cursor-pointer items-end justify-center focus:outline-none"
            >
              <span
                aria-hidden="true"
                className={`group-focus-visible:ring-primary-accent h-2 rounded transition-all duration-200 group-focus-visible:ring-2 ${
                  PAGINATION_DOT[isActive ? "active" : "inactive"]
                }`}
              />
            </button>
          );
        })}
      </div>
      {actions}
    </div>
  ) : (
    actions
  );

  const captionColumn = (
    <div className={`flex w-full flex-col items-start gap-3 ${captionPadding}`}>
      {caption}
      {footer}
    </div>
  );

  const renderLayout = () => {
    switch (layoutVariant) {
      case "sideStage":
        return (
          <div className="flex min-h-[37.8125rem] w-full">
            <div className="relative w-[47%] shrink-0 self-stretch">
              <div className={`absolute inset-0 ${STAGE_CONTAINER}`}>
                {slide.stage}
              </div>
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-6 self-stretch p-8">
              {caption}
              {footer}
            </div>
          </div>
        );

      case "fullBleedStage":
        return (
          <div className="relative flex h-[40.4375rem] w-full flex-col justify-end">
            <div className={`absolute inset-0 ${STAGE_CONTAINER}`}>
              {slide.stage}
            </div>
            <div
              className="to-scrim-black absolute inset-x-0 bottom-0 h-[17.5rem] bg-gradient-to-b from-transparent"
              aria-hidden="true"
            />
            <div
              className={`relative flex w-full flex-col gap-3 ${FULL_BLEED_CAPTION_PADDING} ${fullBleedCaptionLayout.container}`}
            >
              <div className={fullBleedCaptionLayout.text}>{caption}</div>
              {footer}
            </div>
          </div>
        );

      case "textOnly":
        return captionColumn;

      case "topStage":
      default:
        return (
          <>
            <div
              className={`w-full ${STAGE_CONTAINER} ${
                TOP_STAGE_HEIGHT[size][isCarousel ? "carousel" : "single"]
              }`}
            >
              {slide.stage}
            </div>
            {captionColumn}
          </>
        );
    }
  };

  return (
    <BasicModal
      isOpen={isOpen}
      id={id}
      onClose={onClose}
      backdropBlur={backdropVariant === "blur"}
      hasDescription
      role={role}
      zIndex={{ ...DEFAULT_OVERLAY_Z_INDEX, ...zIndex }}
      className={`relative flex max-h-[95vh] max-w-[95vw] flex-col overflow-x-hidden overflow-y-auto ${
        DIALOG_WIDTH[size]
      } ${className ?? ""}`}
    >
      {isCloseButtonVisible && (
        <div className={`absolute z-10 ${CLOSE_BUTTON_POSITION[size]}`}>
          <IconButton
            icon={<CloseIcon className="text-black" viewBox="4 4 16 16" />}
            shape="rounded"
            variant="no-background"
            onClick={onClose}
            aria-label={labels.close}
          />
        </div>
      )}

      {renderLayout()}
    </BasicModal>
  );
};

export default MarketingModal;
export type {
  MarketingModalBullet,
  MarketingModalLabels,
  MarketingModalProps,
  MarketingModalSize,
  MarketingModalSlide,
  MarketingModalVariant,
};
