import React, { useRef } from 'react';
import { X, Upload } from 'lucide-react';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
}

export function ImageUpload({ value, onChange }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 716800) {
        alert("File is too large. Please select an image under 700KB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(reader.result as string);
      };
      reader.readAsDataURL(file);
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
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-md border border-slate-300 transition-colors"
          >
            <Upload size={16} />
            Upload Image
          </button>
          <span className="text-xs text-slate-400">OR</span>
          <input
             type="url"
             value={value && value.startsWith('data:') ? '' : value}
             onChange={(e) => onChange(e.target.value)}
             placeholder="Paste image URL here"
             className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          />
        </div>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />
        <p className="text-xs text-slate-500">
          You can upload an image directly (max 700KB) or paste a link from any website (like ImgBB, LinkedIn, Facebook).
        </p>
      </div>
    </div>
  );
}
