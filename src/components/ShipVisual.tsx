'use client';

import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { ShipClass } from '@/lib/schema';
import { getFactionTheme } from '@/lib/site';
import { ShipSilhouette } from './ShipSilhouette';

export function ShipVisual({
  imageUrl,
  imageSourceUrl,
  alt,
  shipClass,
  factionId,
  size = 'card',
}: {
  imageUrl?: string;
  imageSourceUrl?: string;
  alt: string;
  shipClass: ShipClass;
  factionId?: string;
  size?: 'card' | 'detail';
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
        className={`relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-slate-800/90 bg-[#060b12] ${
          size === 'detail' ? 'p-6' : 'p-3'
        }`}
        style={{
          backgroundImage: `radial-gradient(ellipse 70% 60% at 50% 50%, ${theme.glow}, transparent 75%), linear-gradient(rgba(148,163,184,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.045) 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 18px 18px, 18px 18px',
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-slate-600/70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-slate-600/70"
        />
        <ShipSilhouette
          shipClass={shipClass}
          factionId={factionId}
          className={
            size === 'detail'
              ? 'h-28 w-full transition duration-300'
              : 'h-16 w-full transition duration-300 group-hover:scale-[1.05]'
          }
        />
        <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-slate-500">
          {size === 'detail' ? 'Схема класса · снимок не добавлен' : 'Тактическая схема'}
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-slate-800/90 bg-[#050910]">
        <img
          ref={imgRef}
          src={imageUrl}
          alt={alt}
          loading={size === 'detail' ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-1 transition duration-300 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050910]/60 via-transparent to-[#050910]/20" />
        <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/5" />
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
