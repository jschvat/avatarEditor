/**
 * ImageUpload Component
 *
 * A drag-and-drop file upload component with click-to-select fallback.
 * Handles image file validation, preview generation, and provides visual feedback.
 *
 * Features:
 * - Drag and drop file upload
 * - Click to select files
 * - File type validation (images only)
 * - Visual feedback for drag states
 * - Automatic Base64 conversion
 * - Error handling
 *
 * @component
 * @version 1.0.0
 */

import { useState, useRef } from 'react';

/**
 * ImageUpload Component
 *
 * @param {Object} props - Component props
 * @param {Function} props.onImageUpload - Callback when image is uploaded (imageData, file) => void
 * @param {string} props.acceptedTypes - File types to accept (default: 'image/*')
 */
const ImageUpload = ({ onImageUpload, acceptedTypes = 'image/*' }) => {
  // State for visual feedback during drag operations
  const [dragActive, setDragActive] = useState(false);

  // Reference to hidden file input element
  const fileInputRef = useRef(null);

  /**
   * Handles drag events and updates visual state
   * @param {DragEvent} e - Drag event
   */
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  /**
   * Handles file drop and processes the first file
   * @param {DragEvent} e - Drop event
   */
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  /**
   * Processes uploaded file, validates it, and converts to Base64
   * @param {File} file - The uploaded file
   */
  const handleFile = (file) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Convert to Base64 and trigger callback
    const reader = new FileReader();
    reader.onload = (e) => {
      onImageUpload(e.target.result, file);
    };
    reader.readAsDataURL(file);
  };

  /**
   * Handles file input change from click-to-select
   * @param {Event} e - Input change event
   */
  const handleInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFile(file);
    }
  };

  /**
   * Opens the hidden file input dialog
   */
  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="image-upload-container">
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedTypes}
        onChange={handleInputChange}
        style={{ display: 'none' }}
      />

      <div
        className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        <div className="upload-content">
          <div className="upload-icon">📁</div>
          <p>Drop an image here or click to select</p>
          <span className="upload-hint">Supports JPG, PNG, WebP</span>
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;