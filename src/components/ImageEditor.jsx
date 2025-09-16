/**
 * ImageEditor Component
 *
 * A simplified canvas-based image editor for basic avatar and banner editing.
 * This component provides core editing functionality with responsive canvas sizing.
 *
 * Features:
 * - Responsive canvas dimensions based on screen size
 * - Drag and zoom interactions (mouse and touch)
 * - Basic filter controls (brightness, contrast, saturation, blur, sepia)
 * - Download functionality
 * - Reset to original state
 *
 * @component
 * @version 1.0.0
 */

import { useState, useRef, useEffect } from 'react';
import { saveAs } from 'file-saver';

/**
 * ImageEditor Component
 *
 * @param {Object} props - Component props
 * @param {string} props.imageData - Base64 image data or URL to edit
 * @param {string} props.editorType - 'avatar' (circular) or 'banner' (rectangular)
 * @param {Function} props.onClose - Callback when editor is closed
 */
const ImageEditor = ({ imageData, editorType = 'avatar', onClose }) => {
  const canvasRef = useRef(null);
  const [image, setImage] = useState(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [lastTouchDistance, setLastTouchDistance] = useState(0);
  const [filters, setFilters] = useState({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    sepia: 0
  });

  // Responsive canvas dimensions based on screen size
  const getCanvasDimensions = () => {
    const screenWidth = window.innerWidth;

    if (screenWidth >= 1400) {
      // Extra large screens
      return editorType === 'avatar'
        ? { width: 350, height: 350, isCircle: true }
        : { width: 600, height: 200, isCircle: false };
    } else if (screenWidth >= 1200) {
      // Large screens
      return editorType === 'avatar'
        ? { width: 300, height: 300, isCircle: true }
        : { width: 500, height: 167, isCircle: false };
    } else {
      // Default/smaller screens
      return editorType === 'avatar'
        ? { width: 250, height: 250, isCircle: true }
        : { width: 400, height: 133, isCircle: false };
    }
  };

  const [dimensions, setDimensions] = useState(getCanvasDimensions);

  // Update dimensions on window resize
  useEffect(() => {
    const handleResize = () => {
      setDimensions(getCanvasDimensions());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [editorType]);

  useEffect(() => {
    if (imageData) {
      const img = new Image();
      img.onload = () => {
        setImage(img);
        centerImage(img);
      };
      img.src = imageData;
    }
  }, [imageData]);

  const centerImage = (img) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const scaleX = dimensions.width / img.width;
    const scaleY = dimensions.height / img.height;
    const initialScale = Math.max(scaleX, scaleY);

    setScale(initialScale);
    setPosition({
      x: (dimensions.width - img.width * initialScale) / 2,
      y: (dimensions.height - img.height * initialScale) / 2
    });
  };

  const drawImage = () => {
    const canvas = canvasRef.current;
    if (!canvas || !image) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, dimensions.width, dimensions.height);

    ctx.save();

    ctx.filter = `
      brightness(${filters.brightness}%)
      contrast(${filters.contrast}%)
      saturate(${filters.saturation}%)
      blur(${filters.blur}px)
      sepia(${filters.sepia}%)
    `;

    ctx.drawImage(
      image,
      position.x,
      position.y,
      image.width * scale,
      image.height * scale
    );

    ctx.restore();

    if (dimensions.isCircle) {
      ctx.globalCompositeOperation = 'destination-in';
      ctx.beginPath();
      ctx.arc(dimensions.width / 2, dimensions.height / 2, dimensions.width / 2, 0, 2 * Math.PI);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';

      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(dimensions.width / 2, dimensions.height / 2, dimensions.width / 2 - 1.5, 0, 2 * Math.PI);
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.strokeRect(1.5, 1.5, dimensions.width - 3, dimensions.height - 3);
    }
  };

  useEffect(() => {
    drawImage();
  }, [image, position, scale, filters]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    const rect = canvasRef.current.getBoundingClientRect();
    setDragStart({
      x: e.clientX - rect.left - position.x,
      y: e.clientY - rect.top - position.y
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const rect = canvasRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left - dragStart.x,
      y: e.clientY - rect.top - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const getTouchDistance = (touches) => {
    if (touches.length < 2) return 0;
    const touch1 = touches[0];
    const touch2 = touches[1];
    return Math.sqrt(
      Math.pow(touch2.clientX - touch1.clientX, 2) +
      Math.pow(touch2.clientY - touch1.clientY, 2)
    );
  };

  const handleTouchStart = (e) => {
    e.preventDefault();

    if (e.touches.length === 1) {
      const touch = e.touches[0];
      const rect = canvasRef.current.getBoundingClientRect();
      setIsDragging(true);
      setDragStart({
        x: touch.clientX - rect.left - position.x,
        y: touch.clientY - rect.top - position.y
      });
    } else if (e.touches.length === 2) {
      setIsDragging(false);
      setLastTouchDistance(getTouchDistance(e.touches));
    }
  };

  const handleTouchMove = (e) => {
    e.preventDefault();

    if (e.touches.length === 1 && isDragging) {
      const touch = e.touches[0];
      const rect = canvasRef.current.getBoundingClientRect();
      setPosition({
        x: touch.clientX - rect.left - dragStart.x,
        y: touch.clientY - rect.top - dragStart.y
      });
    } else if (e.touches.length === 2) {
      const currentDistance = getTouchDistance(e.touches);
      if (lastTouchDistance > 0) {
        const scaleChange = currentDistance / lastTouchDistance;
        const newScale = Math.max(0.1, Math.min(5, scale * scaleChange));
        setScale(newScale);
      }
      setLastTouchDistance(currentDistance);
    }
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    const newScale = Math.max(0.1, Math.min(5, scale + delta));
    setScale(newScale);
  };

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const resetImage = () => {
    if (image) {
      centerImage(image);
      setFilters({
        brightness: 100,
        contrast: 100,
        saturation: 100,
        blur: 0,
        sepia: 0
      });
    }
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    canvas.toBlob((blob) => {
      saveAs(blob, `${editorType}-edited.png`);
    });
  };

  return (
    <div className="image-editor-container">
      <div className="editor-header">
        <h2>Edit {editorType === 'avatar' ? 'Avatar' : 'Banner'}</h2>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>

      <div className="editor-content">
        <div className="canvas-container">
          <canvas
            ref={canvasRef}
            width={dimensions.width}
            height={dimensions.height}
            className={`editor-canvas ${dimensions.isCircle ? 'circle' : 'rectangle'}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={() => {
              setIsDragging(false);
              setLastTouchDistance(0);
            }}
            onWheel={handleWheel}
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          />

          <div className="canvas-controls">
            <label>
              Scale: {scale.toFixed(2)}x
              <input
                type="range"
                min="0.1"
                max="3"
                step="0.1"
                value={scale}
                onChange={(e) => setScale(parseFloat(e.target.value))}
              />
            </label>
          </div>
        </div>

        <div className="filters-panel">
          <h3>Filters</h3>

          <label>
            Brightness: {filters.brightness}%
            <input
              type="range"
              min="0"
              max="200"
              value={filters.brightness}
              onChange={(e) => handleFilterChange('brightness', parseInt(e.target.value))}
            />
          </label>

          <label>
            Contrast: {filters.contrast}%
            <input
              type="range"
              min="0"
              max="200"
              value={filters.contrast}
              onChange={(e) => handleFilterChange('contrast', parseInt(e.target.value))}
            />
          </label>

          <label>
            Saturation: {filters.saturation}%
            <input
              type="range"
              min="0"
              max="200"
              value={filters.saturation}
              onChange={(e) => handleFilterChange('saturation', parseInt(e.target.value))}
            />
          </label>

          <label>
            Blur: {filters.blur}px
            <input
              type="range"
              min="0"
              max="10"
              value={filters.blur}
              onChange={(e) => handleFilterChange('blur', parseInt(e.target.value))}
            />
          </label>

          <label>
            Sepia: {filters.sepia}%
            <input
              type="range"
              min="0"
              max="100"
              value={filters.sepia}
              onChange={(e) => handleFilterChange('sepia', parseInt(e.target.value))}
            />
          </label>
        </div>
      </div>

      <div className="editor-actions">
        <button onClick={resetImage}>Reset</button>
        <button onClick={downloadImage} className="primary">Download</button>
      </div>
    </div>
  );
};

export default ImageEditor;