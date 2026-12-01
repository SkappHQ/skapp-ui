import React, {
  useState,
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useCallback,
} from "react";

const MIN_CROP_SIZE = 50;
const HANDLE_SIZE = 8;
const CANVAS_MAX_HEIGHT = 300;
const DEFAULT_CROP_RATIO = 0.6;
const DEFAULT_MAX_CROP_SIZE = 200;

interface CropRectangle {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface CanvasBounds {
  width: number;
  height: number;
}

type ResizeHandle = "nw" | "ne" | "sw" | "se" | null;

interface AriaLabels {
  instruction?: string;
  topLeftHandle?: string;
  topRightHandle?: string;
  bottomLeftHandle?: string;
  bottomRightHandle?: string;
  submitButton?: string;
  closeButton?: string;
  imageCroppingArea?: string;
}

const validateCropBounds = (
  cropRect: CropRectangle,
  canvasBounds: CanvasBounds,
): CropRectangle => {
  let validatedRect = { ...cropRect };

  validatedRect.width = Math.max(MIN_CROP_SIZE, validatedRect.width);
  validatedRect.height = Math.max(MIN_CROP_SIZE, validatedRect.height);

  validatedRect.x = Math.max(
    0,
    Math.min(validatedRect.x, canvasBounds.width - validatedRect.width),
  );
  validatedRect.y = Math.max(
    0,
    Math.min(validatedRect.y, canvasBounds.height - validatedRect.height),
  );

  if (validatedRect.x + validatedRect.width > canvasBounds.width) {
    validatedRect.width = canvasBounds.width - validatedRect.x;
  }
  if (validatedRect.y + validatedRect.height > canvasBounds.height) {
    validatedRect.height = canvasBounds.height - validatedRect.y;
  }

  return validatedRect;
};

const calculateCornerResize = (
  corner: ResizeHandle,
  mouseX: number,
  mouseY: number,
  currentCrop: CropRectangle,
  canvasBounds: CanvasBounds,
): CropRectangle => {
  let newRect = { ...currentCrop };

  switch (corner) {
    case "nw":
      newRect.x = Math.max(0, mouseX);
      newRect.y = Math.max(0, mouseY);
      newRect.width = currentCrop.x + currentCrop.width - newRect.x;
      newRect.height = currentCrop.y + currentCrop.height - newRect.y;
      break;

    case "ne":
      const maxNeY = currentCrop.y + currentCrop.height - MIN_CROP_SIZE;
      newRect.y = Math.max(0, Math.min(mouseY, maxNeY));
      newRect.width = Math.max(MIN_CROP_SIZE, mouseX - currentCrop.x);
      newRect.height = currentCrop.y + currentCrop.height - newRect.y;
      break;

    case "sw":
      const maxSwX = currentCrop.x + currentCrop.width - MIN_CROP_SIZE;
      newRect.x = Math.max(0, Math.min(mouseX, maxSwX));
      newRect.width = currentCrop.x + currentCrop.width - newRect.x;
      newRect.height = Math.max(MIN_CROP_SIZE, mouseY - currentCrop.y);
      break;

    case "se":
      newRect.width = Math.max(MIN_CROP_SIZE, mouseX - currentCrop.x);
      newRect.height = Math.max(MIN_CROP_SIZE, mouseY - currentCrop.y);
      break;
  }

  return validateCropBounds(newRect, canvasBounds);
};

const isValidImageSource = (src: string): boolean => {
  try {
    // Allow data URLs for images
    if (src.startsWith("data:image/")) {
      return true;
    }

    const url = new URL(src, window.location.href);
    // Only allow data URLs and same-origin URLs
    return url.protocol === "data:" || url.origin === window.location.origin;
  } catch {
    // If URL parsing fails, only allow data URLs
    return src.startsWith("data:image/");
  }
};

export interface ImageEditorProps {
  image: string | null;
  onCropComplete: (croppedImageData: Blob) => void;
  onImageError?: (error: boolean) => void;
  ariaLabels?: AriaLabels;
}

export type EditFunctions = {
  crop: () => void;
  flip: () => void;
  rotate: () => void;
  changeImage: () => void;
};

const ImageEditor = forwardRef<EditFunctions, ImageEditorProps>(
  ({ image, onCropComplete, onImageError, ariaLabels }, ref) => {
    const [cropRect, setCropRect] = useState<CropRectangle>({
      x: 50,
      y: 50,
      width: 200,
      height: 200,
    });
    const [cropPercentage, setCropPercentage] = useState({
      x: 0,
      y: 0,
      width: 0,
      height: 0,
    });
    const [dragging, setDragging] = useState<{
      isDragging: boolean;
      offsetX: number;
      offsetY: number;
    }>({
      isDragging: false,
      offsetX: 0,
      offsetY: 0,
    });
    const [isResizing, setIsResizing] = useState<ResizeHandle>(null);
    const [rotation, setRotation] = useState(0);
    const [flipHorizontal, setFlipHorizontal] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const imageRef = useRef<HTMLImageElement | null>(null);

    const [focusedHandle, setFocusedHandle] = useState<number>(-1); // -1: none, 0-3: corners, 4: submit
    const [keyboardMode, setKeyboardMode] = useState(false);

    const [initialLoad, setInitialLoad] = useState(true);

    const KEYBOARD_STEP_LARGE = 10;
    const KEYBOARD_STEP_SMALL = 1;

    useEffect(() => {
      if (image) {
        // Reset transformations for new image
        setRotation(0);
        setFlipHorizontal(false);
        setInitialLoad(true);

        // Reset crop rectangle to default
        setCropRect({
          x: 50,
          y: 50,
          width: 200,
          height: 200,
        });

        // Reset interaction states
        setDragging({
          isDragging: false,
          offsetX: 0,
          offsetY: 0,
        });
        setIsResizing(null);
        setFocusedHandle(-1);
        setKeyboardMode(false);
      }
    }, [image]);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (canvas && canvas.width > 0 && canvas.height > 0) {
        setCropPercentage({
          x: cropRect.x / canvas.width,
          y: cropRect.y / canvas.height,
          width: cropRect.width / canvas.width,
          height: cropRect.height / canvas.height,
        });
      }
    }, [cropRect]);

