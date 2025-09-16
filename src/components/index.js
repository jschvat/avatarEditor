// Export all components for easy importing
export { default as AvatarEditor } from './AvatarEditor.jsx';
export { default as ImageUpload } from './ImageUpload.jsx';
export { default as ImageEditor } from './ImageEditor.jsx';

// Re-export with named exports for convenience
import AvatarEditor from './AvatarEditor.jsx';
import ImageUpload from './ImageUpload.jsx';
import ImageEditor from './ImageEditor.jsx';

export {
  AvatarEditor as Avatar,
  AvatarEditor as Banner,
  ImageUpload as Upload
};

// Default export for simple usage
export default AvatarEditor;