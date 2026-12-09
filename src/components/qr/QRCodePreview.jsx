import React, { useMemo, useRef } from 'react';
import { Download } from 'lucide-react';

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildQRMatrix(value) {
  const size = 25;
  const grid = Array.from({ length: size }, () => Array(size).fill(false));
  const reserved = Array.from({ length: size }, () => Array(size).fill(false));

  const markFinder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = r0 + r;
        const cc = c0 + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        reserved[rr][cc] = true;
        if (r >= 0 && r <= 6 && c >= 0 && c <= 6) {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[rr][cc] = isBorder || isCenter;
        }
      }
    }
  };

  markFinder(0, 0);
  markFinder(0, size - 7);
  markFinder(size - 7, 0);

  // Alignment pattern at (16, 16)
  for (let r = 14; r <= 18; r++) {
    for (let c = 14; c <= 18; c++) {
      reserved[r][c] = true;
      const isBorder = r === 14 || r === 18 || c === 14 || c === 18;
      const isCenter = r === 16 && c === 16;
      grid[r][c] = isBorder || isCenter;
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    reserved[6][i] = true;
    reserved[i][6] = true;
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  let seed = hashString(value || 'https://oneqr.io/kova-roasters');
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (reserved[r][c]) continue;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      grid[r][c] = (seed & 1) === 1;
    }
  }

  return { size, grid };
}

export default function QRCodePreview({
  value = 'https://oneqr.io/kova-roasters',
  fgColor = '#111322',
  bgColor = '#FFFFFF',
  size = 220,
  cornerStyle = 'rounded',
  label,
  showDownloadButtons = false,
  className = '',
}) {
  const svgRef = useRef(null);
  const { size: gridSize, grid } = useMemo(() => buildQRMatrix(value), [value]);

  const downloadSVG = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgRef.current);
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(label || 'oneqr-code').toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadPNG = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgRef.current);
    const img = new Image();
    const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = size * 2;
      canvas.height = size * 2;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `${(label || 'oneqr-code').toLowerCase().replace(/\s+/g, '-')}.png`;
      a.click();
    };
    img.src = url;
  };

  const pad = 2;
  const viewBoxSize = gridSize + pad * 2;

  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <div
        className="rounded-2xl border border-border p-4 shadow-card"
        style={{ backgroundColor: bgColor }}
      >
        <svg
          ref={svgRef}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
          role="img"
          aria-label={`QR Code for ${value}`}
          className="block max-w-full h-auto"
        >
          <rect width={viewBoxSize} height={viewBoxSize} fill={bgColor} />
          {grid.map((row, r) =>
            row.map((filled, c) => {
              if (!filled) return null;
              if (cornerStyle === 'dots') {
                return (
                  <circle
                    key={`${r}-${c}`}
                    cx={c + pad + 0.5}
                    cy={r + pad + 0.5}
                    r={0.42}
                    fill={fgColor}
                  />
                );
              }
              return (
                <rect
                  key={`${r}-${c}`}
                  x={c + pad + 0.04}
                  y={r + pad + 0.04}
                  width={0.92}
                  height={0.92}
                  rx={cornerStyle === 'rounded' ? 0.24 : 0}
                  fill={fgColor}
                />
              );
            })
          )}
        </svg>
      </div>
      {label && <p className="mt-2.5 text-xs font-medium text-ink-muted">{label}</p>}
      {showDownloadButtons && (
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={downloadPNG}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            Download PNG
          </button>
          <button
            type="button"
            onClick={downloadSVG}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 py-2 text-xs font-medium text-ink hover:bg-slate-50 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            Download SVG
          </button>
        </div>
      )}
    </div>
  );
}
