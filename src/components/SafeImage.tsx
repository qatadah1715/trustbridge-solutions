import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { withBase } from '../lib/asset.ts';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'TrustBridge Solutions',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#07152e] via-[#0b2a66] to-[#1a2238] text-slate-200 p-6 text-center"
      >
        <ImageOff className="w-7 h-7 text-amber-400" aria-hidden="true" />
        <span className="font-display font-semibold text-sm tracking-tight">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={withBase(src)}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
