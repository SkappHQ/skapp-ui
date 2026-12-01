import React, { useState } from "react";
import { Meta, StoryFn } from "@storybook/react";
import ImageEditorContainer from "./ImageEditorContainer";

// Updated to use ImageEditorContainer
// Shared accessibility labels for all story variants
const defaultAriaLabels = {
  instruction:
    "Currently focused on crop handle. Use arrow keys to resize crop area, hold Shift for larger steps.",
  topLeftHandle:
    "Northwest corner handle. Use arrow keys to resize from top-left corner. Press Enter to start keyboard navigation.",
  topRightHandle:
    "Northeast corner handle. Use arrow keys to resize from top-right corner. Press Enter to start keyboard navigation.",
  bottomLeftHandle:
    "Southwest corner handle. Use arrow keys to resize from bottom-left corner. Press Enter to start keyboard navigation.",
  bottomRightHandle:
    "Southeast corner handle. Use arrow keys to resize from bottom-right corner. Press Enter to start keyboard navigation.",
  submitButton: "Submit and save the cropped image",
  closeButton: "Close crop modal without saving changes",
  flipButton: "Flip the image horizontally",
  rotateButton: "Rotate the image 90 degrees clockwise",
  changeImageButton: "Change to a different image",
  imageCroppingArea:
    "Image cropping area with keyboard navigation support. Tab to navigate between handles, use arrow keys to adjust position.",
};

export default {
  title: "Components/Molecules/ImageEditorContainer",
  component: ImageEditorContainer,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A comprehensive image cropping modal component with file validation, accessibility features, and responsive design. Supports drag-and-drop, keyboard navigation, rotation, precise cropping controls, and comprehensive error handling.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isOpen: {
      control: "boolean",
      description: "Controls the visibility of the modal",
    },
    title: {
      control: "text",
      description: "The title displayed at the top of the modal",
    },
    uploadText: {
      control: "text",
      description: "Text shown on the upload button",
    },
    uploadSubtext: {
      control: "text",
      description:
        "Subtext shown below the upload button (file format/size info)",
    },
    rotateButtonText: {
      control: "text",
      description: "Label for the rotate button",
    },
    changeImageButtonText: {
      control: "text",
      description: "Label for the change image button",
    },
    cropButtonText: {
      control: "text",
      description: "Label for the crop/save button",
    },
    closeButtonText: {
      control: "text",
      description: "Label for the close button",
    },
    flipButtonText: {
      control: "text",
      description: "Label for the horizontal flip button",
    },
    showButtons: {
      control: "object",
      description: "Controls visibility of flip and rotate buttons",
    },
    onSave: {
      action: "onSave",
      description: "Callback fired when the user saves the cropped image",
    },
    onCancel: {
      action: "onCancel",
      description: "Callback fired when the user cancels the operation",
    },
    onFileSizeLimitExceeded: {
      action: "onFileSizeLimitExceeded",
      description: "Callback fired when uploaded file exceeds the size limit",
    },
    ariaLabels: {
      control: "object",
      description:
        "Accessibility labels for screen readers and keyboard navigation",
    },
  },
} as Meta<typeof ImageEditorContainer>;

