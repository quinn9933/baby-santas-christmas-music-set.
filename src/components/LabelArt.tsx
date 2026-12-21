interface ArtProps {
  className?: string;
  style?: React.CSSProperties;
}

const S = '#252525';

/* disc 1 — christmas tree */
export function TreeArt({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <path d="M24 6 L36 24 H12 Z" fill="#3D7A5C" stroke={S} strokeWidth="2" strokeLinejoin="round" />
      <path d="M24 15 L39 34 H9 Z" fill="#20543C" stroke={S} strokeWidth="2" strokeLinejoin="round" />
      <rect x="20" y="34" width="8" height="6" fill="#8B5E3C" stroke={S} strokeWidth="2" />
      <circle cx="24" cy="2.5" r="3" fill="#F2C75C" stroke={S} strokeWidth="2" />
      <circle cx="21" cy="28" r="1.6" fill="#F2C75C" />
      <circle cx="28" cy="31" r="1.6" fill="#D9433D" />
    </svg>
  );
}

/* disc 2 — santa hat */
export function SantaArt({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <path d="M8 32 C10 16 30 8 40 14 L36 32 Z" fill="#D9433D" stroke={S} strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 32 C16 38 34 38 38 31 C30 36 16 36 8 32 Z" fill="#F7F2E8" stroke={S} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="41" cy="13" r="5" fill="#F7F2E8" stroke={S} strokeWidth="2" />
    </svg>
  );
}

/* disc 3 — snowman */
export function SnowmanArt({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <circle cx="24" cy="31" r="10" fill="#F7F2E8" stroke={S} strokeWidth="2" />
      <circle cx="24" cy="15" r="7" fill="#F7F2E8" stroke={S} strokeWidth="2" />
      <path d="M17 11 L31 11 L24 4 Z" fill="#20543C" stroke={S} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="21.5" cy="14" r="1.4" fill={S} />
      <circle cx="26.5" cy="14" r="1.4" fill={S} />
      <path d="M24 16.5 L27 18 L24 19" fill="#F2A25C" stroke={S} strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="24" cy="28" r="1.6" fill="#D9433D" />
      <circle cx="24" cy="34" r="1.6" fill="#D9433D" />
    </svg>
  );
}

/* disc 4 — bells */
export function BellsArt({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <path d="M4 24 L11 27 L8 33 L2 28 Z" fill="#F2C75C" stroke={S} strokeWidth="2" strokeLinejoin="round" />
      <path d="M44 24 L37 27 L40 33 L46 28 Z" fill="#F2C75C" stroke={S} strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 33 C12 22 17 18 24 18 C31 18 36 22 36 33 Z" fill="#F2C75C" stroke={S} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="24" cy="37" r="4" fill="#D9433D" stroke={S} strokeWidth="2" />
      <rect x="10" y="33" width="28" height="3" rx="1.5" fill="#D9A93A" stroke={S} strokeWidth="1.6" />
    </svg>
  );
}

/* disc 5 — wreath */
export function WreathArt({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <circle cx="24" cy="26" r="14" fill="none" stroke="#20543C" strokeWidth="7" />
      <circle cx="24" cy="26" r="14" fill="none" stroke={S} strokeWidth="1.6" strokeDasharray="3 4" />
      <circle cx="24" cy="12" r="3.4" fill="#D9433D" stroke={S} strokeWidth="1.6" />
      <circle cx="24" cy="40" r="3.4" fill="#D9433D" stroke={S} strokeWidth="1.6" />
      <circle cx="10" cy="26" r="3.4" fill="#D9433D" stroke={S} strokeWidth="1.6" />
      <circle cx="38" cy="26" r="3.4" fill="#D9433D" stroke={S} strokeWidth="1.6" />
      <path d="M22 4 L26 4 L25.2 7.5 L22.8 7.5 Z" fill="#F2C75C" stroke={S} strokeWidth="1.4" />
    </svg>
  );
}

/* disc 6 — sleigh */
export function SleighArt({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <path d="M8 24 H32 V33 C32 35 30 36 28 36 H12 C10 36 8 35 8 33 Z" fill="#D9433D" stroke={S} strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 26 C38 26 40 30 40 33 H34" fill="none" stroke={S} strokeWidth="2" strokeLinecap="round" />
      <path d="M4 40 C10 44 34 44 42 38" fill="none" stroke={S} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="12" y="19" width="4" height="6" fill="#F2C75C" stroke={S} strokeWidth="1.4" />
      <rect x="19" y="17" width="4" height="8" fill="#F2C75C" stroke={S} strokeWidth="1.4" />
      <circle cx="36" cy="22" r="1.8" fill="#F7F2E8" stroke={S} strokeWidth="1.2" />
      <circle cx="41" cy="24" r="1.4" fill="#F7F2E8" stroke={S} strokeWidth="1.2" />
    </svg>
  );
}

/* disc 7 — candy cane */
export function CandyCaneArt({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <path d="M17 42 V20 C17 9.5 31 9.5 31 20 V26" stroke="#F7F2E8" strokeWidth="7" strokeLinecap="round" />
      <g stroke="#D9433D" strokeWidth="3" strokeLinecap="round">
        <path d="M14.5 37 L20 34" />
        <path d="M14.5 29 L20 26" />
        <path d="M15.5 21.5 L20.5 19" />
        <path d="M18 15 C19.5 10.5 25 10 28 13" />
        <path d="M29.5 14.5 L32.5 17.5" />
        <path d="M30.5 21.5 L34.5 21.5" />
      </g>
    </svg>
  );
}

/* disc 8 — star */
export function StarArt({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <path d="M24 5 L29.5 17.5 L43 19 L33 28.5 L35.7 42 L24 35 L12.3 42 L15 28.5 L5 19 L18.5 17.5 Z" fill="#F2C75C" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="21" cy="22" r="1.8" fill="#F7F2E8" />
    </svg>
  );
}

/* disc 9 — gift */
export function GiftArt({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <rect x="8" y="18" width="32" height="22" rx="3" fill="#D9433D" stroke={S} strokeWidth="2.2" />
      <rect x="5" y="12" width="38" height="8" rx="2" fill="#20543C" stroke={S} strokeWidth="2.2" />
      <rect x="21" y="12" width="6" height="28" fill="#F2C75C" stroke="#252525" strokeWidth="1.8" />
      <path d="M24 12 C16 12 13 4 18.5 4.8 C22.5 5.4 24 9 24 12 C24 9 25.5 5.4 29.5 4.8 C35 4 32 12 24 12 Z" fill="#F2C75C" stroke={S} strokeWidth="2" />
      <circle cx="14" cy="27" r="1.6" fill="#F7F2E8" />
      <circle cx="33" cy="33" r="1.6" fill="#F2C75C" />
    </svg>
  );
}
