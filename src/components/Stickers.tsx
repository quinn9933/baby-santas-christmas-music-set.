interface StickerProps {
  className?: string;
  style?: React.CSSProperties;
  delay?: string;
}

const S = '#252525';

export function StarSticker({ className, style, delay }: StickerProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} style={{ ...style, animationDelay: delay }} fill="none">
      <path d="M16 2 L20 11 L30 12 L22 19 L24.5 29 L16 23.5 L7.5 29 L10 19 L2 12 L12 11 Z" fill="#F2C75C" stroke={S} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function SparkleSticker({ className, style, delay }: StickerProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ ...style, animationDelay: delay }} fill="none">
      <path d="M12 2 C13 8 16 11 22 12 C16 13 13 16 12 22 C11 16 8 13 2 12 C8 11 11 8 12 2 Z" fill="#F2C75C" stroke={S} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function SnowflakeSticker({ className, style, delay }: StickerProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} style={{ ...style, animationDelay: delay }} fill="none">
      <g stroke="#233B59" strokeWidth="2" strokeLinecap="round">
        <path d="M16 3 V29 M4.5 9.5 L27.5 22.5 M27.5 9.5 L4.5 22.5" />
        <path d="M16 3 L13 6 M16 3 L19 6 M16 29 L13 26 M16 29 L19 26" />
        <path d="M4.5 9.5 L8.5 9.5 M4.5 9.5 L4.5 13.5 M27.5 22.5 L23.5 22.5 M27.5 22.5 L27.5 18.5" />
        <path d="M27.5 9.5 L23.5 9.5 M27.5 9.5 L27.5 13.5 M4.5 22.5 L8.5 22.5 M4.5 22.5 L4.5 18.5" />
      </g>
    </svg>
  );
}

export function CandyCaneSticker({ className, style, delay }: StickerProps) {
  return (
    <svg viewBox="0 0 24 48" className={className} style={{ ...style, animationDelay: delay }} fill="none">
      <path d="M6 44 V16 C6 8 18 8 18 16 V22" stroke="#F7F2E8" strokeWidth="7" strokeLinecap="round" />
      <path d="M6 44 V16 C6 8 18 8 18 16 V22" stroke={S} strokeWidth="9" strokeLinecap="round" opacity="0" />
      <g stroke="#D9433D" strokeWidth="3" strokeLinecap="round">
        <path d="M4 38 L9 35" />
        <path d="M4 30 L9 27" />
        <path d="M4.5 22 L9 19" />
        <path d="M6.5 14 C7 10 10 8.5 12.5 9.5" />
        <path d="M16 11 L18.5 14" />
        <path d="M17.5 18 L20 18" />
      </g>
    </svg>
  );
}

export function GiftSticker({ className, style, delay }: StickerProps) {
  return (
    <svg viewBox="0 0 40 36" className={className} style={{ ...style, animationDelay: delay }} fill="none">
      <rect x="4" y="12" width="32" height="20" rx="3" fill="#20543C" stroke={S} strokeWidth="2" />
      <rect x="2" y="7" width="36" height="7" rx="2" fill="#D9433D" stroke={S} strokeWidth="2" />
      <rect x="17" y="7" width="6" height="25" fill="#F2C75C" stroke={S} strokeWidth="1.6" />
      <path d="M20 7 C14 7 12 1 16.5 1.5 C19.5 2 20 5 20 7 C20 5 20.5 2 23.5 1.5 C28 1 26 7 20 7 Z" fill="#F2C75C" stroke={S} strokeWidth="1.8" />
    </svg>
  );
}

export function NoteSticker({ className, style, delay }: StickerProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} style={{ ...style, animationDelay: delay }} fill="none">
      <circle cx="11" cy="22" r="3.5" fill={S} />
      <circle cx="24" cy="19" r="3.5" fill={S} />
      <path d="M14.5 22 V7 L27.5 4 V19" stroke={S} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MagnetDot({ className, style, delay }: StickerProps) {
  return (
    <svg viewBox="0 0 20 20" className={className} style={{ ...style, animationDelay: delay }} fill="none">
      <circle cx="10" cy="10" r="8" fill="#D9433D" stroke={S} strokeWidth="2" />
      <circle cx="7.5" cy="7.5" r="2" fill="#F08A85" />
    </svg>
  );
}
