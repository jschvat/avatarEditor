# AvatarEditor Component Usage Guide

## Installation

```bash
npm install file-saver
```

## Basic Usage

### Simple Avatar Editor

```jsx
import { AvatarEditor } from './components';

function MyApp() {
  const [imageData, setImageData] = useState(null);

  const handleSave = (blob, data) => {
    // Upload to your server or save locally
    console.log('Saved:', { blob, data });
  };

  return (
    <AvatarEditor
      imageData={imageData}
      editorType="avatar"
      onSave={handleSave}
      onCancel={() => setImageData(null)}
    />
  );
}
```

### Banner Editor

```jsx
<AvatarEditor
  imageData={imageData}
  editorType="banner"
  width={600}
  height={200}
  onSave={handleSave}
/>
```

## Advanced Usage

### Custom Styling

```jsx
<AvatarEditor
  imageData={imageData}
  primaryColor="#ff6b6b"
  backgroundColor="#f1f3f4"
  borderColor="#333"
  className="my-custom-editor"
/>
```

### Custom Labels

```jsx
<AvatarEditor
  imageData={imageData}
  labels={{
    title: 'Edit Profile Picture',
    brightness: 'Luminosité',
    contrast: 'Contraste',
    saturation: 'Saturation',
    reset: 'Réinitialiser',
    download: 'Télécharger'
  }}
/>
```

### Minimal UI

```jsx
<AvatarEditor
  imageData={imageData}
  showFilters={false}
  showDownload={false}
  showClose={false}
  onSave={handleSave}
/>
```

### With Upload Component

```jsx
import { AvatarEditor, ImageUpload } from './components';

function CompleteEditor() {
  const [imageData, setImageData] = useState(null);
  const [editorType, setEditorType] = useState('avatar');

  const handleImageUpload = (data, file) => {
    setImageData(data);
  };

  const handleSave = (blob, metadata) => {
    // Handle the saved image
    const formData = new FormData();
    formData.append('image', blob);
    formData.append('metadata', JSON.stringify(metadata));

    // Upload to your API
    fetch('/api/upload-avatar', {
      method: 'POST',
      body: formData
    });
  };

  return (
    <div>
      {!imageData ? (
        <>
          <label>
            <input
              type="radio"
              value="avatar"
              checked={editorType === 'avatar'}
              onChange={(e) => setEditorType(e.target.value)}
            />
            Avatar
          </label>
          <label>
            <input
              type="radio"
              value="banner"
              checked={editorType === 'banner'}
              onChange={(e) => setEditorType(e.target.value)}
            />
            Banner
          </label>
          <ImageUpload onImageUpload={handleImageUpload} />
        </>
      ) : (
        <AvatarEditor
          imageData={imageData}
          editorType={editorType}
          onSave={handleSave}
          onCancel={() => setImageData(null)}
        />
      )}
    </div>
  );
}
```

## Props API

### Core Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `imageData` | `string \| null` | `null` | Base64 image data or image URL |
| `editorType` | `'avatar' \| 'banner'` | `'avatar'` | Type of editor (circular or rectangular crop) |
| `onSave` | `(blob: Blob, data: Object) => void` | `() => {}` | Called when user saves the image |
| `onCancel` | `() => void` | `() => {}` | Called when user closes the editor |

### Customization Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `width` | `number` | `300` | Canvas width in pixels |
| `height` | `number` | `300` | Canvas height in pixels |
| `quality` | `number` | `0.9` | Image export quality (0-1) |
| `format` | `'png' \| 'jpeg' \| 'webp'` | `'png'` | Export format |
| `className` | `string` | `''` | Additional CSS class |

### UI Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showFilters` | `boolean` | `true` | Show filter controls |
| `showDownload` | `boolean` | `true` | Show download button |
| `showReset` | `boolean` | `true` | Show reset button |
| `showClose` | `boolean` | `true` | Show close button |

### Callback Props

| Prop | Type | Description |
|------|------|-------------|
| `onChange` | `(data: Object) => void` | Called on every change |
| `onLoad` | `(image: HTMLImageElement) => void` | Called when image loads |
| `onError` | `(error: Event) => void` | Called on image load error |

### Style Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `backgroundColor` | `string` | `'#f8f9fa'` | Background color |
| `borderColor` | `string` | `'#fff'` | Border color |
| `primaryColor` | `string` | `'#667eea'` | Primary theme color |

## Events

### onSave Data Structure

```javascript
{
  blob: Blob, // The image as a Blob
  filters: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    sepia: 0
  },
  scale: 1.5,
  position: { x: 10, y: 20 },
  dimensions: { width: 300, height: 300, isCircle: true },
  format: 'png',
  quality: 0.9
}
```

### onChange Data Structure

```javascript
{
  canvas: HTMLCanvasElement, // Direct canvas reference
  filters: { /* filter values */ },
  scale: 1.5,
  position: { x: 10, y: 20 },
  dimensions: { width: 300, height: 300, isCircle: true }
}
```

## Mobile Gestures

- **Pinch to zoom**: Use two fingers to scale the image
- **Pan**: Single finger drag to move the image
- **Mouse wheel**: Scroll to zoom on desktop

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers with touch support

## CSS Custom Properties

You can override these CSS variables for global styling:

```css
.avatar-editor-container {
  --primary-color: #your-color;
  --bg-color: #your-bg-color;
}
```

## Integration Examples

### With React Router

```jsx
import { useNavigate } from 'react-router-dom';

function EditProfile() {
  const navigate = useNavigate();

  const handleSave = async (blob) => {
    // Save to server
    await uploadAvatar(blob);
    navigate('/profile');
  };

  return (
    <AvatarEditor
      imageData={userImage}
      onSave={handleSave}
      onCancel={() => navigate('/profile')}
    />
  );
}
```

### With State Management (Redux/Zustand)

```jsx
const ProfileEditor = () => {
  const { user, updateAvatar } = useUserStore();

  const handleSave = (blob, data) => {
    updateAvatar(blob, data);
  };

  return (
    <AvatarEditor
      imageData={user.tempAvatar}
      onSave={handleSave}
      onChange={(data) => {
        // Real-time preview updates
        console.log('Preview update:', data);
      }}
    />
  );
};
```