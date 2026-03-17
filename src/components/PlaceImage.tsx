"use client";

import { useState } from "react";

interface PlaceImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackGradient?: string;
}

const gradients = [
  "linear-gradient(135deg, #1A0A2E 0%, #2A1A4E 50%, #D4A843 100%)",
  "linear-gradient(135deg, #D4A843 0%, #B88A2A 50%, #1A0A2E 100%)",
  "linear-gradient(135deg, #10B981 0%, #059669 50%, #1A0A2E 100%)",
  "linear-gradient(135deg, #2A1A4E 0%, #CE1141 50%, #D4A843 100%)",
  "linear-gradient(135deg, #1A0A2E 0%, #D4A843 50%, #10B981 100%)",
];

export default function PlaceImage({
  src,
  alt,
  className = "",
  fallbackGradient,
}: PlaceImageProps) {
  const [failed, setFailed] = useState(false);

  // Deterministic gradient from alt text
  const hash = alt.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const gradient = fallbackGradient || gradients[hash % gradients.length];

  if (failed) {
    return (
      <div
        className={`flex items-center justify-end p-4 ${className}`}
        style={{ background: gradient }}
      >
        <span className="text-white/90 font-semibold text-sm drop-shadow-md text-right leading-tight">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}
