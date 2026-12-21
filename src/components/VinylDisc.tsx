import { motion } from 'framer-motion';
import { BellsArt, SantaArt, SleighArt, SnowmanArt, TreeArt, WreathArt, CandyCaneArt, StarArt, GiftArt } from './LabelArt';
import type { Track } from '@/data/playlist';

const ART_MAP = {
  tree: TreeArt,
  santa: SantaArt,
  snowman: SnowmanArt,
  bells: BellsArt,
  wreath: WreathArt,
  sleigh: SleighArt,
  candycane: CandyCaneArt,
  star: StarArt,
  gift: GiftArt,
} as const;

interface VinylDiscProps {
  track: Track;
  size?: number;
  spinning?: boolean;
  onPointerDown?: (e: React.PointerEvent) => void;
  interactive?: boolean;
}

export function VinylArtwork({ track, className }: { track: Track; className?: string }) {
  const Art = ART_MAP[track.art];
  return (
    <div
      className={`relative rounded-full ${className ?? ''}`}
      style={{ backgroundColor: track.vinylColor }}
    >
      <div
        className="absolute inset-[16%] rounded-full border-[2.5px] border-charcoal flex items-center justify-center"
        style={{ backgroundColor: track.labelColor }}
      >
        <Art className="w-[64%] h-[64%]" />
      </div>
      {/* groove rings */}
      <div className="absolute inset-[8%] rounded-full border border-charcoal/25" />
      <div className="absolute inset-[36%] rounded-full border border-charcoal/20" />
      {/* center hole */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[9%] aspect-square rounded-full bg-cream border-2 border-charcoal" />
    </div>
  );
}

export function VinylDisc({ track, size = 88, spinning = false, onPointerDown, interactive = true }: VinylDiscProps) {
  return (
    <motion.div
      className={interactive ? 'cursor-grab active:cursor-grabbing touch-none select-none' : ''}
      style={{ width: size, height: size }}
      whileHover={interactive ? { scale: 1.12, rotate: 6 } : undefined}
      whileTap={interactive ? { scale: 0.95 } : undefined}
      onPointerDown={onPointerDown}
      data-testid={`vinyl-${track.id}`}
    >
      <motion.div
        className="w-full h-full rounded-full shadow-magnet border-[2.5px] border-charcoal"
        animate={spinning ? { rotate: 360 } : { rotate: 0 }}
        transition={spinning ? { repeat: Infinity, duration: 2.2, ease: 'linear' } : { type: 'spring' }}
      >
        <VinylArtwork track={track} className="w-full h-full" />
      </motion.div>
    </motion.div>
  );
}