// Demo wrapper component for Storybook with comprehensive logging
const DemoWrapper = () => {
  const [showModal, setShowModal] = useState(false);
  const [savedLogo, setSavedLogo] = useState<string | null>(null);
  const [lastAction, setLastAction] = useState<string>("");

  const handleSave = (croppedImageBlob: Blob) => {
    console.log("🎯 Image cropped successfully!");
    console.log(
      "📷 Cropped image size:",
      Math.round(croppedImageBlob.size / 1024),
      "KB",
    );
    console.log("🖼️ Blob type:", croppedImageBlob.type);

    // Convert Blob to object URL for display
    const imageUrl = URL.createObjectURL(croppedImageBlob);
    setSavedLogo(imageUrl);
    setShowModal(false);
    setLastAction(
      `Image cropped and saved (${Math.round(croppedImageBlob.size / 1024)}KB)`,
    );
  };

  const handleCancel = () => {
    console.log("❌ User cancelled the crop operation");
    setShowModal(false);
    setLastAction("Crop operation cancelled by user");
  };

  const handleFileSizeLimitExceeded = (exceeded: boolean) => {
    if (exceeded) {
      console.log("⚠️ File size limit exceeded (>10MB)");
      setLastAction("⚠️ File too large (>10MB limit)");
      alert("File size exceeds the 10MB limit. Please select a smaller image.");
    } else {
      console.log("✅ File size within acceptable limits");
      setLastAction("✅ File size acceptable");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 rounded-3xl bg-white p-8 shadow-xl">
          <h1 className="mb-4 text-3xl font-bold text-gray-900">
            Image Crop Modal Component
          </h1>
          <p className="mb-6 text-gray-600">
            A comprehensive image cropping modal with file validation,
            accessibility features, keyboard navigation, error handling, and
            responsive design.
          </p>

          <div className="mb-6 space-y-3">
            <button
              onClick={() => setShowModal(true)}
              className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
            >
              Open Image Crop Modal
            </button>

            {lastAction && (
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-3">
                <p className="text-sm text-blue-800">
                  <strong>Last Action:</strong> {lastAction}
                </p>
              </div>
            )}
          </div>

          {savedLogo && (
            <div className="mt-8">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Cropped Result:
              </h3>
              <div className="inline-block rounded-xl bg-gray-50 p-6">
                <img
                  src={savedLogo}
                  alt="Cropped image result"
                  className="max-w-xs rounded-lg border-2 border-gray-200 shadow-sm"
                />
                <p className="mt-2 text-xs text-gray-500">
                  Image successfully cropped and processed
                </p>
              </div>
            </div>
          )}

          {/* Features showcase */}
          <div className="mt-8 border-t pt-6">
            <h3 className="mb-3 text-lg font-semibold text-gray-900">
              ✨ Component Features
            </h3>
            <div className="grid gap-2 text-sm text-gray-600 md:grid-cols-2">
              <div>
                <span className="text-green-600">✓</span> File validation (type,
                size, dimensions)
              </div>
              <div>
                <span className="text-green-600">✓</span> Keyboard navigation &
                focus management
              </div>
              <div>
                <span className="text-green-600">✓</span> Drag & drop crop area
              </div>
              <div>
                <span className="text-green-600">✓</span> Touch support for
                mobile
              </div>
              <div>
                <span className="text-green-600">✓</span> Image rotation &
                flipping
              </div>
              <div>
                <span className="text-green-600">✓</span> Configurable button
                visibility
              </div>
              <div>
                <span className="text-green-600">✓</span> Comprehensive error
                handling
              </div>
              <div>
                <span className="text-green-600">✓</span> Screen reader
                accessibility
              </div>
              <div>
                <span className="text-green-600">✓</span> Responsive design
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-yellow-50 p-3">
              <h4 className="mb-2 font-semibold text-yellow-800">
                🎛️ Button Configuration
              </h4>
              <p className="text-sm text-yellow-700">
                This demo shows the modal with both flip and rotate buttons
                hidden (default: false). Use the{" "}
                <code className="rounded bg-yellow-100 px-1">showButtons</code>{" "}
                prop to control which transformation buttons are visible:
                <code className="ml-1 rounded bg-yellow-100 px-1">
                  flipIcon
                </code>{" "}
                and
                <code className="ml-1 rounded bg-yellow-100 px-1">
                  rotateIcon
                </code>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      <ImageEditorContainer
        isOpen={showModal}
        onSave={handleSave}
        onFileSizeLimitExceeded={handleFileSizeLimitExceeded}
        onCancel={handleCancel}
        title="Crop Your Image"
        uploadText="Click to upload image"
        uploadSubtext="PNG, JPG, JPEG up to 10MB"
        rotateButtonText="Rotate 90°"
        changeImageButtonText="Change Image"
        cropButtonText="Crop & Save"
        closeButtonText="Cancel"
        flipButtonText="Flip Horizontal"
        showButtons={{
          flipIcon: false,
          rotateIcon: false,
        }}
        ariaLabels={{
          ...defaultAriaLabels,
          flipButton: "Flip image horizontally",
          rotateButton: "Rotate image 90 degrees",
          changeImageButton: "Change to a different image",
        }}
      />
    </div>
  );
};

const Template: StoryFn<typeof ImageEditorContainer> = () => <DemoWrapper />;

export const Default = Template.bind({});
Default.parameters = {
  docs: {
    description: {
      story:
        "The default logo cropper demo with full functionality including modal workflow, file upload, interactive crop area with drag and resize handles, rotation, and save capabilities.",
    },
  },
};

export const FeatureShowcase: StoryFn = () => {
  return (
    <div className="p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-center text-3xl font-bold">
          Logo Crop & Upload Component
        </h1>

        <div className="mb-8 grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800">✨ Features</h2>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="mr-2 text-green-500">✓</span>
                <span>
                  Upload & Display: Upload logo and see it in the crop editor
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-green-500">✓</span>
                <span>
                  Free-form Resize: Drag corner handles to resize crop frame
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-green-500">✓</span>
                <span>
                  Move Crop Area: Drag the frame to reposition anywhere
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-green-500">✓</span>
                <span>Preview: Highlighted crop area with dimmed outside</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-green-500">✓</span>
                <span>Rotate: 90° rotation with adjusted crop frame</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-green-500">✓</span>
                <span>Change Image: Upload a new file anytime</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-green-500">✓</span>
                <span>Crop & Save: Get exact cropped region as PNG</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-green-500">✓</span>
                <span>Cancel: Close modal without saving changes</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800">🛠️ Usage</h2>
            <div className="rounded-lg bg-gray-50 p-4">
              <h3 className="mb-2 font-medium">Basic Implementation:</h3>
              <pre className="text-sm whitespace-pre-wrap text-gray-700">{`import ImageEditorContainer from './ImageEditorContainer';

const [isOpen, setIsOpen] = useState(false);
const handleSave = (croppedImageBlob: Blob) => {
  // Handle the cropped image Blob
  // Convert to URL for display: URL.createObjectURL(croppedImageBlob)
  // Or save directly as file
};
const handleCancel = () => setIsOpen(false);

<ImageEditorContainer 
  isOpen={isOpen}
  onSave={handleSave} 
  onCancel={handleCancel}
  title="Add logo"
  uploadText="Click to upload logo"
  uploadSubtext="PNG, JPG up to 10MB"
  rotateButtonText="Rotate"
  changeImageButtonText="Change image"
  cropButtonText="Crop & add"
  closeButtonText="Close"
  flipButtonText="Flip Horizontal"
  showButtons={{
    flipIcon: false,
    rotateIcon: false
  }}
/>`}</pre>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <h3 className="mb-2 font-medium">Modal Workflow:</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Click "Add Logo" to open modal</li>
                <li>• Upload image file</li>
                <li>• Drag and resize crop area</li>
                <li>• Optional: Rotate image</li>
                <li>• Crop & Save or Cancel</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t pt-8">
          <DemoWrapper />
        </div>
      </div>
    </div>
  );
};

FeatureShowcase.parameters = {
  docs: {
    description: {
      story:
        "A comprehensive showcase of the logo cropper's features and capabilities. Includes feature highlights, usage examples, and the full interactive component with modal workflow.",
    },
  },
};

export const WithFlipButton: StoryFn = () => {
  const [showModal, setShowModal] = useState(false);
  const [croppedResult, setCroppedResult] = useState<string | null>(null);

  const handleSave = (croppedImageBlob: Blob) => {
    console.log("Image cropped with flip button enabled");
    const imageUrl = URL.createObjectURL(croppedImageBlob);
    setCroppedResult(imageUrl);
    setShowModal(false);
  };

  const handleCancel = () => setShowModal(false);
  const handleFileSizeLimitExceeded = (exceeded: boolean) => {
    if (exceeded) alert("File too large!");
  };

  return (
    <div className="p-6">
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-4 text-2xl font-bold">Crop Modal with Flip Button</h2>
        <p className="mb-6 text-gray-600">
          This variant shows the modal with only the flip button enabled (rotate
          button hidden).
        </p>

        <button
          onClick={() => setShowModal(true)}
          className="rounded-xl bg-purple-600 px-6 py-3 text-white hover:bg-purple-700"
        >
          Open Modal (Flip Only)
        </button>

        <ImageEditorContainer
          isOpen={showModal}
          onSave={handleSave}
          onCancel={handleCancel}
          onFileSizeLimitExceeded={handleFileSizeLimitExceeded}
          title="Crop with Flip"
          uploadText="Upload Image"
          uploadSubtext="PNG, JPG, JPEG up to 10MB"
          rotateButtonText="Rotate 90°"
          changeImageButtonText="Change Image"
          cropButtonText="Save"
          closeButtonText="Cancel"
          flipButtonText="Flip Horizontal"
          showButtons={{
            flipIcon: true,
            rotateIcon: false,
          }}
          ariaLabels={{
            ...defaultAriaLabels,
            flipButton: "Flip image horizontally",
            rotateButton: "Rotate image 90 degrees",
            changeImageButton: "Change to a different image",
          }}
        />

        {croppedResult && (
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Cropped Result:
            </h3>
            <div className="inline-block rounded-xl bg-gray-50 p-6">
              <img
                src={croppedResult}
                alt="Cropped image result"
                className="max-w-xs rounded-lg border-2 border-gray-200 shadow-sm"
              />
              <p className="mt-2 text-xs text-gray-500">
                Image successfully cropped with flip functionality
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

WithFlipButton.parameters = {
  docs: {
    description: {
      story:
        "Demonstrates the crop modal with only the flip button visible, showing how to selectively enable transformation controls.",
    },
  },
};

export const WithRotateButton: StoryFn = () => {
  const [showModal, setShowModal] = useState(false);
  const [croppedResult, setCroppedResult] = useState<string | null>(null);

  const handleSave = (croppedImageBlob: Blob) => {
    console.log("Image cropped with rotate button enabled");
    const imageUrl = URL.createObjectURL(croppedImageBlob);
    setCroppedResult(imageUrl);
    setShowModal(false);
  };

  const handleCancel = () => setShowModal(false);
  const handleFileSizeLimitExceeded = (exceeded: boolean) => {
    if (exceeded) alert("File too large!");
  };

  return (
    <div className="p-6">
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-4 text-2xl font-bold">
          Crop Modal with Rotate Button
        </h2>
        <p className="mb-6 text-gray-600">
          This variant shows the modal with only the rotate button enabled (flip
          button hidden).
        </p>

        <button
          onClick={() => setShowModal(true)}
          className="rounded-xl bg-green-600 px-6 py-3 text-white hover:bg-green-700"
        >
          Open Modal (Rotate Only)
        </button>

        <ImageEditorContainer
          isOpen={showModal}
          onSave={handleSave}
          onCancel={handleCancel}
          onFileSizeLimitExceeded={handleFileSizeLimitExceeded}
          title="Crop with Rotate"
          uploadText="Upload Image"
          uploadSubtext="PNG, JPG, JPEG up to 10MB"
          rotateButtonText="Rotate 90°"
          changeImageButtonText="Change Image"
          cropButtonText="Save"
          closeButtonText="Cancel"
          flipButtonText="Flip Horizontal"
          showButtons={{
            flipIcon: false,
            rotateIcon: true,
          }}
          ariaLabels={{
            ...defaultAriaLabels,
            flipButton: "Flip image horizontally",
            rotateButton: "Rotate image 90 degrees",
            changeImageButton: "Change to a different image",
          }}
        />

        {croppedResult && (
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Cropped Result:
            </h3>
            <div className="inline-block rounded-xl bg-gray-50 p-6">
              <img
                src={croppedResult}
                alt="Cropped image result"
                className="max-w-xs rounded-lg border-2 border-gray-200 shadow-sm"
              />
              <p className="mt-2 text-xs text-gray-500">
                Image successfully cropped with rotate functionality
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

WithRotateButton.parameters = {
  docs: {
    description: {
      story:
        "Demonstrates the crop modal with only the rotate button visible, useful for cases where horizontal flipping is not needed.",
    },
  },
};

export const WithBothButtons: StoryFn = () => {
  const [showModal, setShowModal] = useState(false);
  const [croppedResult, setCroppedResult] = useState<string | null>(null);

  const handleSave = (croppedImageBlob: Blob) => {
    console.log("Image cropped with both buttons enabled");
    const imageUrl = URL.createObjectURL(croppedImageBlob);
    setCroppedResult(imageUrl);
    setShowModal(false);
  };

  const handleCancel = () => setShowModal(false);
  const handleFileSizeLimitExceeded = (exceeded: boolean) => {
    if (exceeded) alert("File too large!");
  };

  return (
    <div className="p-6">
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-4 text-2xl font-bold">
          Crop Modal with Both Buttons
        </h2>
        <p className="mb-6 text-gray-600">
          This variant shows the modal with both flip and rotate buttons enabled
          for full transformation control.
        </p>

        <button
          onClick={() => setShowModal(true)}
          className="rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Open Modal (Both Buttons)
        </button>

        <ImageEditorContainer
          isOpen={showModal}
          onSave={handleSave}
          onCancel={handleCancel}
          onFileSizeLimitExceeded={handleFileSizeLimitExceeded}
          title="Full Transform Controls"
          uploadText="Upload Image"
          uploadSubtext="PNG, JPG, JPEG up to 10MB"
          rotateButtonText="Rotate 90°"
          changeImageButtonText="Change Image"
          cropButtonText="Save"
          closeButtonText="Cancel"
          flipButtonText="Flip Horizontal"
          showButtons={{
            flipIcon: true,
            rotateIcon: true,
          }}
          ariaLabels={{
            ...defaultAriaLabels,
            flipButton: "Flip image horizontally",
            rotateButton: "Rotate image 90 degrees",
            changeImageButton: "Change to a different image",
          }}
        />

        {croppedResult && (
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Cropped Result:
            </h3>
            <div className="inline-block rounded-xl bg-gray-50 p-6">
              <img
                src={croppedResult}
                alt="Cropped image result"
                className="max-w-xs rounded-lg border-2 border-gray-200 shadow-sm"
              />
              <p className="mt-2 text-xs text-gray-500">
                Image successfully cropped with both flip and rotate
                functionality
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

WithBothButtons.parameters = {
  docs: {
    description: {
      story:
        "Demonstrates the crop modal with both flip and rotate buttons enabled, providing complete transformation control for advanced image editing needs.",
    },
  },
};

export const FileSizeExceeded: StoryFn = () => {
  const [showModal, setShowModal] = useState(false);
  const [croppedResult, setCroppedResult] = useState<string | null>(null);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const handleSave = (croppedImageBlob: Blob) => {
    console.log("Image cropped successfully");
    const imageUrl = URL.createObjectURL(croppedImageBlob);
    setCroppedResult(imageUrl);
    setShowModal(false);
  };

  const handleCancel = () => {
    setShowModal(false);
  };

  const handleFileSizeLimitExceeded = (exceeded: boolean) => {
    if (exceeded) {
      console.error("⚠️ File size limit exceeded!");
      setAlertMessage(
        "⚠️ File size exceeds the limit! (test scenario: the maximum size is intentionally set to 0MB, so any file will exceed it).",
      );
      setShowAlert(true);

      // Auto-hide alert after 5 seconds
      setTimeout(() => {
        setShowAlert(false);
      }, 5000);
    } else {
      console.log("✅ File size within acceptable limits");
      setShowAlert(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 p-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 rounded-3xl bg-white p-8 shadow-xl">
          <h1 className="mb-4 text-3xl font-bold text-gray-900">
            File Size Limit Test
          </h1>
          <p className="mb-6 text-gray-600">
            This story demonstrates the file size validation behavior. The
            maximum file size is set to <strong>0MB</strong>, which means{" "}
            <strong>any file uploaded will exceed the limit</strong> and trigger
            an error.
          </p>

          {/* Alert Banner */}
          {showAlert && (
            <div className="mb-6 animate-pulse rounded-xl border-2 border-red-400 bg-red-50 p-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0">
                  <svg
                    className="h-6 w-6 text-red-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-red-900">
                    File Size Limit Exceeded
                  </h3>
                  <p className="mt-1 text-sm text-red-700">{alertMessage}</p>
                  <p className="mt-2 text-xs text-red-600">
                    This alert will automatically disappear in 5 seconds.
                  </p>
                </div>
                <button
                  onClick={() => setShowAlert(false)}
                  className="flex-shrink-0 text-red-400 hover:text-red-600"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Feature List */}
          <div className="mb-6 rounded-xl bg-red-50 p-6">
            <h2 className="mb-3 text-lg font-semibold text-red-900">
              Test Scenario
            </h2>
            <ul className="space-y-2 text-sm text-red-800">
              <li className="flex items-start gap-2">
                <span className="mt-1">🚫</span>
                <span>
                  <strong>Maximum file size:</strong> 0MB (zero megabytes)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">⚠️</span>
                <span>
                  <strong>Expected behavior:</strong> Any file upload will fail
                  validation
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">🔔</span>
                <span>
                  <strong>Alert trigger:</strong> onFileSizeLimitExceeded
                  callback fires with exceeded=true
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">⏱️</span>
                <span>
                  <strong>Auto-dismiss:</strong> Alert automatically hides after
                  5 seconds
                </span>
              </li>
            </ul>
          </div>

          <div className="mb-6 rounded-xl bg-yellow-50 p-4">
            <div className="flex gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h3 className="mb-1 font-semibold text-yellow-900">
                  How to Test
                </h3>
                <p className="text-sm text-yellow-800">
                  Click the button below to open the modal, then try to upload
                  any image file. The upload will immediately fail and trigger
                  the error alert above.
                </p>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => setShowModal(true)}
            className="w-full rounded-xl bg-gradient-to-r from-red-600 to-orange-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
          >
            🚀 Open Modal & Test File Size Limit
          </button>

          {/* Result Display */}
          {croppedResult && (
            <div className="mt-6 rounded-xl border-2 border-green-200 bg-green-50 p-6">
              <h3 className="mb-3 text-lg font-semibold text-green-900">
                ✅ Cropped Result
              </h3>
              <p className="mb-3 text-sm text-green-700">
                Note: This should not appear in this test scenario since file
                size limit is 0MB.
              </p>
              <img
                src={croppedResult}
                alt="Cropped result"
                className="mx-auto max-h-64 rounded-lg border-4 border-white shadow-lg"
              />
            </div>
          )}
        </div>

        {/* Info Panel */}
        <div className="rounded-3xl bg-white p-6 shadow-lg">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            📋 Validation Details
          </h2>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <span className="font-semibold text-gray-900">Component:</span>
              <span>ImageEditorContainer</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-semibold text-gray-900">
                Max File Size:
              </span>
              <span className="font-bold text-red-600">0 MB</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-semibold text-gray-900">Callback:</span>
              <code className="rounded bg-gray-100 px-2 py-1 text-xs">
                onFileSizeLimitExceeded(exceeded: boolean)
              </code>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-semibold text-gray-900">
                Error Message:
              </span>
              <span className="text-red-600">
                "File size exceeds the limit! Please select a smaller image
                (maximum 0MB allowed)."
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <ImageEditorContainer
        isOpen={showModal}
        title="Upload Logo - File Size Test"
        uploadText="Upload Image"
        uploadSubtext="Any file will exceed the 0MB limit"
        rotateButtonText="Rotate 90°"
        changeImageButtonText="Change Image"
        cropButtonText="Save Logo"
        closeButtonText="Cancel"
        flipButtonText="Flip Horizontal"
        showButtons={{
          flipIcon: true,
          rotateIcon: true,
        }}
        onSave={handleSave}
        onCancel={handleCancel}
        onFileSizeLimitExceeded={handleFileSizeLimitExceeded}
        ariaLabels={defaultAriaLabels}
        fileSizeLimitInMB={0} // Set to 0MB to trigger error for any file
      />
    </div>
  );
};

FileSizeExceeded.parameters = {
  docs: {
    description: {
      story:
        "Demonstrates the file size validation error handling. The maximum file size is intentionally set to 0MB, so any uploaded file will exceed the limit and trigger the onFileSizeLimitExceeded callback with an error alert. The alert automatically dismisses after 5 seconds and can also be manually closed.",
    },
  },
};

export const UploadLogo: StoryFn = () => {
  const [showModal, setShowModal] = useState(true);
  const [croppedResult, setCroppedResult] = useState<string | null>(null);

  const handleSave = (croppedImageBlob: Blob) => {
    const imageUrl = URL.createObjectURL(croppedImageBlob);
    setCroppedResult(imageUrl);
    setShowModal(false);
  };

  const handleCancel = () => setShowModal(false);
  const handleFileSizeLimitExceeded = (exceeded: boolean) => {
    if (exceeded) alert("File size exceeds the 10MB limit.");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <button
        onClick={() => setShowModal(true)}
        className="rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
      >
        Open Upload Logo Modal
      </button>

      {croppedResult && (
        <div className="mt-6">
          <h3 className="mb-2 text-lg font-semibold">Saved Logo:</h3>
          <img
            src={croppedResult}
            alt="Saved logo"
            className="max-w-xs rounded-lg border-2 border-gray-200"
          />
        </div>
      )}

      <ImageEditorContainer
        isOpen={showModal}
        onSave={handleSave}
        onCancel={handleCancel}
        onFileSizeLimitExceeded={handleFileSizeLimitExceeded}
        title="Upload Logo"
        uploadText="Upload your company logo"
        uploadSubtext="Max size 10 MB"
        rotateButtonText="new"
        cropButtonText="Crop"
        closeButtonText="Close"
        showButtons={{
          flipIcon: false,
          rotateIcon: false,
        }}
        ariaLabels={defaultAriaLabels}
      />
    </div>
  );
};

UploadLogo.parameters = {
  docs: {
    description: {
      story:
        "Upload Logo modal with V2 buttons. Opens directly in the upload state with Crop and Close buttons at the bottom. Matches the company logo upload flow design.",
    },
  },
};
