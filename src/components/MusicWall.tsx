
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { PLAYLIST, type Track } from '@/data/playlist';
import { VinylArtwork, VinylDisc } from './VinylDisc';
import {
  TreeArt, SantaArt, SnowmanArt, BellsArt, WreathArt, SleighArt,
  CandyCaneArt, StarArt, GiftArt,
} from './LabelArt';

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

function getYouTubeVideoId(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.slice(1);
    }

    return parsed.searchParams.get('v') || '';
  } catch {
    return '';
  }
}

/* ---------- YouTube music player ---------- */

function MusicPlayer({
  current,
}: {
  current: Track | null;
}) {
  const videoId = current ? getYouTubeVideoId(current.youtubeUrl) : '';

  return (
    <div className="w-full rounded-3xl bg-navy border-[3px] border-charcoal p-3 sm:p-5 shadow-magnet">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[10px] font-bold tracking-[0.25em] text-yellow uppercase">
          BABY SANTA'S MUSIC PLAYER
        </p>

        <span className="w-3 h-3 rounded-full bg-red border border-charcoal" />
      </div>

      <AnimatePresence mode="wait">
        {current && videoId ? (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            className="w-full"
          >
            <div className="relative w-full aspect-video overflow-hidden rounded-xl border-2 border-charcoal bg-charcoal">
              <iframe
                key={current.id}
                src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                title={`${current.title} - ${current.artist}`}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="mt-4 px-1">
              <p className="text-[10px] font-bold tracking-[0.2em] text-yellow uppercase mb-1">
                Now playing · Đĩa {String(current.trackNumber).padStart(2, '0')}
              </p>

              <h3 className="text-cream font-bold text-lg leading-snug">
                {current.title}
              </h3>

              {current.artist && (
                <p className="text-cream/65 text-sm mt-1">
                  {current.artist}
                </p>
              )}
            </div>

            <a
              href={current.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-3 text-yellow text-xs font-bold hover:underline"
            >
              <span>▶</span>
              OPEN IN YOUTUBE
            </a>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >
            <div className="aspect-video rounded-xl border-2 border-charcoal bg-charcoal flex flex-col items-center justify-center gap-3">
              <div className="w-14 h-14 rounded-full bg-red border-2 border-cream flex items-center justify-center">
                <svg viewBox="0 0 20 20" className="w-6 h-6 ml-1" fill="#F7F2E8">
                  <path d="M4 2 L18 10 L4 18 Z" />
                </svg>
              </div>

              <p className="text-cream text-xs font-bold tracking-widest uppercase">
                Pick a record to play
              </p>
            </div>

            <p className="text-cream/70 text-sm text-center mt-4">
              Chọn một chiếc đĩa để bật nhạc Giáng Sinh nhéee!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- one continuous refrigerator door ---------- */

function Fridge({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full">
      <div className="relative rounded-[30px] sm:rounded-[42px] bg-mint border-[3px] border-charcoal shadow-magnet overflow-hidden min-h-[650px] lg:min-h-[600px] p-5 sm:p-8 lg:p-10">
        <div className="absolute right-3 top-8 w-3 h-28 rounded-full bg-forest border-2 border-charcoal" />
        <div className="absolute right-3 bottom-8 w-3 h-28 rounded-full bg-forest border-2 border-charcoal" />

        {children}
      </div>

      <div className="flex justify-between px-12 -mt-1">
        <div className="w-10 h-4 rounded-b-xl bg-charcoal" />
        <div className="w-10 h-4 rounded-b-xl bg-charcoal" />
      </div>
    </div>
  );
}

/* ---------- clickable vinyl ---------- */

function VinylMagnet({
  track,
  selected,
  discovered,
  onSelect,
  rotation,
}: {
  track: Track;
  selected: boolean;
  discovered: boolean;
  onSelect: () => void;
  rotation: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      whileHover={{ scale: 1.1, rotate: 0 }}
      whileTap={{ scale: 0.94 }}
      animate={{
        scale: selected ? 1.08 : 1,
        rotate: selected ? 0 : rotation,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      aria-label={`Chọn đĩa ${track.trackNumber}: ${track.title}`}
      aria-pressed={selected}
      className={`relative flex flex-col items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow ${
        selected
          ? 'ring-4 ring-yellow ring-offset-2 ring-offset-mint'
          : ''
      }`}
    >
      <VinylDisc
        track={track}
        size={82}
        spinning={false}
      />

      <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-cream border-2 border-charcoal flex items-center justify-center text-[10px] font-extrabold text-charcoal shadow-sticker">
        {String(track.trackNumber).padStart(2, '0')}
      </span>

      {discovered && (
        <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-yellow border-2 border-charcoal flex items-center justify-center text-[10px] font-black text-charcoal">
          ✓
        </span>
      )}

      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-charcoal text-cream text-[10px] font-bold px-2.5 py-1 z-40 pointer-events-none"
          >
            {track.title}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* ---------- main Music Wall ---------- */

export function MusicWall({
  discovered,
  onDiscover,
}: {
  discovered: Set<string>;
  onDiscover: (id: string) => void;
}) {
  const [current, setCurrent] = useState<Track | null>(null);

  const selectTrack = (track: Track) => {
    setCurrent(track);

    if (!discovered.has(track.id)) {
      onDiscover(track.id);
    }
  };

  const rotations = [-8, 5, -4, 9, -6, -3, 7, -5, 4];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-cream px-4 py-16 sm:py-20">

      {/* heading */}

      <div className="text-center mb-8 sm:mb-10 relative z-10 px-2">
        <p className="uppercase tracking-[0.3em] text-xs sm:text-sm font-bold text-red mb-3">
          Gửi Santa Baby của tớ
        </p>

        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-charcoal leading-tight">
          MÁY PHÁT NHẠC NAM CHÂM TRÊN TỦ LẠNH NHÀ BABY
        </h2>

        <p className="mt-4 text-navy/80">
          Chọn một chiếc đĩa, bật một bài nhạc và nhận một chiếc note nhỏ từ Santa nhé!
        </p>
      </div>

      <Fridge>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-10 items-center min-h-[580px]">

          {/* LEFT: YouTube player and personal note */}

          <div className="w-full flex flex-col gap-4">
            <MusicPlayer current={current} />

            <AnimatePresence mode="wait">
              {current ? (
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12, rotate: -2 }}
                  animate={{ opacity: 1, y: 0, rotate: -1 }}
                  exit={{ opacity: 0, y: 12 }}
                  className="relative rounded-2xl bg-cream border-[3px] border-charcoal shadow-magnet p-4 sm:p-5"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-red border border-charcoal" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow border border-charcoal" />
                    <span className="w-2.5 h-2.5 rounded-full bg-forest border border-charcoal" />
                  </div>

                  <p className="text-[10px] font-bold tracking-[0.2em] text-red uppercase mb-2">
                    Đĩa {String(current.trackNumber).padStart(2, '0')} · Note từ Santa
                  </p>

                  <p className="font-hand italic font-semibold text-base sm:text-lg leading-snug text-charcoal">
                    {current.personalMessage}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="empty-note"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-2xl bg-cream/80 border-2 border-dashed border-forest/40 p-5 text-center"
                >
                  <p className="font-hand italic text-forest text-lg">
                    Một chiếc note nhỏ đang chờ Baby mở ra 💌
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT: vinyl collection */}

          <div className="w-full flex flex-col items-center justify-center gap-5">
            <div className="text-center">
              <p className="text-xs font-bold tracking-[0.25em] text-forest uppercase">
                Baby's vinyl collection
              </p>

              <p className="text-xs text-navy/70 mt-1">
                Chạm vào đĩa để chọn bài nha!
              </p>
            </div>

            {/* 3 x 2 + 3 vinyl layout */}

            <div className="grid grid-cols-3 gap-x-3 sm:gap-x-5 gap-y-7 justify-items-center items-center w-full max-w-[390px] px-2">
              {PLAYLIST.map((track, i) => (
                <div
                  key={track.id}
                  className={i >= 6 ? 'col-span-1' : ''}
                >
                  <VinylMagnet
                    track={track}
                    selected={current?.id === track.id}
                    discovered={discovered.has(track.id)}
                    onSelect={() => selectTrack(track)}
                    rotation={rotations[i]}
                  />
                </div>
              ))}
            </div>

            {/* collection progress */}

            <div className="w-full flex flex-col items-center gap-2 mt-2">
              <p className="font-hand italic font-semibold text-base text-forest">
                Sưu tầm đủ 9 đĩa là có quà nha…
              </p>

              <div className="flex items-center justify-center gap-1.5">
                {PLAYLIST.map((track) => {
                  const Art = ART_MAP[track.art];

                  return (
                    <span
                      key={track.id}
                      className={`w-7 h-7 rounded-full border-2 border-charcoal flex items-center justify-center ${
                        discovered.has(track.id)
                          ? 'bg-yellow'
                          : 'bg-cream/60'
                      }`}
                    >
                      <Art className="w-4 h-4" />
                    </span>
                  );
                })}
              </div>

              <p className="text-[10px] text-forest/70 font-bold">
                {discovered.size} / 9 RECORDS COLLECTED
              </p>
            </div>
          </div>
        </div>
      </Fridge>
    </section>
  );
}
