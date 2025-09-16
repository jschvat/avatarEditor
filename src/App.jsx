import { useState } from 'react'
import { AvatarEditor, ImageUpload } from './components'
import './App.css'

function App() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [editorType, setEditorType] = useState('avatar');
  const [showEditor, setShowEditor] = useState(false);

  const handleImageUpload = (imageData, file) => {
    setUploadedImage(imageData);
    setUploadedFile(file);
    setShowEditor(true);
  };

  const handleSave = (blob, data) => {
    console.log('Saved image:', { blob, data });
    // Here you would typically upload to your server
    // For demo, we'll just close the editor
    setShowEditor(false);
    setUploadedImage(null);
  };

  const closeEditor = () => {
    setShowEditor(false);
    setUploadedImage(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Avatar & Banner Editor</h1>
        <p>Upload and edit images for your social media profiles</p>
        <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
          Complete React component ready for integration
        </p>
      </header>

      {!showEditor && (
        <div className="main-content">
          <div className="editor-type-selector">
            <label>
              <input
                type="radio"
                name="editorType"
                value="avatar"
                checked={editorType === 'avatar'}
                onChange={(e) => setEditorType(e.target.value)}
              />
              Avatar (1:1 ratio)
            </label>
            <label>
              <input
                type="radio"
                name="editorType"
                value="banner"
                checked={editorType === 'banner'}
                onChange={(e) => setEditorType(e.target.value)}
              />
              Banner (3:1 ratio)
            </label>
          </div>

          <ImageUpload onImageUpload={handleImageUpload} />

          <div className="demo-info">
            <h3>Features Demo</h3>
            <ul>
              <li>✅ Drag & drop image upload</li>
              <li>✅ Mouse wheel + pinch gestures for zoom</li>
              <li>✅ Drag to reposition image</li>
              <li>✅ Real-time filters (brightness, contrast, etc.)</li>
              <li>✅ Mobile-responsive with touch support</li>
              <li>✅ Download or save via callback</li>
            </ul>
          </div>
        </div>
      )}

      {showEditor && uploadedImage && (
        <AvatarEditor
          imageData={uploadedImage}
          editorType={editorType}
          onSave={handleSave}
          onCancel={closeEditor}
          onChange={(data) => {
            // Real-time changes - you could use this for live previews
            console.log('Editor change:', data);
          }}
          // Custom styling example
          primaryColor="#667eea"
          labels={{
            title: `Edit ${editorType === 'avatar' ? 'Avatar' : 'Banner'}`,
            download: '💾 Download',
            reset: '🔄 Reset'
          }}
        />
      )}
    </div>
  )
}

export default App
