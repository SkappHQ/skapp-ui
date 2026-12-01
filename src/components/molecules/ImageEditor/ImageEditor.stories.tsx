import React, { useState, useRef } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import ImageEditor from "./ImageEditor";

const meta: Meta<typeof ImageEditor> = {
  title: "Components/Molecules/ImageEditor",
  component: ImageEditor,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "ImageEditor is a comprehensive component for editing images with features like cropping, rotation, flipping, and zoom. Upload an image to start editing with keyboard accessibility and responsive design.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    image: {
      control: { type: "text" },
      description: "URL or base64 string of the image to edit",
    },
    onCropComplete: {
      action: "onCropComplete",
      description: "Callback function called when cropping is complete",
    },
    ariaLabels: {
      control: { type: "object" },
      description: "Accessibility labels for different parts of the component",
    },
  },
};
export default meta;
type Story = StoryObj<typeof ImageEditor>;

// File upload utility component
const FileUploadWrapper: React.FC<{
  children: (
    image: string | null,
    handleFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void,
    croppedBlobUrl: string | null,
    setCroppedBlobUrl: React.Dispatch<React.SetStateAction<string | null>>,
  ) => React.ReactNode;
}> = ({ children }) => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [croppedBlobUrl, setCroppedBlobUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Clean up object URL when unmounting or when new blob is set
  React.useEffect(() => {
    return () => {
      if (croppedBlobUrl) {
        URL.revokeObjectURL(croppedBlobUrl);
      }
    };
  }, [croppedBlobUrl]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
        setCroppedBlobUrl(null); // Reset cropped preview on new upload
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center gap-4">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-700"
        >
          {uploadedImage ? "Change Image" : "Upload Image"}
        </button>
        {uploadedImage && (
          <button
            onClick={() => {
              setUploadedImage(null);
              setCroppedBlobUrl(null);
            }}
            className="rounded-lg bg-gray-500 px-4 py-2 text-sm text-white transition-colors hover:bg-gray-600"
          >
            Clear Image
          </button>
        )}
      </div>
      {children(
        uploadedImage,
        handleFileUpload,
        croppedBlobUrl,
        setCroppedBlobUrl,
      )}
    </div>
  );
};

