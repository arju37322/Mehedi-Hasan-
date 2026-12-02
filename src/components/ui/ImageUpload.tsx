import React, { useRef, useState } from 'react';
import { X, Upload, Loader2 } from 'lucide-react';
import { stripLogoBackground } from '@/src/lib/logoProcessor';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  hideUrlInput?: boolean;
  buttonText?: string;
  helperText?: string;
  autoStripBackground?: boolean;
}

export function ImageUpload({
  value,
  onChange,
  hideUrlInput = false,
  buttonText = 'Upload Image',
  helperText,
  autoStripBackground = false,
}: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [processing, setProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10485760) {
      alert('File is too large. Please select an image under 10MB.');
      return;
    }

    setProcessing(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      const img = new Image();
      img.onload = async () => {
        try {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const max_size = autoStripBackground ? 512 : 1200;

          if (width > height) {
            if (width > max_size) {
              height *= max_size / width;
              width = max_size;
            }
          } else {
            if (height > max_size) {
              width *= max_size / height;
              height = max_size;
            }
          }

          canvas.width = Math.max(1, Math.round(width));
          canvas.height = Math.max(1, Math.round(height));
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

          const rawDataUrl = canvas.toDataURL(
            autoStripBackground ? 'image/png' : 'image/webp',
            autoStripBackground ? 1.0 : 0.72
          );

          if (autoStripBackground) {
            const stripped = await stripLogoBackground(rawDataUrl);
            onChange(stripped);
          } else {
            onChange(rawDataUrl);
          }
        } finally {
          setProcessing(false);
        }
      };
      img.onerror = () => setProcessing(false);
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="flex flex-col gap-2">
      {value && (
        <div className="relative w-max bg-slate-100 rounded-md p-1.5 border border-slate-200 shadow-sm">
          <img
            src={value}
            alt="Image Preview"
            className="h-28 w-auto max-w-[220px] object-contain rounded"
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute -top-2 -right-2 bg-white text-slate-500 hover:text-red-500 rounded-full p-1 shadow-md border border-slate-200 transition-colors"
            title="Remove Image"
          >
            <X size={16} />
          </button>
        </div>
      )}
      <div className="flex flex-col gap-3 mt-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={processing}
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-60 text-slate-700 text-sm font-medium rounded-md border border-slate-300 transition-colors"
          >
            {processing ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Upload size={16} />
            )}
            {processing ? 'Processing...' : buttonText}
          </button>
          {!hideUrlInput && (
            <>
              <span className="text-xs text-slate-400">OR</span>
              <input
                type="url"
                value={value && value.startsWith('data:') ? '' : value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Paste image URL here"
                className="flex h-10 w-full sm:flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              />
            </>
          )}
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        <p className="text-xs text-slate-500">
          {helperText
            ? helperText
            : hideUrlInput
              ? 'Upload image file directly (PNG, JPG, WebP). Auto-compressed.'
              : 'You can upload an image directly (auto-compressed) or paste a direct image URL.'}
        </p>
      </div>
    </div>
  );
}
