import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';
import { SnowflakeSticker, StarSticker, SparkleSticker } from './Stickers';

const VIDEO_ID = 'xp0gnvdCEHg';

/* confetti bits scattered on unwrap */
function Confetti() {
  const colors = ['#D9433D', '#F2C75C', '#20543C', '#233B59', '#C9DCCB'];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-visible">
      {Array.from({ length: 26 }).map((_, i) => {
        const angle = (i / 26) * Math.PI * 2;
        const dist = 90 + (i % 5) * 45;
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 w-2.5 h-3.5"
            style={{ backgroundColor: colors[i % colors.length], borderRadius: i % 3 === 0 ? '50%' : '2px' }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist + 120,
              opacity: 0,
              rotate: 360 + i * 30,
            }}
            transition={{ duration: 1.4, delay: (i % 6) * 0.06, ease: 'easeOut' }}
          />
        );
      })}
    </div>
  );
}

/* ---------- unwrappable gift box ---------- */

function GiftBox({ onUnwrapped }: { onUnwrapped: () => void }) {
  const [pull, setPull] = useState(0); // 0..1 drag progress
  const [open, setOpen] = useState(false);
  const dragRef = useRef<{ startX: number; active: boolean }>({ startX: 0, active: false });

  const handleDown = () => {
    dragRef.current = { startX: 0, active: true };
  };

  const handleMove = (e: React.PointerEvent) => {
    if (!dragRef.current.active || open) return;
    // use movementX so pulling left or right both work
    dragRef.current.startX += e.movementX;
    const progress = Math.min(1, Math.max(0, Math.abs(dragRef.current.startX) / 220));
    setPull(progress);
    if (progress >= 1) {
      dragRef.current.active = false;
      setOpen(true);
      onUnwrapped();
    }
  };

  const handleUp = () => {
    dragRef.current.active = false;
    if (!open) setPull(0);
  };

  const lidShift = pull * 70;

  return (
    <div className="relative flex flex-col items-center">
      {open && <Confetti />}

      <motion.div
        className="relative cursor-grab active:cursor-grabbing touch-none select-none"
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerLeave={handleUp}
        data-testid="gift-box"
        animate={open ? { scale: 1.02 } : { y: [0, -10, 0] }}
        transition={open ? { duration: 0.3 } : { repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
        whileHover={{ scale: 1.03 }}
      >
        <svg viewBox="0 0 240 240" className="w-[min(70vw,300px)]" fill="none">
          {/* box body */}
          <g>
            <rect x="30" y="100" width="180" height="120" rx="12" fill="#D9433D" stroke="#252525" strokeWidth="4" />
            {/* vertical ribbon */}
            <rect x="103" y="100" width="34" height="120" fill="#20543C" stroke="#252525" strokeWidth="3" />
            {/* horizontal ribbon */}
            <rect x="30" y="150" width="180" height="30" fill="#20543C" stroke="#252525" strokeWidth="3" />
          </g>

          {/* lid — slides away as you drag */}
          <motion.g
            animate={open ? { x: 140, y: -120, rotate: 22, opacity: 0 } : { x: lidShift, y: -lidShift * 0.35, rotate: 0, opacity: 1 }}
            transition={open ? { duration: 0.7, ease: 'backOut' } : { type: 'spring', stiffness: 200, damping: 25 }}
          >
            <rect x="20" y="76" width="200" height="34" rx="8" fill="#B9322D" stroke="#252525" strokeWidth="4" />
            <rect x="103" y="76" width="34" height="34" fill="#163B29" stroke="#252525" strokeWidth="3" />
            {/* bow */}
            <path d="M120 74 C96 74 84 48 104 44 C116 42 120 58 120 74 C120 58 124 42 136 44 C156 48 144 74 120 74 Z" fill="#F2C75C" stroke="#252525" strokeWidth="3.5" />
            <circle cx="120" cy="62" r="8" fill="#D9A93A" stroke="#252525" strokeWidth="3" />
          </motion.g>

          {/* sparkle hint while dragging */}
          {!open && pull > 0.15 && (
            <g opacity={pull}>
              <path d="M210 60 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#F2C75C" stroke="#252525" strokeWidth="1.5" />
              <path d="M28 40 l2.5 6.5 6.5 2.5 -6.5 2.5 -2.5 6.5 -2.5 -6.5 -6.5 -2.5 6.5 -2.5 Z" fill="#F2C75C" stroke="#252525" strokeWidth="1.5" />
            </g>
          )}
        </svg>

        {/* hidden content peeking when opened */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 140, damping: 16 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <StarSticker className="w-10 mb-2 animate-twinkle" />
              <SparkleSticker className="w-7 animate-twinkle" delay="0.5s" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {!open && (
        <div className="mt-6 text-center">
          <p className="font-hand italic font-semibold text-xl text-forest">
            Kéo qua kéo lại để xé giấy gói quà nè
          </p>
          <div className="mt-3 w-48 h-2.5 rounded-full bg-cream-dark border-2 border-charcoal/40 overflow-hidden mx-auto">
            <div className="h-full bg-red transition-all" style={{ width: `${pull * 100}%` }} />
          </div>
          <p className="mt-2 text-xs font-bold uppercase tracking-widest text-charcoal/50">
            {pull >= 1 ? 'đang mở…' : 'pull to unwrap'}
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------- final message popup ---------- */

function FinalPopup({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.7, y: 40, rotate: -4 }}
        animate={{ scale: 1, y: 0, rotate: 0 }}
        exit={{ scale: 0.8, y: 30, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 170, damping: 16 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-3xl bg-cream border-[3px] border-charcoal shadow-magnet p-10 text-center overflow-visible"
      >
        <Confetti />
        <div className="flex justify-center gap-3 mb-5">
          <StarSticker className="w-8 animate-twinkle" />
          <SnowflakeSticker className="w-7 animate-twinkle" delay="0.4s" />
          <StarSticker className="w-6 animate-twinkle" delay="0.8s" />
        </div>
        <p className="font-hand italic font-semibold text-2xl sm:text-3xl leading-snug text-charcoal">
          Hết Giáng Sinh thì hóng Tết chứ nhỉii, chúc cậu năm mới bình an, mọi đều tấn tới nhá
        </p>
        <button
          onClick={onClose}
          className="mt-8 rounded-full bg-red border-[3px] border-charcoal shadow-magnetSm px-8 py-3 text-cream font-extrabold uppercase tracking-widest text-sm cursor-pointer"
        >
          Yay, cảm ơn nha!
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ---------- section ---------- */

export function EasterEggGift({ unlocked }: { unlocked: boolean }) {
  const [stage, setStage] = useState<'locked' | 'gift' | 'video'>(unlocked ? 'gift' : 'locked');
  const [playing, setPlaying] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  return (
    <section className="relative bg-cream px-4 py-24 overflow-hidden">
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {stage === 'locked' ? (
          <div className="flex flex-col items-center gap-6">
            <SnowflakeSticker className="w-10 opacity-30" />
            <p className="font-hand italic font-semibold text-2xl text-forest/80">
              Còn một điều bất ngờ nữa…
            </p>
            <p className="text-navy/70 max-w-md">
              Nghe đủ cả 9 đĩa nhạc trên tủ lạnh để mở được hộp quà này nha!
            </p>
          </div>
        ) : (
          <>
            <p className="uppercase tracking-[0.3em] text-sm font-bold text-red mb-3">Điều bất ngờ</p>
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-charcoal leading-snug">
              CHÚC MỪNG BABY ĐÃ NGHE HẾT LIST NHẠC GIÁNG SINH, UNBOX TIẾP HỘP QUÀ NÀY ĐỂ THẤY ĐIỀU BẤT NGỜ NHÉ
            </h2>

            {stage === 'gift' && (
              <div className="mt-10">
                <GiftBox onUnwrapped={() => { setStage('video'); setTimeout(() => setShowPopup(true), 900); }} />
              </div>
            )}

            {stage === 'video' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="mt-10 mx-auto max-w-2xl"
              >
                <div className="relative w-full overflow-hidden rounded-3xl border-[3px] border-charcoal shadow-magnet" style={{ aspectRatio: '16/9' }}>
                  {playing ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
                      title="Surprise gift video"
                      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  ) : (
                    <VideoPreviewCard onPlay={() => setPlaying(true)} />
                  )}
                </div>
                <button
                  onClick={() => setShowPopup(true)}
                  className="mt-8 rounded-full bg-forest border-[3px] border-charcoal shadow-magnetSm px-8 py-3 text-cream font-extrabold text-sm uppercase tracking-widest cursor-pointer"
                >
                  Còn một dòng nữa cho Baby…
                </button>
              </motion.div>
            )}
          </>
        )}
      </div>

      <AnimatePresence>
        {showPopup && <FinalPopup onClose={() => setShowPopup(false)} />}
      </AnimatePresence>
    </section>
  );
}
export function VideoPreviewCard({ onPlay }: { onPlay: () => void }) {
  return (
    <button onClick={onPlay} className="relative group cursor-pointer" aria-label="Play surprise video">
      <img
        src={`https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`}
        alt="Video preview"
        className="w-full h-full object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="w-16 h-11 rounded-xl bg-red border-[3px] border-charcoal shadow-magnetSm flex items-center justify-center group-hover:scale-110 transition-transform">
          <svg viewBox="0 0 20 20" className="w-6 h-6 ml-0.5" fill="#F7F2E8"><path d="M4 2 L18 10 L4 18 Z" /></svg>
        </span>
      </span>
    </button>
  );
}
