import React, { useState } from 'react';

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
          className="w-full h-full object-contain rounded-2xl transition-transform duration-300"
        />
      </div>
    );
  }

  const fallbackSize = size || 120;

  return (
    <div
      className={`relative flex items-center justify-center rounded-2xl bg-amber-50 border border-amber-200 ${className}`}
      style={{ width: `${fallbackSize}px`, height: `${fallbackSize}px` }}
    >
      <svg width={fallbackSize * 0.7} height={fallbackSize * 0.7} viewBox="0 0 100 100" fill="none">
        <rect x="20" y="18" width="60" height="64" rx="10" fill="#F59E0B" />
        <rect x="32" y="34" width="36" height="7" rx="3.5" fill="#FEF3C7" />
        <rect x="32" y="49" width="24" height="7" rx="3.5" fill="#FEF3C7" />
      </svg>
    </div>
  );
}
