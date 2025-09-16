# Avatar & Banner Editor

A React-based image editor designed for creating social media avatars and banner images with crop, resize, and filter capabilities.

## Features

- **Dual Editor Modes**:
  - Avatar Editor: Circular crop area (1:1 ratio)
  - Banner Editor: Rectangular crop area (3:1 ratio)

- **Image Manipulation**:
  - Drag and drop file upload
  - Pan and zoom image positioning
  - Mouse wheel and pinch gestures for scaling
  - Real-time preview with crop boundaries

- **Image Filters**:
  - Brightness adjustment
  - Contrast control
  - Saturation modification
  - Blur effect
  - Sepia tone

- **Mobile Support**:
  - Touch gestures (pinch to zoom, pan to move)
  - Responsive design for all screen sizes
  - Touch-optimized controls

- **Export Options**:
  - Download edited image as PNG
  - High-quality output preserving edits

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

## Technical Details

- **Built with**: React 18 + Vite
- **Canvas Rendering**: HTML5 Canvas for real-time image manipulation
- **File Handling**: FileReader API for client-side image processing
- **Export**: Canvas.toBlob() for high-quality downloads
- **Dependencies**: file-saver for download functionality

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers with touch support
