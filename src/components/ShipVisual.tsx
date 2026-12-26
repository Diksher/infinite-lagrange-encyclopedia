'use client';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { ShipClass } from '@/lib/schema';
import { ShipSilhouette } from './ShipSilhouette';

export function ShipVisual({
  imageUrl,
  imageSourceUrl,
  alt,
  shipClass,
  size = 'card',
}: {
  imageUrl?: string;
  imageSourceUrl?: string;
  alt: string;
  shipClass: ShipClass;
  size?: 'card' | 'detail';
}) {
  const [failed, setFailed] = useState(false);

  if (!imageUrl || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden rounded-lg border border-slate-800/90 bg-slate-950/75 ${
          size === 'detail' ? 'h-44 p-4' : 'h-28 p-2'
        }`}
      >
        <ShipSilhouette shipClass={shipClass} className={size === 'detail' ? 'h-24 w-full' : 'h-14 w-full'} />
        <span className="mt-1 font-mono text-[10px] text-slate-500">
          {size === 'detail' ? 'Снимок модели пока не добавлен' : 'Силуэт класса'}
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <div
        className={`relative overflow-hidden rounded-lg border border-slate-800/90 bg-[#060a10] ${
          size === 'detail' ? 'aspect-[16/9] w-full' : 'aspect-[16/9] w-full'
        }`}
      >
        <img
          src={imageUrl}
          alt={alt}
          loading={size === 'detail' ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-1 transition duration-300 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060a10]/55 via-transparent to-transparent" />
      </div>
      {size === 'detail' && imageSourceUrl && (
        <div className="flex items-center justify-center gap-1 text-[10px] text-slate-500">
          <span>Источник модели:</span>
          <a
            href={imageSourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-sky-400 hover:underline"
          >
            Infinite Lagrange Wiki <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      )}
    </div>
  );
}
