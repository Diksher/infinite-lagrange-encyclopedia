'use client';

import { useEffect, useRef, useState } from 'react';
import type { ShipClass } from '@/lib/schema';
import { getFactionTheme } from '@/lib/site';
import { ShipSilhouette } from './ShipSilhouette';

export function ShipThumb({
  imageUrl,
  shipClass,
  factionId,
  alt = '',
  className = 'h-10 w-16',
}: {
  imageUrl?: string;
  shipClass: ShipClass;
  factionId?: string;
  alt?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const theme = getFactionTheme(factionId);

  useEffect(() => {
    setFailed(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      setFailed(true);
    }
  }, [imageUrl]);

  if (!imageUrl || failed) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center overflow-hidden rounded border border-slate-800 bg-[#060b12] px-1 ${className}`}
        style={{
          backgroundImage: `radial-gradient(ellipse 75% 75% at 50% 50%, ${theme.glow}, transparent 80%)`,
        }}
        aria-hidden={alt === '' ? true : undefined}
      >
        <ShipSilhouette shipClass={shipClass} factionId={factionId} className="h-full w-full" />
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={imageUrl}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded border border-slate-800 bg-[#060a10] object-contain ${className}`}
    />
  );
}