export const WithUpload: Story = {
  render: (args) => {
    return (
      <FileUploadWrapper>
        {(image, handleFileUpload, croppedBlobUrl, setCroppedBlobUrl) => {
          const editorRef = useRef<{
            crop: () => void;
            flip: () => void;
            rotate: () => void;
            changeImage: () => void;
          } | null>(null);

          const handleCropComplete = (croppedBlob: Blob) => {
            console.log("Crop completed:", croppedBlob);
            args.onCropComplete(croppedBlob);
            if (croppedBlob) {
              const url = URL.createObjectURL(croppedBlob);
              setCroppedBlobUrl((prev) => {
                if (prev) URL.revokeObjectURL(prev);
                return url;
              });
            }
          };

          return (
            <div style={{ width: "800px", minHeight: "600px" }}>
              {image ? (
                <div style={{ border: "1px solid #ccc", borderRadius: "8px" }}>
                  {/* Control buttons */}
                  <div
                    style={{
                      padding: "12px",
                      borderBottom: "1px solid #eee",
                      display: "flex",
                      gap: "8px",
                      backgroundColor: "#f8f9fa",
                    }}
                  >
                    <button
                      onClick={() => editorRef.current?.rotate()}
                      style={{
                        padding: "8px 16px",
                        backgroundColor: "#007bff",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      🔄 Rotate
                    </button>
                    <button
                      onClick={() => editorRef.current?.flip()}
                      style={{
                        padding: "8px 16px",
                        backgroundColor: "#28a745",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      ↔️ Flip
                    </button>
                    <button
                      onClick={() => editorRef.current?.crop()}
                      style={{
                        padding: "8px 16px",
                        backgroundColor: "#fd7e14",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      ✂️ Crop
                    </button>
                  </div>
                  <ImageEditor
                    ref={editorRef}
                    {...args}
                    image={image}
                    onCropComplete={handleCropComplete}
                  />
                  {croppedBlobUrl && (
                    <div style={{ margin: "16px 0", textAlign: "center" }}>
                      <div style={{ fontWeight: 500, marginBottom: 8 }}>
                        Cropped Preview:
                      </div>
                      <img
                        src={croppedBlobUrl}
                        alt="Cropped preview"
                        style={{
                          maxWidth: "100%",
                          maxHeight: "300px",
                          border: "1px solid #eee",
                          borderRadius: "6px",
                          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                        }}
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div
                  style={{
                    width: "800px",
                    height: "400px",
                    border: "2px dashed #ccc",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f9f9f9",
                  }}
                >
                  <p style={{ color: "#666", fontSize: "18px" }}>
                    Upload an image to start editing
                  </p>
                </div>
              )}
            </div>
          );
        }}
      </FileUploadWrapper>
    );
  },
  args: {
    ariaLabels: {
      instruction: "Use arrow keys to move crop area or drag handles to resize",
      topLeftHandle: "Northwest resize handle",
      topRightHandle: "Northeast resize handle",
      bottomLeftHandle: "Southwest resize handle",
      bottomRightHandle: "Southeast resize handle",
      submitButton: "Apply crop",
      closeButton: "Close image editor",
      imageCroppingArea: "Image cropping area - use arrow keys to adjust",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive image editor where you can upload your own image and edit it. Click 'Upload Image' to select a file, then use the crop controls to edit it. The cropped image will be displayed as a Blob preview.",
      },
    },
  },
};

export const CompactEditor: Story = {
  render: (args) => {
    return (
      <FileUploadWrapper>
        {(image, handleFileUpload, croppedBlobUrl, setCroppedBlobUrl) => (
          <div style={{ width: "500px", minHeight: "350px" }}>
            {image ? (
              <div style={{ border: "1px solid #ddd", borderRadius: "6px" }}>
                <ImageEditor
                  {...args}
                  image={image}
                  onCropComplete={(croppedBlob: Blob) => {
                    console.log("Compact editor crop completed:", croppedBlob);
                    args.onCropComplete(croppedBlob);
                    if (croppedBlob) {
                      const url = URL.createObjectURL(croppedBlob);
                      setCroppedBlobUrl((prev) => {
                        if (prev) URL.revokeObjectURL(prev);
                        return url;
                      });
                    }
                  }}
                />
                {croppedBlobUrl && (
                  <div style={{ margin: "12px 0", textAlign: "center" }}>
                    <div style={{ fontWeight: 500, marginBottom: 6 }}>
                      Cropped Preview:
                    </div>
                    <img
                      src={croppedBlobUrl}
                      alt="Cropped preview"
                      style={{
                        maxWidth: "100%",
                        maxHeight: "120px",
                        border: "1px solid #eee",
                        borderRadius: "5px",
                        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                      }}
                    />
                  </div>
                )}
              </div>
            ) : (
              <div
                style={{
                  width: "500px",
                  height: "250px",
                  border: "1px dashed #bbb",
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#f8f9fa",
                }}
              >
                <p style={{ color: "#6c757d", fontSize: "15px" }}>
                  Upload image for compact editing
                </p>
              </div>
            )}
          </div>
        )}
      </FileUploadWrapper>
    );
  },
  args: {
    ariaLabels: {
      instruction: "Use arrow keys to move crop area or drag handles to resize",
      topLeftHandle: "Northwest resize handle",
      topRightHandle: "Northeast resize handle",
      bottomLeftHandle: "Southwest resize handle",
      bottomRightHandle: "Southeast resize handle",
      submitButton: "Apply crop to smaller image",
      closeButton: "Close compact image editor",
      imageCroppingArea: "Compact image cropping area",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Compact version of the image editor for smaller spaces. Shows how the component adapts to different container sizes.",
      },
    },
  },
};

export const AccessibilityFocused: Story = {
  render: (args) => {
    return (
      <div style={{ padding: "20px", backgroundColor: "#f5f5f5" }}>
        <h3
          style={{ marginBottom: "16px", fontSize: "18px", fontWeight: "600" }}
        >
          Keyboard-Accessible Image Editor
        </h3>
        <div style={{ marginBottom: "12px", fontSize: "14px", color: "#666" }}>
          <strong>Keyboard Controls:</strong>
          <ul style={{ marginTop: "8px", paddingLeft: "20px" }}>
            <li>Arrow keys: Move crop area</li>
            <li>Tab: Navigate between controls</li>
            <li>Enter/Space: Activate controls</li>
            <li>Shift + Arrow: Fine adjustment</li>
          </ul>
        </div>
        <FileUploadWrapper>
          {(image, handleFileUpload, croppedBlobUrl, setCroppedBlobUrl) => (
            <div style={{ width: "700px", minHeight: "450px" }}>
              {image ? (
                <div
                  style={{
                    border: "2px solid #333",
                    borderRadius: "8px",
                    backgroundColor: "white",
                  }}
                >
                  <ImageEditor
                    {...args}
                    image={image}
                    onCropComplete={(croppedBlob: Blob) => {
                      console.log(
                        "Accessibility-focused crop completed:",
                        croppedBlob,
                      );
                      args.onCropComplete(croppedBlob);
                      if (croppedBlob) {
                        const url = URL.createObjectURL(croppedBlob);
                        setCroppedBlobUrl((prev) => {
                          if (prev) URL.revokeObjectURL(prev);
                          return url;
                        });

                        // Auto-download the cropped image
                        const link = document.createElement("a");
                        link.href = url;
                        link.download = "accessible-crop.png";
                        link.click();
                      }
                      // Announce completion to screen readers
                      const announcement = document.createElement("div");
                      announcement.setAttribute("aria-live", "polite");
                      announcement.textContent =
                        "Image crop completed successfully";
                      document.body.appendChild(announcement);
                      setTimeout(
                        () => document.body.removeChild(announcement),
                        1000,
                      );
                    }}
                  />
                  {croppedBlobUrl && (
                    <div style={{ margin: "16px 0", textAlign: "center" }}>
                      <div style={{ fontWeight: 500, marginBottom: 8 }}>
                        Cropped Preview:
                      </div>
                      <img
                        src={croppedBlobUrl}
                        alt="Cropped preview"
                        style={{
                          maxWidth: "100%",
                          maxHeight: "200px",
                          border: "1px solid #eee",
                          borderRadius: "6px",
                          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                        }}
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div
                  style={{
                    width: "700px",
                    height: "350px",
                    border: "2px dashed #aaa",
                    borderRadius: "8px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "white",
                  }}
                >
                  <p
                    style={{
                      color: "#555",
                      fontSize: "18px",
                      fontWeight: "500",
                    }}
                  >
                    Upload Image for Accessible Editing
                  </p>
                  <p
                    style={{
                      color: "#777",
                      fontSize: "14px",
                      marginTop: "8px",
                    }}
                  >
                    Full keyboard navigation and screen reader support
                  </p>
                </div>
              )}
            </div>
          )}
        </FileUploadWrapper>
      </div>
    );
  },
  args: {
    ariaLabels: {
      instruction:
        "Image editor with full keyboard accessibility. Use arrow keys to move the crop area, tab to navigate controls, and enter to activate",
      topLeftHandle:
        "Northwest corner resize handle - drag or use arrow keys to adjust",
      topRightHandle:
        "Northeast corner resize handle - drag or use arrow keys to adjust",
      bottomLeftHandle:
        "Southwest corner resize handle - drag or use arrow keys to adjust",
      bottomRightHandle:
        "Southeast corner resize handle - drag or use arrow keys to adjust",
      submitButton: "Apply image crop and download result",
      closeButton: "Close image editor and discard changes",
      imageCroppingArea:
        "Main image editing area - use arrow keys to move crop selection or click and drag",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the accessibility features of the ImageEditor. Includes comprehensive keyboard navigation, screen reader support, and clear aria labels for all interactive elements.",
      },
    },
  },
};

export const CustomLabelsExample: Story = {
  render: (args) => {
    return (
      <div
        style={{
          padding: "16px",
          backgroundColor: "#fff8f0",
          borderRadius: "8px",
        }}
      >
        <h3
          style={{
            marginBottom: "12px",
            fontSize: "16px",
            fontWeight: "600",
            color: "#d63384",
          }}
        >
          Custom Accessibility Labels Demo
        </h3>
        <p style={{ marginBottom: "16px", fontSize: "14px", color: "#6c757d" }}>
          This example shows how aria-labels can be customized for different
          languages or specific use cases.
        </p>
        <FileUploadWrapper>
          {(image, handleFileUpload, croppedBlobUrl, setCroppedBlobUrl) => (
            <div style={{ width: "650px", minHeight: "400px" }}>
              {image ? (
                <div
                  style={{ border: "1px solid #fd7e14", borderRadius: "8px" }}
                >
                  <ImageEditor
                    {...args}
                    image={image}
                    onCropComplete={(croppedBlob: Blob) => {
                      console.log(
                        "Custom labeled image crop completed:",
                        croppedBlob,
                      );
                      args.onCropComplete(croppedBlob);
                      if (croppedBlob) {
                        const url = URL.createObjectURL(croppedBlob);
                        setCroppedBlobUrl((prev) => {
                          if (prev) URL.revokeObjectURL(prev);
                          return url;
                        });
                      }
                    }}
                  />
                  {croppedBlobUrl && (
                    <div style={{ margin: "12px 0", textAlign: "center" }}>
                      <div style={{ fontWeight: 500, marginBottom: 6 }}>
                        Cropped Preview:
                      </div>
                      <img
                        src={croppedBlobUrl}
                        alt="Cropped preview"
                        style={{
                          maxWidth: "100%",
                          maxHeight: "150px",
                          border: "1px solid #eee",
                          borderRadius: "5px",
                          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                        }}
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div
                  style={{
                    width: "650px",
                    height: "300px",
                    border: "2px dashed #fd7e14",
                    borderRadius: "8px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#fff",
                  }}
                >
                  <p
                    style={{
                      color: "#d63384",
                      fontSize: "17px",
                      fontWeight: "500",
                    }}
                  >
                    Custom Labels Image Editor
                  </p>
                  <p
                    style={{
                      color: "#6c757d",
                      fontSize: "14px",
                      marginTop: "6px",
                    }}
                  >
                    Upload an image to see custom accessibility features
                  </p>
                </div>
              )}
            </div>
          )}
        </FileUploadWrapper>
      </div>
    );
  },
  args: {
    ariaLabels: {
      instruction:
        "Custom: Use arrow keys to navigate the image editing workspace",
      topLeftHandle: "Custom: Top-left corner handle",
      topRightHandle: "Custom: Top-right corner handle",
      bottomLeftHandle: "Custom: Bottom-left corner handle",
      bottomRightHandle: "Custom: Bottom-right corner handle",
      submitButton: "Custom: Finalize crop",
      closeButton: "Custom: Exit editor",
      imageCroppingArea: "Custom: Interactive image editing workspace",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Image editor with custom accessibility labels to demonstrate how aria-labels can be customized for different use cases, languages, or branding requirements.",
      },
    },
  },
};
