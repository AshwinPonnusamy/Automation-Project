import React, { useRef } from 'react';
import { FileUp, FileText, X } from 'lucide-react';

export default function FileUploader({ label = 'Upload file', fileInfo, onFileSelect, accept = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx' }) {
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    const ext = file.name.split('.').pop()?.toUpperCase() || 'PDF';
    const sizeMB = file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    onFileSelect({ fileName: file.name, fileSize: sizeMB, fileType: ext });
  };

  return (
    <div>
      {label && <label className="mb-1.5 block text-sm font-medium text-ink">{label}</label>}
      {fileInfo?.fileName ? (
        <div className="flex items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/50 px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <FileText className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{fileInfo.fileName}</p>
              <p className="text-xs text-ink-muted">
                {fileInfo.fileType} · {fileInfo.fileSize}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onFileSelect({ fileName: '', fileSize: '', fileType: 'PDF' })}
            aria-label="Remove file"
            className="rounded-lg p-1.5 text-ink-subtle hover:bg-white hover:text-rose-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const f = e.dataTransfer.files?.[0];
            if (f) handleFile(f);
          }}
          onClick={() => inputRef.current?.click()}
          className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-canvas/60 px-4 py-6 text-center transition-colors hover:border-indigo-400"
        >
          <FileUp className="h-6 w-6 text-indigo-500" />
          <p className="mt-2 text-sm font-medium text-ink">Click or drag document here</p>
          <p className="mt-0.5 text-xs text-ink-subtle">PDF, DOCX, XLSX, or PPTX up to 25MB</p>
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
        }}
      />
    </div>
  );
}
