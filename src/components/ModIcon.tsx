import { useState } from 'react';
import {
  Anvil,
  Compass,
  Cpu,
  Flame,
  Hammer,
  Layers,
  Leaf,
  Mountain,
  Pickaxe,
  Shield,
  Sunrise,
  Sun,
  Sword,
  Trees,
  Waves,
  Wind,
  Wrench,
  Zap,
  Moon,
  Grid2x2,
  LampDesk,
  Gem,
  Box,
  Cog,
} from 'lucide-react';
import type { ModCategory, ModItem } from '../data/catalog';

const ICON_PALETTES = [
  { bg: '#12241C', border: '#22A96B', fg: '#5BE3A2' },
  { bg: '#122029', border: '#2B8FA3', fg: '#68D0E4' },
  { bg: '#1B2318', border: '#5D9B59', fg: '#96D98F' },
  { bg: '#191C28', border: '#6B7EA8', fg: '#A3B8E8' },
  { bg: '#261E14', border: '#C6893A', fg: '#F0BC70' },
  { bg: '#122422', border: '#369C89', fg: '#6CDCC7' },
];

const CATEGORY_ICONS: Record<ModCategory, typeof Sword[]> = {
  gameplay: [Pickaxe, Sword, Shield, Compass, Hammer, Anvil],
  biomes: [Trees, Mountain, Leaf, Gem, Flame, Wind],
  shaders: [Sun, Moon, Waves, Sunrise, Flame, Wind],
  textures: [Layers, Grid2x2, Box, LampDesk, Gem, Compass],
  machines: [Cog, Wrench, Cpu, Zap, Hammer, Anvil],
};

function getHash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function getModPalette(mod: ModItem) {
  const idx =
    typeof mod.paletteIndex === 'number'
      ? Math.abs(mod.paletteIndex) % ICON_PALETTES.length
      : getHash(mod.id) % ICON_PALETTES.length;
  return ICON_PALETTES[idx];
}

export function getModGlyph(mod: ModItem) {
  const pool = CATEGORY_ICONS[mod.category];
  return pool[getHash(`${mod.id}-${mod.title}`) % pool.length];
}

interface ModIconProps {
  mod: ModItem;
  size?: 'sm' | 'md' | 'lg';
}

export function ModIcon({ mod, size = 'md' }: ModIconProps) {
  const [imgError, setImgError] = useState(false);
  const palette = getModPalette(mod);
  const Icon = getModGlyph(mod);

  const dims =
    size === 'sm'
      ? 'h-9 w-9 rounded-md'
      : size === 'lg'
      ? 'h-12 w-12 rounded-xl'
      : 'h-10 w-10 rounded-lg';

  const iconSize = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';

  if (mod.imageUrl && !imgError) {
    return (
      <img
        src={mod.imageUrl}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${dims} shrink-0 border border-[#2D3934] object-cover`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`flex ${dims} shrink-0 items-center justify-center border`}
      style={{
        backgroundColor: palette.bg,
        borderColor: `${palette.border}66`,
        color: palette.fg,
      }}
    >
      <Icon className={iconSize} strokeWidth={2} />
    </div>
  );
}
