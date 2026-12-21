import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { PLAYLIST, type Track } from '@/data/playlist';
import { useSpotifyPlayer } from '@/spotify/useSpotifyEmbed';
import { VinylArtwork, VinylDisc } from './VinylDisc';
import { StarSticker, SnowflakeSticker, GiftSticker, NoteSticker } from './Stickers';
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

/* ---------- music player magnet ---------- */

function MusicPlayerMagnet({
  current,
  spinning,
  hoverDrop,
  hostRef,
  isPlaying,
  embedReady,
  onPlay,
  onPause,
}: {
  current: Track | null;
  spinning: boolean;
  hoverDrop: boolean;
  hostRef: React.RefObject<HTMLDivElement>;
  isPlaying: boolean;
  embedReady: boolean;
  onPlay: () => void;
  onPause: () => void;
}) {
  return (
    <motion.div
      className="relative rounded-3xl bg-navy border-[3px] border-charcoal p-5 w-[280px] sm:w-[320px] z-20"
      animate={{
        rotate: hoverDrop ? -1.5 : 0,
        scale: hoverDrop ? 1.03 : 1,
        boxShadow: hoverDrop
          ? '0 6px 0 rgba(37,37,37,0.9), 0 0 0 6px rgba(242,199,92,0.55), 0 18px 36px rgba(37,37,37,0.3)'
          : '0 5px 0 rgba(37,37,37,0.9), 0 12px 28px rgba(37,37,37,0.25)',
      }}
    >
      {['left-2 top-2', 'right-2 top-2', 'left-2 bottom-2', 'right-2 bottom-2'].map((pos) => (
        <div key={pos} className={`absolute ${pos} w-2 h-2 rounded-full bg-cream/40`} />
      ))}

      {/* display */}
      <div className="rounded-xl bg-charcoal/90 border-2 border-charcoal px-4 py-3 mb-4 overflow-hidden">
        <AnimatePresence mode="wait">
          {current ? (
            <motion.div
              key={current.id}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              className="flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-[0.25em] text-yellow uppercase">
                  Now playing · Đĩa {String(current.trackNumber).padStart(2, '0')}
                </p>
                <p className="truncate text-cream font-bold text-sm">{current.title}</p>
                <p className="truncate text-cream/60 text-xs">{current.artist}</p>
              </div>
              {spinning && (
                <div className="flex items-end gap-[3px] h-5 shrink-0">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="w-[4px] bg-red rounded-full"
                      animate={{ height: [4, 18, 8, 14, 4] }}
                      transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-cream/85 text-xs leading-snug text-center py-2"
            >
              BABY THÍCH BÀI NÀO THÌ KÉO ĐĨA BÀI ĐÓ VÀO MÁY PHÁT NHẠC NHÉEE
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* record slot */}
      <div className="relative flex items-center justify-center py-2">
        <motion.div
          className="absolute w-[128px] h-[128px] rounded-full"
          animate={{
            boxShadow: spinning
              ? '0 0 0 4px rgba(242,199,92,0.8), 0 0 24px 6px rgba(242,199,92,0.45)'
              : hoverDrop
                ? '0 0 0 4px rgba(242,199,92,0.7)'
                : '0 0 0 3px rgba(242,199,92,0.3)',
          }}
        />
        <div className="relative w-[116px] h-[116px] rounded-full border-[3px] border-charcoal bg-charcoal flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            {current ? (
              <motion.div
                key={current.id}
                initial={{ scale: 1.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.6, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="w-full h-full p-1"
              >
                <motion.div
                  className="w-full h-full"
                  animate={spinning ? { rotate: 360 } : { rotate: 0 }}
                  transition={spinning ? { repeat: Infinity, duration: 2.2, ease: 'linear' } : { type: 'spring' }}
                >
                  <VinylArtwork track={current} className="w-full h-full" />
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="slot-empty"
                className="flex flex-col items-center gap-1"
                animate={hoverDrop ? { scale: 1.15 } : { scale: 1 }}
              >
                <NoteSticker className="w-8 opacity-40" />
                <p className="text-[10px] font-bold tracking-widest text-cream/60 uppercase">Drop here</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* play gate: shown when a track is loaded but Spotify hasn't confirmed playback */}
          <AnimatePresence>
            {current && current.spotifyUri && embedReady && !isPlaying && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onPlay}
                aria-label="Play"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-1.5 bg-charcoal/55 cursor-pointer"
              >
                <span className="w-12 h-12 rounded-full bg-yellow border-[3px] border-charcoal shadow-magnetSm flex items-center justify-center">
                  <svg viewBox="0 0 20 20" className="w-5 h-5 ml-0.5" fill="#252525"><path d="M4 2 L18 10 L4 18 Z" /></svg>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-cream">Bấm để nghe nè</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* controls row */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={current?.spotifyUri ? (isPlaying ? onPause : onPlay) : undefined}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="w-10 h-10 rounded-full bg-forest border-2 border-charcoal flex items-center justify-center shadow-magnetSm cursor-pointer"
          >
            {isPlaying ? (
              <svg viewBox="0 0 20 20" className="w-4 h-4" fill="#F7F2E8"><rect x="3" y="2" width="5" height="16" rx="1" /><rect x="12" y="2" width="5" height="16" rx="1" /></svg>
            ) : (
              <svg viewBox="0 0 20 20" className="w-4 h-4 ml-0.5" fill="#F7F2E8"><path d="M4 2 L18 10 L4 18 Z" /></svg>
            )}
          </button>
          {current?.spotifyUrl ? (
            <a
              href={current.spotifyUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open in Spotify"
              className="w-10 h-10 rounded-full bg-forest border-2 border-charcoal flex items-center justify-center shadow-magnetSm"
            >
              <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" stroke="#F7F2E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 3 h3 v3 M17 3 L9 11 M8 4 H5 a2 2 0 0 0 -2 2 v9 a2 2 0 0 0 2 2 h9 a2 2 0 0 0 2 -2 v-3" />
              </svg>
            </a>
          ) : (
            <span className="w-10 h-10 rounded-full bg-forest/50 border-2 border-charcoal/40 flex items-center justify-center">
              <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" stroke="#F7F2E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 3 h3 v3 M17 3 L9 11 M8 4 H5 a2 2 0 0 0 -2 2 v9 a2 2 0 0 0 2 2 h9 a2 2 0 0 0 2 -2 v-3" />
              </svg>
            </span>
          )}
        </div>
        <div className="grid grid-cols-4 gap-[3px] rounded-lg bg-charcoal/30 p-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="w-1 h-1 rounded-full bg-cream/50" />
          ))}
        </div>
        <div className="w-10 h-10 rounded-full bg-red border-2 border-charcoal flex items-center justify-center shadow-magnetSm">
          <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" stroke="#F7F2E8" strokeWidth="2.5" strokeLinecap="round">
            <path d="M5 4 L15 16 M15 4 L5 16" />
          </svg>
        </div>
      </div>

      {/* Spotify's REAL playback controls, styled into the magnet */}
      <div className="mt-4 rounded-xl overflow-hidden border-2 border-charcoal bg-charcoal/90">
        <div ref={hostRef} className="w-full [&_iframe]:w-full [&_iframe]:block" />
      </div>
    </motion.div>
  );
}

/* ---------- fridge: ONE continuous door ---------- */

function Fridge({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-[min(94vw,880px)]">
      <div className="relative rounded-[42px] bg-mint border-[3px] border-charcoal shadow-magnet overflow-hidden h-[820px] sm:h-[900px]">
        {/* single long handle on the right */}
        <div className="absolute right-5 top-8 w-3 h-32 rounded-full bg-forest border-2 border-charcoal" />
        <div className="absolute right-5 bottom-8 w-3 h-32 rounded-full bg-forest border-2 border-charcoal" />
        {children}
      </div>
      {/* feet */}
      <div className="flex justify-between px-12 -mt-1">
        <div className="w-10 h-4 rounded-b-xl bg-charcoal" />
        <div className="w-10 h-4 rounded-b-xl bg-charcoal" />
      </div>
    </div>
  );
}

/* ---------- one vinyl magnet with hover tooltip ---------- */

function VinylMagnet({
  track,
  spinning,
  onPointerDown,
  style,
}: {
  track: Track;
  spinning: boolean;
  onPointerDown: (e: React.PointerEvent) => void;
  style: React.CSSProperties;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="absolute"
      style={style}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <div
        onPointerDown={onPointerDown}
        role="button"
        tabIndex={0}
        aria-label={`Đĩa ${String(track.trackNumber).padStart(2, '0')}: ${track.title}`}
        className="relative"
      >
        <VinylDisc track={track} size={82} spinning={spinning} />
        {/* track number badge */}
        <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-cream border-2 border-charcoal flex items-center justify-center text-[10px] font-extrabold text-charcoal shadow-sticker">
          {String(track.trackNumber).padStart(2, '0')}
        </span>
        {/* hover tooltip */}
        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.9 }}
              className="absolute left-1/2 -translate-x-1/2 -bottom-9 whitespace-nowrap rounded-full bg-charcoal text-cream text-xs font-bold px-3 py-1.5 z-40 pointer-events-none"
            >
              {track.title}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- main section ---------- */

/* positions (percent of fridge door) for the 9 discs around the player */
const DISC_POSITIONS = [
  // 3 above
  { left: '16%', top: '4%' },
  { left: '42%', top: '1.5%' },
  { left: '68%', top: '4%' },
  // 2 left
  { left: '7%', top: '34%' },
  { left: '10%', top: '62%' },
  // 2 right
  { left: '74%', top: '34%' },
  { left: '71%', top: '62%' },
  // 2 below
  { left: '30%', top: '80%' },
  { left: '54%', top: '80%' },
];

export function MusicWall({ discovered, onDiscover }: { discovered: Set<string>; onDiscover: (id: string) => void }) {
  const [current, setCurrent] = useState<Track | null>(null);
  const [hoverDrop, setHoverDrop] = useState(false);
  const [dragging, setDragging] = useState<Track | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const { hostRef, isPlaying, ready: embedReady, loadTrack, play, pause } = useSpotifyPlayer();
  // vinyl spins only when Spotify confirms real playback
  const spinning = isPlaying;

  const handlePointerDown = (track: Track) => (e: React.PointerEvent) => {
    e.preventDefault();
    setDragging(track);
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setDragPos({ x: e.clientX, y: e.clientY });
    const el = document.querySelector('[data-dropzone]') as HTMLElement | null;
    if (el) {
      const r = el.getBoundingClientRect();
      const inside =
        e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      setHoverDrop(inside);
    }
  };

  const handlePointerUp = () => {
    if (dragging && hoverDrop) {
      setCurrent(dragging);
      if (dragging.spotifyUri) loadTrack(dragging.spotifyUri, true);
      onDiscover(dragging.id);
    }
    setDragging(null);
    setDragPos(null);
    setHoverDrop(false);
  };

  const eject = () => {
    pause();
    setCurrent(null);
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center bg-cream px-4 py-20"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <div className="text-center mb-10 relative z-10 px-4">
        <p className="uppercase tracking-[0.3em] text-sm font-bold text-red mb-3">Gửi Santa Baby của tớ</p>
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-charcoal leading-tight">
          MÁY PHÁT NHẠC NAM CHÂM TRÊN TỦ LẠNH NHÀ BABY
        </h2>
        <p className="mt-4 text-navy/80">
          Kéo một đĩa nhựa dán lên máy phát, hoặc bấm thử — thấy bài nào dui thì giữ lại nhé
        </p>
      </div>

      <Fridge>
        {/* player centered upper-middle */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[26%] z-20">
          <div data-dropzone>
            <MusicPlayerMagnet
              current={current}
              spinning={spinning}
              hoverDrop={hoverDrop}
              hostRef={hostRef}
              isPlaying={isPlaying}
              embedReady={embedReady}
              onPlay={play}
              onPause={pause}
            />
          </div>
        </div>

        {/* drop hint */}
        <AnimatePresence>
          {hoverDrop && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="absolute left-1/2 -translate-x-1/2 top-[58%] bg-yellow border-2 border-charcoal rounded-full px-5 py-2 font-hand text-lg font-bold italic text-charcoal shadow-sticker z-40"
            >
              BỎ DÔ ĐÂY NÀ
            </motion.p>
          )}
        </AnimatePresence>

        {/* 9 vinyls around the player */}
        {PLAYLIST.map((track, i) => (
          <VinylMagnet
            key={track.id}
            track={track}
            spinning={spinning && current?.id === track.id}
            onPointerDown={handlePointerDown(track)}
            style={{ ...DISC_POSITIONS[i], transform: `rotate(${[-8, 5, -4, 9, -6, -3, 7, -5, 4][i]}deg)` }}
          />
        ))}

        {/* discovery progress */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-5 flex items-center gap-2 z-10">
          <p className="font-hand italic font-semibold text-base text-forest mr-2">sưu tầm đủ 9 đĩa là có quà nha…</p>
          {PLAYLIST.map((t) => {
            const Art = ART_MAP[t.art];
            return (
              <span
                key={t.id}
                className={`w-6 h-6 rounded-full border-2 border-charcoal flex items-center justify-center ${discovered.has(t.id) ? 'bg-yellow' : 'bg-cream/60'}`}
              >
                <Art className="w-4 h-4" />
              </span>
            );
          })}
        </div>

        {/* personal note card */}
        <AnimatePresence>
          {current && (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: -1 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute left-4 bottom-16 w-[210px] rounded-2xl bg-cream border-[3px] border-charcoal shadow-magnet p-4 z-30"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red border border-charcoal" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow border border-charcoal" />
                <span className="w-2.5 h-2.5 rounded-full bg-forest border border-charcoal" />
              </div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-red uppercase mb-1">
                Đĩa {String(current.trackNumber).padStart(2, '0')} · Note từ Santa
              </p>
              <p className="font-hand italic font-semibold text-base leading-snug text-charcoal">{current.personalMessage}</p>
              {!current.spotifyUri && (
                <p className="mt-2 text-[11px] leading-snug text-navy/70">
                  Bài này chưa có link Spotify — nghe tạm trên app nhé!
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* eject button */}
        {current && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={eject}
            className="absolute right-4 bottom-16 z-30 rounded-full bg-red border-[3px] border-charcoal shadow-magnetSm px-5 py-2.5 text-cream font-bold text-sm uppercase tracking-wider cursor-pointer"
          >
            Eject
          </motion.button>
        )}
      </Fridge>

      {/* dragging ghost */}
      {dragging && dragPos && (
        <div
          className="fixed pointer-events-none z-50"
          style={{ left: dragPos.x, top: dragPos.y, transform: 'translate(-50%, -50%) rotate(10deg) scale(1.15)' }}
          data-testid="dragging-vinyl"
        >
          <VinylArtwork track={dragging} className="w-[92px] h-[92px] drop-shadow-2xl" />
        </div>
      )}
    </section>
  );
}
