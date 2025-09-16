import { ReactNode } from 'react';

export interface AvatarEditorFilters {
  brightness: number;
  contrast: number;
  saturation: number;
  blur: number;
  sepia: number;
}

export interface AvatarEditorPosition {
  x: number;
  y: number;
}

export interface AvatarEditorDimensions {
  width: number;
  height: number;
  isCircle: boolean;
}

export interface AvatarEditorLabels {
  title?: string;
  brightness?: string;
  contrast?: string;
  saturation?: string;
  blur?: string;
  sepia?: string;
  scale?: string;
  reset?: string;
  download?: string;
  close?: string;
}

export interface AvatarEditorChangeData {
  canvas: HTMLCanvasElement;
  filters: AvatarEditorFilters;
  scale: number;
  position: AvatarEditorPosition;
  dimensions: AvatarEditorDimensions;
}

export interface AvatarEditorSaveData {
  filters: AvatarEditorFilters;
  scale: number;
  position: AvatarEditorPosition;
  dimensions: AvatarEditorDimensions;
  format: string;
  quality: number;
}

export interface AvatarEditorProps {
  // Core props
  imageData?: string | null;
  editorType?: 'avatar' | 'banner';
  onSave?: (blob: Blob, data: AvatarEditorSaveData) => void;
  onCancel?: () => void;

  // Customization props
  width?: number;
  height?: number;
  quality?: number;
  format?: 'png' | 'jpeg' | 'webp';
  className?: string;

  // UI props
  showFilters?: boolean;
  showDownload?: boolean;
  showReset?: boolean;
  showClose?: boolean;

  // Callback props
  onChange?: (data: AvatarEditorChangeData) => void;
  onLoad?: (image: HTMLImageElement) => void;
  onError?: (error: Event) => void;

  // Style customization
  backgroundColor?: string;
  borderColor?: string;
  primaryColor?: string;

  // Labels
  labels?: AvatarEditorLabels;
}

declare const AvatarEditor: React.FC<AvatarEditorProps>;

export default AvatarEditor;