import type { ArtVariant } from '../data/catalog';

interface ModArtFallbackProps {
  variant?: ArtVariant;
  title: string;
  paletteIndex?: number;
}

const PALETTES = [
  { bg: '#101815', accent: '#22A96B', accentBright: '#32C783', secondary: '#1B2D26', warm: '#D99B26' },
  { bg: '#11161A', accent: '#2B8FA3', accentBright: '#47AFC4', secondary: '#192933', warm: '#D9A441' },
  { bg: '#141716', accent: '#5D9B59', accentBright: '#78BA73', secondary: '#212B20', warm: '#C89238' },
  { bg: '#141519', accent: '#6B7EA8', accentBright: '#889CC7', secondary: '#202430', warm: '#D69F4C' },
  { bg: '#171513', accent: '#C6893A', accentBright: '#E0A352', secondary: '#2A231C', warm: '#22A96B' },
  { bg: '#121817', accent: '#369C89', accentBright: '#52B8A5', secondary: '#1C2A27', warm: '#D99B26' },
];

export function ModArtFallback({ variant, title, paletteIndex = 0 }: ModArtFallbackProps) {
  const palette = PALETTES[Math.abs(paletteIndex) % PALETTES.length];

  if (variant === 'emerald-ore') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden"
        style={{ backgroundColor: palette.bg }}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill={palette.bg} />
          <g stroke={palette.secondary} strokeWidth="1" opacity="0.65">
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 38} x2="400" y2={i * 38} />
            ))}
          </g>
          {/* Isometric voxel cluster */}
          <g transform="translate(200, 148)">
            <polygon points="0,-64 56,-32 0,0 -56,-32" fill="#2A3631" stroke="#3A4B44" strokeWidth="1.5" />
            <polygon points="-56,-32 0,0 0,64 -56,32" fill="#19221F" stroke="#2D3C36" strokeWidth="1.5" />
            <polygon points="56,-32 0,0 0,64 56,32" fill="#141B18" stroke="#2D3C36" strokeWidth="1.5" />
            <polygon points="-24,-10 -12,-3 -12,11 -24,4" fill={palette.accent} />
            <polygon points="-42,-8 -32,-2 -32,12 -42,6" fill={palette.accentBright} />
            <polygon points="18,-2 34,-11 34,3 18,12" fill={palette.accent} />
            <polygon points="14,24 28,16 28,30 14,38" fill={palette.accent} opacity="0.72" />
            <polygon points="-14,-44 4,-54 16,-47 -2,-37" fill={palette.accentBright} opacity="0.9" />
            <polygon points="-8,26 4,33 4,46 -8,39" fill={palette.accentBright} />
            <polygon points="-92,-38 -78,-46 -64,-38 -78,-30" fill={palette.accent} opacity="0.65" />
            <polygon points="78,-44 92,-36 78,-28 64,-36" fill={palette.accentBright} opacity="0.55" />
            <rect x="74" y="20" width="12" height="12" fill={palette.accent} opacity="0.45" transform="rotate(15 80 26)" />
          </g>
        </svg>
        <span className="sr-only">{title}</span>
      </div>
    );
  }

  if (variant === 'compass-map') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden"
        style={{ backgroundColor: palette.bg }}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill={palette.bg} />
          <g stroke={palette.secondary} strokeWidth="1">
            {Array.from({ length: 11 }).map((_, i) => (
              <line key={`v-${i}`} x1={i * 40} y1="0" x2={i * 40} y2="300" />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 40} x2="400" y2={i * 40} />
            ))}
          </g>
          <rect x="80" y="80" width="80" height="40" fill={palette.secondary} opacity="0.9" />
          <rect x="120" y="120" width="120" height="40" fill={palette.accent} opacity="0.16" />
          <rect x="200" y="160" width="80" height="80" fill={palette.secondary} opacity="0.85" />
          <circle cx="200" cy="150" r="66" fill="#0E1417" stroke="#2D4249" strokeWidth="2" />
          <circle cx="200" cy="150" r="54" fill="none" stroke={palette.accent} strokeWidth="1" strokeDasharray="4 6" />
          <polygon points="200,98 214,150 200,142 186,150" fill={palette.accent} />
          <polygon points="200,202 214,150 200,158 186,150" fill="#465D63" />
          <circle cx="200" cy="150" r="6" fill="#F1F5F3" />
          <rect x="96" y="66" width="10" height="10" fill={palette.warm} />
          <line x1="101" y1="76" x2="101" y2="96" stroke={palette.warm} strokeWidth="2" />
        </svg>
        <span className="sr-only">{title}</span>
      </div>
    );
  }

  if (variant === 'lantern-ui') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden"
        style={{ backgroundColor: palette.bg }}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill={palette.bg} />
          <rect x="78" y="54" width="244" height="192" rx="10" fill="#18201E" stroke="#2E3B36" strokeWidth="2" />
          <rect x="98" y="74" width="84" height="10" rx="3" fill="#35463F" />
          <rect x="274" y="74" width="28" height="10" rx="3" fill={palette.accent} opacity="0.85" />
          {Array.from({ length: 3 }).map((_, row) =>
            Array.from({ length: 6 }).map((__, col) => {
              const active = row === 0 && col === (paletteIndex % 6);
              const accent = row === 1 && col === ((paletteIndex + 3) % 6);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={98 + col * 35}
                  y={104 + row * 35}
                  width="28"
                  height="28"
                  rx="4"
                  fill={active ? palette.secondary : accent ? '#2F2615' : '#101513'}
                  stroke={active ? palette.accent : accent ? palette.warm : '#26322D'}
                  strokeWidth="1.5"
                />
              );
            })
          )}
          <rect x="98" y="212" width="204" height="14" rx="4" fill="#101513" stroke="#26322D" strokeWidth="1" />
          <rect x="102" y="215" width="128" height="8" rx="2" fill={palette.accent} opacity="0.8" />
        </svg>
        <span className="sr-only">{title}</span>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: palette.bg }}
    >
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <rect width="400" height="300" fill={palette.bg} />
        <g transform="translate(200, 150)">
          <path
            d="M-46,-68 L46,-68 L46,18 L0,76 L-46,18 Z"
            fill={palette.secondary}
            stroke="#596368"
            strokeWidth="3"
          />
          <path
            d="M-32,-52 L32,-52 L32,12 L0,54 L-32,12 Z"
            fill="#121617"
            stroke={palette.accent}
            strokeWidth="2"
            opacity="0.9"
          />
          <rect x="-6" y="-44" width="12" height="72" fill="#2F373B" />
          <rect x="-24" y="-14" width="48" height="12" fill={palette.warm} opacity="0.82" />
          <line x1="-88" y1="68" x2="88" y2="-68" stroke="#394347" strokeWidth="5" />
          <polygon points="88,-68 72,-66 82,-52" fill="#9AA5AA" />
        </g>
      </svg>
      <span className="sr-only">{title}</span>
    </div>
  );
}
