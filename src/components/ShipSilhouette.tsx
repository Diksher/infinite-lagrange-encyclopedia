import { useId } from 'react';
import type { ShipClass } from '@/lib/schema';
import { getFactionTheme } from '@/lib/site';

export function ShipSilhouette({
  shipClass,
  factionId,
  className = 'h-14 w-full',
}: {
  shipClass: ShipClass;
  factionId?: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const theme = getFactionTheme(factionId);
  const stroke = theme.stroke;
  const gradId = `hull-${shipClass}-${uid}`;
  const glowId = `eng-${uid}`;

  return (
    <svg viewBox="0 0 220 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#09111d" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#162941" stopOpacity="0.95" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.48" />
        </linearGradient>
        <radialGradient id={glowId} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.9" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Blueprint centerline & ticks */}
      <line x1="10" y1="32" x2="210" y2="32" stroke={stroke} strokeOpacity="0.2" strokeDasharray="4 4" strokeWidth="0.7" />
      <line x1="110" y1="6" x2="110" y2="58" stroke={stroke} strokeOpacity="0.1" strokeDasharray="2 5" strokeWidth="0.6" />
      <circle cx="110" cy="32" r="22" fill="none" stroke={stroke} strokeOpacity="0.08" strokeWidth="0.6" />

      {shipClass === 'fighter' && (
        <g>
          <ellipse cx="48" cy="32" rx="14" ry="5" fill={`url(#${glowId})`} />
          <polygon
            points="48,32 76,18 118,24 180,32 118,40 76,46"
            fill={`url(#${gradId})`}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <polygon points="90,26 142,32 90,38 98,32" fill={stroke} fillOpacity="0.18" stroke={stroke} strokeOpacity="0.5" strokeWidth="0.7" />
          <line x1="68" y1="24" x2="96" y2="28" stroke={stroke} strokeOpacity="0.55" strokeWidth="0.8" />
          <line x1="68" y1="40" x2="96" y2="36" stroke={stroke} strokeOpacity="0.55" strokeWidth="0.8" />
          <rect x="112" y="29" width="24" height="6" rx="3" fill={stroke} fillOpacity="0.3" />
        </g>
      )}

      {shipClass === 'corvette' && (
        <g>
          <ellipse cx="38" cy="27" rx="12" ry="4" fill={`url(#${glowId})`} />
          <ellipse cx="38" cy="37" rx="12" ry="4" fill={`url(#${glowId})`} />
          <polygon
            points="38,24 66,16 130,19 178,28 186,32 178,36 130,45 66,48 38,40"
            fill={`url(#${gradId})`}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <line x1="62" y1="23" x2="148" y2="26" stroke={stroke} strokeOpacity="0.45" strokeWidth="0.8" />
          <line x1="62" y1="41" x2="148" y2="38" stroke={stroke} strokeOpacity="0.45" strokeWidth="0.8" />
          <rect x="86" y="26" width="38" height="12" rx="2" fill={stroke} fillOpacity="0.16" stroke={stroke} strokeOpacity="0.55" strokeWidth="0.8" />
          <circle cx="152" cy="32" r="2.2" fill={stroke} fillOpacity="0.8" />
        </g>
      )}

      {shipClass === 'frigate' && (
        <g>
          <ellipse cx="30" cy="26" rx="13" ry="4.5" fill={`url(#${glowId})`} />
          <ellipse cx="30" cy="38" rx="13" ry="4.5" fill={`url(#${glowId})`} />
          <polygon
            points="30,22 62,15 112,15 144,21 190,29 194,32 190,35 144,43 112,49 62,49 30,42"
            fill={`url(#${gradId})`}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <polygon points="56,22 104,22 118,28 118,36 104,42 56,42" fill={stroke} fillOpacity="0.12" stroke={stroke} strokeOpacity="0.45" strokeWidth="0.7" />
          <line x1="126" y1="32" x2="180" y2="32" stroke={stroke} strokeOpacity="0.55" strokeWidth="0.9" />
          <circle cx="136" cy="26" r="2" fill={stroke} fillOpacity="0.65" />
          <circle cx="136" cy="38" r="2" fill={stroke} fillOpacity="0.65" />
          <rect x="66" y="27" width="18" height="10" rx="1.5" fill={stroke} fillOpacity="0.22" stroke={stroke} strokeOpacity="0.6" strokeWidth="0.7" />
        </g>
      )}

      {shipClass === 'destroyer' && (
        <g>
          <ellipse cx="22" cy="24" rx="14" ry="4.5" fill={`url(#${glowId})`} />
          <ellipse cx="22" cy="32" rx="15" ry="4" fill={`url(#${glowId})`} />
          <ellipse cx="22" cy="40" rx="14" ry="4.5" fill={`url(#${glowId})`} />
          <polygon
            points="22,20 48,13 108,13 136,18 176,22 200,32 176,42 136,46 108,51 48,51 22,44"
            fill={`url(#${gradId})`}
            stroke={stroke}
            strokeWidth="1.25"
          />
          <line x1="48" y1="22" x2="168" y2="25" stroke={stroke} strokeOpacity="0.38" strokeWidth="0.8" />
          <line x1="48" y1="42" x2="168" y2="39" stroke={stroke} strokeOpacity="0.38" strokeWidth="0.8" />
          <rect x="52" y="24" width="34" height="16" rx="2" fill={stroke} fillOpacity="0.14" stroke={stroke} strokeOpacity="0.55" strokeWidth="0.8" />
          <polygon points="104,26 146,28 146,36 104,38" fill={stroke} fillOpacity="0.18" stroke={stroke} strokeOpacity="0.5" strokeWidth="0.7" />
          <circle cx="164" cy="32" r="2.6" fill={stroke} fillOpacity="0.75" />
          <circle cx="182" cy="32" r="1.8" fill={stroke} fillOpacity="0.8" />
        </g>
      )}

      {shipClass === 'cruiser' && (
        <g>
          <ellipse cx="18" cy="22" rx="13" ry="5" fill={`url(#${glowId})`} />
          <ellipse cx="18" cy="32" rx="16" ry="5.5" fill={`url(#${glowId})`} />
          <ellipse cx="18" cy="42" rx="13" ry="5" fill={`url(#${glowId})`} />
          <polygon
            points="18,19 44,10 116,10 148,16 178,19 204,29 206,32 204,35 178,45 148,48 116,54 44,54 18,45"
            fill={`url(#${gradId})`}
            stroke={stroke}
            strokeWidth="1.3"
          />
          <polygon points="38,18 112,18 122,25 122,39 112,46 38,46" fill={stroke} fillOpacity="0.1" stroke={stroke} strokeOpacity="0.45" strokeWidth="0.8" />
          <rect x="48" y="25" width="38" height="14" rx="2" fill={stroke} fillOpacity="0.2" stroke={stroke} strokeOpacity="0.65" strokeWidth="0.8" />
          <line x1="94" y1="22" x2="184" y2="25" stroke={stroke} strokeOpacity="0.4" strokeWidth="0.8" />
          <line x1="94" y1="42" x2="184" y2="39" stroke={stroke} strokeOpacity="0.4" strokeWidth="0.8" />
          <circle cx="136" cy="25" r="2.2" fill={stroke} fillOpacity="0.7" />
          <circle cx="136" cy="39" r="2.2" fill={stroke} fillOpacity="0.7" />
          <circle cx="164" cy="32" r="2.8" fill={stroke} fillOpacity="0.8" />
          <circle cx="186" cy="32" r="2" fill={stroke} fillOpacity="0.85" />
        </g>
      )}

      {(shipClass === 'battlecruiser' || shipClass === 'battleship') && (
        <g>
          <ellipse cx="14" cy="20" rx="14" ry="5" fill={`url(#${glowId})`} />
          <ellipse cx="14" cy="32" rx="17" ry="6" fill={`url(#${glowId})`} />
          <ellipse cx="14" cy="44" rx="14" ry="5" fill={`url(#${glowId})`} />
          <polygon
            points="14,17 42,7 128,7 162,14 190,19 210,29 212,32 210,35 190,45 162,50 128,57 42,57 14,47"
            fill={`url(#${gradId})`}
            stroke={stroke}
            strokeWidth="1.4"
          />
          <polygon points="34,15 122,15 138,24 138,40 122,49 34,49" fill={stroke} fillOpacity="0.1" stroke={stroke} strokeOpacity="0.5" strokeWidth="0.8" />
          <rect x="44" y="22" width="44" height="20" rx="2" fill={stroke} fillOpacity="0.2" stroke={stroke} strokeOpacity="0.7" strokeWidth="0.9" />
          <line x1="96" y1="15" x2="96" y2="49" stroke={stroke} strokeOpacity="0.35" strokeWidth="0.8" />
          <line x1="128" y1="15" x2="128" y2="49" stroke={stroke} strokeOpacity="0.35" strokeWidth="0.8" />
          <circle cx="112" cy="23" r="2.6" fill={stroke} fillOpacity="0.8" />
          <circle cx="112" cy="41" r="2.6" fill={stroke} fillOpacity="0.8" />
          <circle cx="152" cy="25" r="2.5" fill={stroke} fillOpacity="0.8" />
          <circle cx="152" cy="39" r="2.5" fill={stroke} fillOpacity="0.8" />
          <rect x="170" y="28" width="24" height="8" rx="1.5" fill={stroke} fillOpacity="0.28" stroke={stroke} strokeOpacity="0.7" strokeWidth="0.8" />
          {shipClass === 'battleship' && (
            <polygon points="54,28 78,28 84,32 78,36 54,36" fill="#fbbf24" fillOpacity="0.55" />
          )}
        </g>
      )}

      {shipClass === 'carrier' && (
        <g>
          <ellipse cx="18" cy="22" rx="13" ry="5" fill={`url(#${glowId})`} />
          <ellipse cx="18" cy="42" rx="13" ry="5" fill={`url(#${glowId})`} />
          <rect x="20" y="10" width="176" height="44" rx="4" fill={`url(#${gradId})`} stroke={stroke} strokeWidth="1.4" />
          {/* Dual flight decks */}
          <rect x="34" y="16" width="148" height="11" rx="1.5" fill={stroke} fillOpacity="0.12" stroke={stroke} strokeOpacity="0.45" strokeWidth="0.7" />
          <rect x="34" y="37" width="148" height="11" rx="1.5" fill={stroke} fillOpacity="0.12" stroke={stroke} strokeOpacity="0.45" strokeWidth="0.7" />
          <line x1="40" y1="21.5" x2="176" y2="21.5" stroke="#fbbf24" strokeOpacity="0.75" strokeDasharray="7 5" strokeWidth="1.3" />
          <line x1="40" y1="42.5" x2="176" y2="42.5" stroke="#fbbf24" strokeOpacity="0.75" strokeDasharray="7 5" strokeWidth="1.3" />
          {/* Island superstructure */}
          <rect x="76" y="28" width="46" height="8" rx="1.5" fill={stroke} fillOpacity="0.3" stroke={stroke} strokeOpacity="0.75" strokeWidth="0.9" />
          {/* Hangar bays */}
          <rect x="136" y="29" width="38" height="6" rx="1" fill="#060a10" stroke={stroke} strokeOpacity="0.55" strokeWidth="0.7" />
          <polygon points="196,18 208,26 208,38 196,46" fill={stroke} fillOpacity="0.22" stroke={stroke} strokeWidth="1" />
        </g>
      )}

      {(shipClass === 'utility' || shipClass === 'auxiliary') && (
        <g>
          <ellipse cx="24" cy="24" rx="12" ry="4.5" fill={`url(#${glowId})`} />
          <ellipse cx="24" cy="40" rx="12" ry="4.5" fill={`url(#${glowId})`} />
          <rect x="26" y="13" width="128" height="38" rx="3" fill={`url(#${gradId})`} stroke={stroke} strokeWidth="1.3" />
          <rect x="38" y="19" width="46" height="26" rx="2" fill={stroke} fillOpacity="0.14" stroke={stroke} strokeOpacity="0.55" strokeWidth="0.8" />
          <line x1="61" y1="19" x2="61" y2="45" stroke={stroke} strokeOpacity="0.4" strokeWidth="0.7" />
          <line x1="38" y1="32" x2="84" y2="32" stroke={stroke} strokeOpacity="0.4" strokeWidth="0.7" />
          {/* Engineering / docking arms */}
          <rect x="154" y="17" width="38" height="8" rx="1.5" fill={stroke} fillOpacity="0.24" stroke={stroke} strokeWidth="0.9" />
          <rect x="154" y="39" width="38" height="8" rx="1.5" fill={stroke} fillOpacity="0.24" stroke={stroke} strokeWidth="0.9" />
          <rect x="158" y="28" width="20" height="8" rx="1" fill={stroke} fillOpacity="0.4" />
        </g>
      )}
    </svg>
  );
}
