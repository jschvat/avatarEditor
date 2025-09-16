# Avatar & Banner Editor

A comprehensive React-based image editor designed for creating social media avatars and banner images with advanced editing capabilities, responsive design, and smooth touch interactions.

## ✨ Features

### 🎭 Dual Editor Modes
- **Avatar Editor**: Circular crop area (1:1 ratio) perfect for profile pictures
- **Banner Editor**: Rectangular crop area (3:1 ratio) ideal for social media banners

### 🖼️ Advanced Image Manipulation
- **Drag & Drop Upload**: Intuitive file upload with visual feedback
- **Pan & Zoom**: Precise image positioning with mouse and touch support
- **Gesture Controls**: Mouse wheel and pinch-to-zoom for smooth scaling
- **Boundary Protection**: Smart constraints prevent image from going out of bounds
- **Real-time Preview**: Instant visual feedback with crop boundaries

### 🎨 Comprehensive Filter System
- **10 Preset Filters**: Vintage, Dramatic, Cool, Warm, B&W, Sunset, Ocean, Forest, Retro
- **Manual Controls**:
  - Brightness (0-200%)
  - Contrast (0-200%)
  - Saturation (0-200%)
  - Blur (0-10px)
  - Sepia (0-100%)
  - Hue Rotation (0-360°)
  - Invert (0-100%)
  - Grayscale (0-100%)
  - Opacity (0-100%)

### ✨ Special Effects
- **Vignette Effect**: Subtle darkening around edges
- **Glow Effect**: Radial glow for artistic appeal
- **Noise Effect**: Film grain for vintage look

### 📱 Mobile-First Design
- **Touch Gestures**: Full support for pinch-to-zoom and drag
- **Responsive Layout**: Scales from mobile to ultra-wide screens
- **Touch-Optimized Controls**: Large, accessible interface elements
- **Non-Passive Events**: Smooth scrolling prevention during editing

### 💾 Export & Integration
- **Multiple Formats**: PNG, JPEG, WebP support
- **High Quality**: Configurable quality settings
- **Callback Support**: Extensive event system for integration
- **Reusable Component**: Easy to integrate into existing React apps

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Usage

1. **Select Editor Type**: Choose between Avatar (1:1) or Banner (3:1) format
2. **Upload Image**: Drag & drop or click to select an image file
3. **Edit Image**:
   - Use mouse wheel or pinch gestures to zoom
   - Click and drag to reposition the image
   - Adjust filters using the control panel
4. **Download**: Click "Download" to save your edited image

## 🚀 Component API

### AvatarEditor Props

```jsx
import { AvatarEditor } from './components';

<AvatarEditor
  // Core props
  imageData="data:image/jpeg;base64,..."  // Base64 image data or URL
  editorType="avatar"                     // 'avatar' | 'banner'
  onSave={(blob, data) => {}}            // Callback when user saves
  onCancel={() => {}}                    // Callback when user cancels

  // Customization
  width={300}                            // Override canvas width
  height={300}                           // Override canvas height
  quality={0.9}                          // Export quality (0-1)
  format="png"                           // 'png' | 'jpeg' | 'webp'
  className="custom-editor"              // Additional CSS classes

  // UI Controls
  showFilters={true}                     // Show filter panel
  showDownload={true}                    // Show download button
  showReset={true}                       // Show reset button
  showClose={true}                       // Show close button

  // Callbacks
  onChange={(data) => {}}                // Called on any change
  onLoad={() => {}}                      // Called when image loads
  onError={(error) => {}}                // Called on errors

  // Styling
  backgroundColor="#f8f9fa"              // Background color
  borderColor="#fff"                     // Border color
  primaryColor="#667eea"                 // Primary theme color

  // Labels (for internationalization)
  labels={{
    title: 'Edit Image',
    brightness: 'Brightness',
    contrast: 'Contrast',
    // ... other labels
  }}
/>
```

### ImageUpload Props

```jsx
import { ImageUpload } from './components';

<ImageUpload
  onImageUpload={(imageData, file) => {}} // Required callback
  acceptedTypes="image/*"                 // File type filter
/>
```

## 🔧 Integration Examples

### Basic Usage

```jsx
import React, { useState } from 'react';
import { AvatarEditor, ImageUpload } from '@your-org/react-avatar-editor';

function MyApp() {
  const [imageData, setImageData] = useState(null);
  const [showEditor, setShowEditor] = useState(false);

  const handleImageUpload = (imageData, file) => {
    setImageData(imageData);
    setShowEditor(true);
  };

  const handleSave = (blob, data) => {
    // Upload to your server or handle as needed
    console.log('Saved image:', blob);
    setShowEditor(false);
  };

  return (
    <div>
      {!showEditor && (
        <ImageUpload onImageUpload={handleImageUpload} />
      )}

      {showEditor && (
        <AvatarEditor
          imageData={imageData}
          editorType="avatar"
          onSave={handleSave}
          onCancel={() => setShowEditor(false)}
        />
      )}
    </div>
  );
}
```

### Advanced Configuration

```jsx
<AvatarEditor
  imageData={imageData}
  editorType="banner"
  width={600}
  height={200}
  quality={0.95}
  format="jpeg"
  primaryColor="#ff6b6b"
  showFilters={true}
  onChange={(data) => {
    // Auto-save or live preview
    console.log('Image changed:', data);
  }}
  onSave={(blob, data) => {
    // Custom save logic
    const formData = new FormData();
    formData.append('image', blob, 'banner.jpg');
    fetch('/api/upload', {
      method: 'POST',
      body: formData
    });
  }}
  labels={{
    title: 'Customize Your Banner',
    download: 'Save Changes',
    reset: 'Start Over'
  }}
/>
```

## 🛠️ Technical Details

### Architecture
- **Framework**: React 18 with Hooks
- **Build Tool**: Vite for fast development and building
- **Canvas Rendering**: HTML5 Canvas API for real-time image manipulation
- **File Handling**: FileReader API for client-side image processing
- **Event System**: Non-passive event listeners for smooth touch/scroll interaction
- **Performance**: RequestAnimationFrame for smooth animations and rendering

### Dependencies
- `react` (18+): Core React library
- `file-saver`: Cross-browser file download functionality
- No other runtime dependencies!

### Browser Compatibility
- **Desktop**: Chrome/Edge 88+, Firefox 85+, Safari 14+
- **Mobile**: iOS Safari 14+, Chrome Mobile 88+, Samsung Internet 15+
- **Features**: Full touch gesture support, responsive design, hardware acceleration

### File Support
- **Input Formats**: JPEG, PNG, WebP, GIF, BMP, SVG
- **Output Formats**: PNG (default), JPEG, WebP
- **Size Limits**: Browser-dependent (typically ~100MB+)
- **Performance**: Optimized for images up to 4K resolution
