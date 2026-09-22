import React, { useRef } from 'react';
import { X, Upload } from 'lucide-react';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  hideUrlInput?: boolean;
  buttonText?: string;
  helperText?: string;
}

export function ImageUpload({ 
  value, 
  onChange, 
  hideUrlInput = false,
  buttonText = "Upload Image",
  helperText
}: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10485760) {
        alert("File is too large. Please select an image under 10MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const max_size = 1200;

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

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          const dataUrl = canvas.toDataURL('image/webp', 0.6);
          onChange(dataUrl);
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {value && (
        <div className="relative w-max">
          <img src={value} alt="Image Preview" className="h-32 w-auto object-cover rounded-md border border-slate-200 shadow-sm" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute -top-2 -right-2 bg-white text-slate-500 hover:text-red-500 rounded-full p-1 shadow-md border border-slate-200 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      )}
      <div className="flex flex-col gap-3 mt-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-md border border-slate-300 transition-colors"
          >
            <Upload size={16} />
            {buttonText}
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
          {helperText ? helperText : hideUrlInput 
            ? "Upload image file directly (PNG, JPG, WebP). Auto-compressed." 
            : "You can upload an image directly (auto-compressed) or paste a link from any website (like ImgBB, LinkedIn, Facebook)."}
        </p>
      </div>
    </div>
  );
}
