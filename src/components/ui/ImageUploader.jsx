import React, { useRef } from 'react';
import { ImagePlus, X } from 'lucide-react';

export default function ImageUploader({ label, value, onChange, aspect = 'square', hint }) {
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') onChange(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      {label && <label className="mb-1.5 block text-sm font-medium text-ink">{label}</label>}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const f = e.dataTransfer.files?.[0];
          if (f) handleFile(f);
        }}
        className={`relative overflow-hidden rounded-xl border border-dashed border-border-strong bg-canvas/60 transition-colors hover:border-indigo-400 ${
          aspect === 'wide' ? 'h-36' : 'h-32 w-32'
        }`}
      >
        {value ? (
          <>
            <img src={value} alt={label || 'Uploaded preview'} className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center gap-2 bg-ink/40 opacity-0 transition-opacity hover:opacity-100">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-ink shadow"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={() => onChange('')}
                aria-label="Remove image"
                className="rounded-lg bg-rose-600 p-1.5 text-white shadow"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-3 text-center text-xs text-ink-muted"
          >
            <ImagePlus className="h-5 w-5 text-indigo-500" />
            <span className="font-medium text-ink">Upload image</span>
            <span className="text-[11px] text-ink-subtle">PNG, JPG up to 5MB</span>
          </button>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
      </div>
      {hint && <p className="mt-1 text-xs text-ink-subtle">{hint}</p>}
    </div>
  );
}
