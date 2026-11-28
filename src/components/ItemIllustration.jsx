import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

export default function ItemIllustration({ svgType, imagePath, alt, size, className = "" }) {
  const [failedSrc, setFailedSrc] = useState(null);

  const currentSrc = imagePath || `/images/${svgType}.jpg`;
  const hasError = failedSrc === currentSrc;

  if (!hasError) {
    const dimensionStyle = size
      ? { width: `${size}px`, height: `${size}px` }
      : undefined;

    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-white ${className}`}
        style={dimensionStyle}
      >
        <img
          key={currentSrc}
          src={currentSrc}
          alt={alt || svgType}
          loading="eager"
          decoding="async"
          onError={() => setFailedSrc(currentSrc)}
          className="w-full h-full object-contain select-none transition-transform duration-300"
        />
      </div>
    );
  }

  const fallbackSize = size || 96;

  return (
    <div
      className={`relative flex items-center justify-center rounded-2xl bg-slate-100 dark:bg-zinc-800 border border-black/[0.06] dark:border-white/[0.08] text-slate-400 ${className}`}
      style={{ width: `${fallbackSize}px`, height: `${fallbackSize}px` }}
    >
      <ImageOff className="w-8 h-8 opacity-60" />
    </div>
  );
}
