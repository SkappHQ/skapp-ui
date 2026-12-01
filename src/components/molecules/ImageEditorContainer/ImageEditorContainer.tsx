import React, { useEffect, useRef, useState } from "react";
import { EditFunctions, ImageEditor } from "../ImageEditor";
import { Button, ButtonV2 } from "../../atoms";
import { SmallModal } from "../../Skapp/SmallModal";
import HorizontalFlipIcon from "../../../icons/HorizontalFlipIcon";
import ImageIcon from "../../../icons/ImageIcon";
import RotateIcon from "../../../icons/RotateIcon";
import UploadIcon from "../../../icons/UploadIcon";

export interface AriaLabels {
  instruction?: string;
  topLeftHandle?: string;
  topRightHandle?: string;
  bottomLeftHandle?: string;
  bottomRightHandle?: string;
  submitButton?: string;
  closeButton?: string;
  rotateButton?: string;
  flipButton?: string;
  changeImageButton?: string;
  cropArea?: string;
  resizeHandle?: string;
  imageCroppingArea?: string;
}

export interface ImageEditorContainerProps {
  isOpen: boolean;
  onSave: (croppedImage: Blob) => void;
  onCancel: () => void;
  onFileSizeLimitExceeded?: (exceeded: boolean) => void;
  title?: string;
  uploadText?: string;
  uploadSubtext?: string;
  rotateButtonText?: string;
  changeImageButtonText?: string;
  cropButtonText?: string;
  closeButtonText?: string;
  flipButtonText?: string;
  fileSizeLimitInMB?: number;
  showBackDrop?: boolean;
  showButtons?: {
    flipIcon?: boolean;
    rotateIcon?: boolean;
  };
  ariaLabels?: AriaLabels;
  containerClassName?: string;
  overlayClassName?: string;
}

const ImageEditorContainer: React.FC<ImageEditorContainerProps> = ({
  isOpen,
  onSave,
  onCancel,
  onFileSizeLimitExceeded,
  title = "Edit Image",
  uploadText = "Upload Image",
  uploadSubtext = "Click to upload or drag and drop",
  rotateButtonText = "Rotate",
  changeImageButtonText = "Change Image",
  cropButtonText = "Crop & Save",
  closeButtonText = "Cancel",
  flipButtonText = "Flip",
  showButtons,
  ariaLabels,
  fileSizeLimitInMB = 10,
}) => {
  const [image, setImage] = useState<string | null>(null);
  const editorRef = useRef<EditFunctions>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const MAX_FILE_SIZE = fileSizeLimitInMB * 1024 * 1024;

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setImage(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [isOpen]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > MAX_FILE_SIZE) {
        onFileSizeLimitExceeded?.(true);
        return;
      }
      onFileSizeLimitExceeded?.(false);
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result;
        if (result && typeof result === "string") {
          setImage(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCropComplete = (croppedImageData: Blob) => {
    onSave(croppedImageData);
  };

  const handleCropAndSave = () => {
    editorRef.current?.crop();
  };

  return (
    <SmallModal
      isOpen={isOpen}
      onClose={onCancel}
      modalHeader={title}
      closeButtonAriaLabel={ariaLabels?.closeButton}
      content={
        <>
          {!image ? (
            // Upload State
            <div
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer rounded-2xl border-2 border-dashed border-gray-300 p-12 text-center transition-all hover:border-blue-400 hover:bg-blue-50"
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
            >
              <div className="flex flex-col items-center gap-3">
                <UploadIcon />

                <p className="font-medium text-gray-600">{uploadText}</p>
                <p className="pt-4 text-sm text-gray-400">{uploadSubtext}</p>
              </div>
            </div>
          ) : (
            <>
              {/* Crop Editor */}
              <ImageEditor
                image={image}
                onCropComplete={handleCropComplete}
                ariaLabels={ariaLabels}
                ref={editorRef}
              />

              {/* Action Buttons */}
              <div className="mt-4 flex gap-3">
                {showButtons?.flipIcon && (
                  <ButtonV2
                    variant="line"
                    onClick={() => {
                      editorRef.current?.flip();
                    }}
                    icon={<HorizontalFlipIcon height={16} width={16} />}
                    iconPosition="start"
                    aria-label={ariaLabels?.flipButton}
                    disabled={!image}
                  >
                    {flipButtonText}
                  </ButtonV2>
                )}
                {showButtons?.rotateIcon && (
                  <Button
                    variant="tertiary"
                    onClick={() => {
                      editorRef.current?.rotate();
                    }}
                    icon={<RotateIcon width={16} height={16} />}
                    iconPosition="start"
                    aria-label={ariaLabels?.rotateButton}
                    disabled={!image}
                  >
                    {rotateButtonText}
                  </Button>
                )}
                <Button
                  variant="tertiary"
                  onClick={() => fileInputRef.current?.click()}
                  icon={<ImageIcon size={20} />}
                  iconPosition="start"
                  aria-label={ariaLabels?.changeImageButton}
                  disabled={!image}
                >
                  {changeImageButtonText}
                </Button>
              </div>
            </>
          )}

          <div className="mt-6 flex flex-col justify-end gap-3">
            <ButtonV2
              size="md"
              isFullWidth
              onClick={handleCropAndSave}
              disabled={!image}
            >
              {cropButtonText}
            </ButtonV2>
            <ButtonV2
              variant="tertiary"
              size="md"
              isFullWidth
              onClick={onCancel}
            >
              {closeButtonText}
            </ButtonV2>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg, image/png, image/webp"
            onChange={handleFileUpload}
            className="hidden"
            aria-label={uploadText}
            tabIndex={-1}
          />
        </>
      }
    />
  );
};

export default ImageEditorContainer;
