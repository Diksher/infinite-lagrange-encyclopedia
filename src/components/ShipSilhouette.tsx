import type { ShipClass } from '@/lib/schema';

export function ShipSilhouette({ shipClass, className = 'h-12 w-full' }: { shipClass: ShipClass; className?: string }) {
  return (
    <svg viewBox="0 0 180 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`hull-${shipClass}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="60%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <line x1="10" y1="24" x2="170" y2="24" stroke="#38bdf8" strokeOpacity="0.15" strokeDasharray="3 4" />
      {shipClass === 'fighter' && (
        <polygon points="35,24 75,14 145,24 75,34" fill={`url(#hull-${shipClass})`} stroke="#38bdf8" strokeWidth="1" />
      )}
      {shipClass === 'corvette' && (
        <polygon points="28,24 55,15 115,17 152,24 115,31 55,33" fill={`url(#hull-${shipClass})`} stroke="#38bdf8" strokeWidth="1" />
      )}
      {shipClass === 'frigate' && (
        <polygon points="22,20 55,15 128,17 158,24 128,31 55,33 22,28" fill={`url(#hull-${shipClass})`} stroke="#38bdf8" strokeWidth="1" />
      )}
      {shipClass === 'destroyer' && (
        <polygon points="16,18 45,13 118,14 164,24 118,34 45,35 16,30" fill={`url(#hull-${shipClass})`} stroke="#38bdf8" strokeWidth="1.1" />
      )}
      {shipClass === 'cruiser' && (
        <polygon points="12,17 38,11 108,11 142,16 168,24 142,32 108,37 38,37 12,31" fill={`url(#hull-${shipClass})`} stroke="#38bdf8" strokeWidth="1.2" />
      )}
      {(shipClass === 'battlecruiser' || shipClass === 'battleship') && (
        <polygon points="8,14 34,8 122,9 152,15 174,24 152,33 122,39 34,40 8,34" fill={`url(#hull-${shipClass})`} stroke="#f59e0b" strokeWidth="1.3" />
      )}
      {shipClass === 'carrier' && (
        <g>
          <rect x="14" y="10" width="144" height="28" rx="3" fill={`url(#hull-${shipClass})`} stroke="#38bdf8" strokeWidth="1.3" />
          <line x1="28" y1="24" x2="146" y2="24" stroke="#f59e0b" strokeOpacity="0.65" strokeDasharray="6 4" strokeWidth="1.5" />
        </g>
      )}
      {(shipClass === 'utility' || shipClass === 'auxiliary') && (
        <g>
          <rect x="20" y="12" width="108" height="24" rx="2" fill={`url(#hull-${shipClass})`} stroke="#34d399" strokeWidth="1.2" />
          <rect x="128" y="18" width="28" height="12" rx="1" fill="#10b981" fillOpacity="0.35" stroke="#34d399" strokeWidth="1" />
        </g>
      )}
    </svg>
  );
}