    const rotate = () => {
      setRotation((prev) => (prev + 90) % 360);
    };
    const flip = () => {
      setFlipHorizontal((prev) => !prev);
    };

    const changeImage = () => {
      fileInputRef.current?.click();
    };

    const drawCanvas = useCallback(() => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");

      if (!canvas || !ctx || !image) return;

      if (!isValidImageSource(image)) {
        if (onImageError) {
          onImageError(true);
        }
        return;
      }

      const img = new Image();
      img.onload = () => {
        const container = containerRef.current;
        if (!container) return;

        const containerRect = container.getBoundingClientRect();
        const maxWidth = containerRect.width;
        const maxHeight = CANVAS_MAX_HEIGHT;

        const scaleX = maxWidth / img.width;
        const scaleY = maxHeight / img.height;
        const scale = Math.min(scaleX, scaleY);

        const scaledWidth = img.width * scale;
        const scaledHeight = img.height * scale;
        canvas.width = scaledWidth;
        canvas.height = scaledHeight;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();

        ctx.translate(canvas.width / 2, canvas.height / 2);

        if (flipHorizontal) {
          ctx.scale(-1, 1);
        }

        ctx.rotate((rotation * Math.PI) / 180);
        ctx.translate(-canvas.width / 2, -canvas.height / 2);
        ctx.drawImage(img, 0, 0, scaledWidth, scaledHeight);
        ctx.restore();

        imageRef.current = img;

        if (onImageError) {
          onImageError(false);
        }

        if (initialLoad) {
          const cropWidth = Math.min(
            scaledWidth * DEFAULT_CROP_RATIO,
            DEFAULT_MAX_CROP_SIZE,
          );
          const cropHeight = Math.min(
            scaledHeight * DEFAULT_CROP_RATIO,
            DEFAULT_MAX_CROP_SIZE,
          );

          setCropRect({
            x: (canvas.width - cropWidth) / 2,
            y: (canvas.height - cropHeight) / 2,
            width: cropWidth,
            height: cropHeight,
          });
          setInitialLoad(false);
        } else {
          // Preserve crop proportions on rotation/flip
          const newCropRect = {
            x: cropPercentage.x * canvas.width,
            y: cropPercentage.y * canvas.height,
            width: cropPercentage.width * canvas.width,
            height: cropPercentage.height * canvas.height,
          };

          // Validate and update crop rectangle
          const canvasBounds = { width: canvas.width, height: canvas.height };
          const validatedRect = validateCropBounds(newCropRect, canvasBounds);
          setCropRect(validatedRect);
        }
      };
      img.onerror = () => {
        if (onImageError) {
          onImageError(true);
        }
      };
      img.src = image;
    }, [image, rotation, flipHorizontal, onImageError, initialLoad]);

    useEffect(() => {
      if (image) {
        drawCanvas();
      }
    }, [rotation, flipHorizontal, image, drawCanvas]);

    const crop = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = cropRect.width;
      tempCanvas.height = cropRect.height;
      const tempCtx = tempCanvas.getContext("2d");

      if (!tempCtx) return;

      tempCtx.drawImage(
        canvas,
        cropRect.x,
        cropRect.y,
        cropRect.width,
        cropRect.height,
        0,
        0,
        cropRect.width,
        cropRect.height,
      );

      tempCanvas.toBlob((blob) => {
        if (blob) {
          onCropComplete(blob);
        }

        tempCanvas.remove();
      }, "image/png");
    };

    useImperativeHandle(ref, () => ({
      rotate,
      crop,
      flip,
      changeImage,
    }));

    const handleMouseMove = (e: React.MouseEvent) => {
      if (!dragging.isDragging && !isResizing) return;

      const canvas = canvasRef.current;
      const container = containerRef.current;

      if (!canvas || !container) return;

      // Get canvas bounds (it's centered within the container)
      const canvasRect = canvas.getBoundingClientRect();

      // Calculate mouse position relative to the canvas, not the container
      const x = e.clientX - canvasRect.left;
      const y = e.clientY - canvasRect.top;

      const canvasBounds = { width: canvas.width, height: canvas.height };

      if (dragging.isDragging) {
        const newRect = {
          ...cropRect,
          x: x - dragging.offsetX,
          y: y - dragging.offsetY,
        };
        const validatedRect = validateCropBounds(newRect, canvasBounds);
        setCropRect(validatedRect);
      } else if (isResizing) {
        const newRect = calculateCornerResize(
          isResizing,
          x,
          y,
          cropRect,
          canvasBounds,
        );
        setCropRect(newRect);
      }
    };

    const handleMouseDown = (e: React.MouseEvent, corner?: ResizeHandle) => {
      e.preventDefault();
      e.stopPropagation();

      const canvas = canvasRef.current;
      if (!canvas) return;

      // Get canvas bounds instead of container bounds
      const canvasRect = canvas.getBoundingClientRect();
      const x = e.clientX - canvasRect.left;
      const y = e.clientY - canvasRect.top;

      if (corner) {
        setIsResizing(corner);
      } else {
        setDragging({
          isDragging: true,
          offsetX: x - cropRect.x,
          offsetY: y - cropRect.y,
        });
      }
    };

    const handleMouseUp = () => {
      setDragging({ isDragging: false, offsetX: 0, offsetY: 0 });
      setIsResizing(null);
    };

    if (!image) {
      return null;
    }

    const CORNER_HANDLES: ResizeHandle[] = ["nw", "ne", "sw", "se"];

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (!keyboardMode) return;

      const step = e.shiftKey ? KEYBOARD_STEP_LARGE : KEYBOARD_STEP_SMALL;

      switch (e.key) {
        case "ArrowUp":
          e.preventDefault();
          if (focusedHandle >= 0 && focusedHandle < 4) {
            moveCropRect(0, -step);
          }
          break;
        case "ArrowDown":
          e.preventDefault();
          if (focusedHandle >= 0 && focusedHandle < 4) {
            moveCropRect(0, step);
          }
          break;
        case "ArrowLeft":
          e.preventDefault();
          if (focusedHandle >= 0 && focusedHandle < 4) {
            moveCropRect(-step, 0);
          }
          break;
        case "ArrowRight":
          e.preventDefault();
          if (focusedHandle >= 0 && focusedHandle < 4) {
            moveCropRect(step, 0);
          }
          break;
        case "Tab":
          e.preventDefault();
          moveToNextHandle();
          break;
        case "Enter":
          e.preventDefault();
          if (focusedHandle >= 0 && focusedHandle < 4) {
            setKeyboardMode(true);
          }
          break;
        case "Escape":
          e.preventDefault();
          setKeyboardMode(false);
          setFocusedHandle(-1);

          containerRef.current?.focus();
          break;
      }
    };

    // Add movement function
    const moveCropRect = (deltaX: number, deltaY: number) => {
      if (focusedHandle < 0 || focusedHandle > 3) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const canvasBounds = { width: canvas.width, height: canvas.height };
      let newRect = { ...cropRect };
      const corner = CORNER_HANDLES[focusedHandle];

      switch (corner) {
        case "nw":
          newRect.x = Math.max(
            0,
            Math.min(
              cropRect.x + deltaX,
              cropRect.x + cropRect.width - MIN_CROP_SIZE,
            ),
          );
          newRect.y = Math.max(
            0,
            Math.min(
              cropRect.y + deltaY,
              cropRect.y + cropRect.height - MIN_CROP_SIZE,
            ),
          );
          newRect.width = cropRect.x + cropRect.width - newRect.x;
          newRect.height = cropRect.y + cropRect.height - newRect.y;
          break;
        case "ne":
          newRect.y = Math.max(
            0,
            Math.min(
              cropRect.y + deltaY,
              cropRect.y + cropRect.height - MIN_CROP_SIZE,
            ),
          );
          newRect.width = Math.max(MIN_CROP_SIZE, cropRect.width + deltaX);
          newRect.height = cropRect.y + cropRect.height - newRect.y;
          break;
        case "sw":
          newRect.x = Math.max(
            0,
            Math.min(
              cropRect.x + deltaX,
              cropRect.x + cropRect.width - MIN_CROP_SIZE,
            ),
          );
          newRect.width = cropRect.x + cropRect.width - newRect.x;
          newRect.height = Math.max(MIN_CROP_SIZE, cropRect.height + deltaY);
          break;
        case "se":
          newRect.width = Math.max(MIN_CROP_SIZE, cropRect.width + deltaX);
          newRect.height = Math.max(MIN_CROP_SIZE, cropRect.height + deltaY);
          break;
      }

      const validatedRect = validateCropBounds(newRect, canvasBounds);
      setCropRect(validatedRect);
    };

    // Add handle navigation
    const moveToNextHandle = () => {
      if (focusedHandle < 3) {
        setFocusedHandle(focusedHandle + 1);
      } else {
        setKeyboardMode(false);
        setFocusedHandle(-1);
      }
    };

    return (
      <>
        <div id="crop-instructions" className="sr-only" aria-live="polite">
          {keyboardMode && focusedHandle >= 0 && focusedHandle < 4 && (
            <>{ariaLabels?.instruction}</>
          )}
        </div>
        <div className="rounded-2xl bg-gray-50 p-4">
          <div
            ref={containerRef}
            className="relative w-full"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="region"
            aria-label={ariaLabels?.imageCroppingArea}
            onFocus={(e) => {
              // Only activate keyboard mode if focus came from tab, not from clicking
              if (e.target === containerRef.current) {
                setKeyboardMode(true);
                setFocusedHandle(0);
              }
            }}
            onBlur={() => {
              // Reset keyboard mode when container loses focus
              setKeyboardMode(false);
              setFocusedHandle(-1);
            }}
          >
            <div className="flex justify-center">
              <canvas
                ref={canvasRef}
                className="pointer-events-none block h-auto max-w-full rounded-lg"
              />
            </div>

            <div
              className="pointer-events-none absolute"
              style={{
                left: "50%",
                top: "50%",
                bottom: "50%",
                transform: "translate(-50%, -50%)",
                width: canvasRef.current?.width || 0,
                height: canvasRef.current?.height || 0,
              }}
            >
              {/* Dimmed overlay */}
              <div className="pointer-events-none absolute inset-0">
                <div
                  className="absolute top-0 right-0 left-0 bg-black/70"
                  style={{ height: cropRect.y }}
                />
                <div
                  className="absolute right-0 bottom-0 left-0 bg-black/70"
                  style={{ top: cropRect.y + cropRect.height }}
                />
                <div
                  className="absolute bg-black/70"
                  style={{
                    top: cropRect.y,
                    left: 0,
                    width: cropRect.x,
                    height: cropRect.height,
                  }}
                />
                <div
                  className="absolute bg-black/70"
                  style={{
                    top: cropRect.y,
                    left: cropRect.x + cropRect.width,
                    right: 0,
                    height: cropRect.height,
                  }}
                />
              </div>

              {/* Crop frame */}
              <div
                className="pointer-events-auto absolute cursor-move border-2 border-blue-400"
                style={{
                  left: cropRect.x,
                  top: cropRect.y,
                  width: cropRect.width,
                  height: cropRect.height,
                  boxSizing: "border-box",
                }}
                onMouseDown={(e) => handleMouseDown(e)}
                role="button"
                tabIndex={0}
              />

              {/* Corner handles */}
              {CORNER_HANDLES.map((corner, index) => {
                const isNorth = corner?.includes("n");
                const isWest = corner?.includes("w");
                const isFocused = keyboardMode && focusedHandle === index;

                const getAriaLabel = (
                  handle: ResizeHandle,
                ): string | undefined => {
                  if (!ariaLabels) return undefined;

                  switch (handle) {
                    case "nw":
                      return ariaLabels.topLeftHandle;
                    case "ne":
                      return ariaLabels.topRightHandle;
                    case "sw":
                      return ariaLabels.bottomLeftHandle;
                    case "se":
                      return ariaLabels.bottomRightHandle;
                    default:
                      return undefined;
                  }
                };

                return (
                  <div
                    key={corner}
                    role="button"
                    tabIndex={keyboardMode ? 0 : -1}
                    className={`pointer-events-auto absolute z-10 rounded border-2 border-white bg-blue-400 ${isFocused ? "bg-blue-600 ring-2 ring-blue-600 ring-offset-2" : ""}`}
                    style={{
                      left: isWest
                        ? cropRect.x - HANDLE_SIZE / 2
                        : cropRect.x + cropRect.width - HANDLE_SIZE / 2,
                      top: isNorth
                        ? cropRect.y - HANDLE_SIZE / 2
                        : cropRect.y + cropRect.height - HANDLE_SIZE / 2,
                      width: HANDLE_SIZE,
                      height: HANDLE_SIZE,
                      cursor:
                        corner === "nw" || corner === "se"
                          ? "nwse-resize"
                          : "nesw-resize",
                    }}
                    onMouseDown={(e) => handleMouseDown(e, corner)}
                    onFocus={() => {
                      setKeyboardMode(true);
                      setFocusedHandle(index);
                    }}
                    aria-label={getAriaLabel(corner)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        setKeyboardMode(true);
                        setFocusedHandle(index);
                      }
                    }}
                    aria-describedby={
                      isFocused ? "crop-instructions" : undefined
                    }
                  />
                );
              })}
            </div>
          </div>
        </div>
      </>
    );
  },
);

ImageEditor.displayName = "ImageEditor";
export default ImageEditor;
