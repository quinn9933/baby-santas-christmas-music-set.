
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const VIDEO_ID = 'raeIXu2m3FE';

/* ---------- gift illustration ---------- */

function GiftIllustration() {
  return (
    <svg viewBox="0 0 240 220" className="w-48 sm:w-64" fill="none">
      <rect
        x="30" y="85" width="180" height="115" rx="12"
        fill="#D9433D" stroke="#252525" strokeWidth="5"
      />
      <rect
        x="103" y="85" width="34" height="115"
        fill="#F2C75C" stroke="#252525" strokeWidth="3"
      />
      <rect
        x="30" y="130" width="180" height="28"
        fill="#F2C75C" stroke="#252525" strokeWidth="3"
      />
      <rect
        x="20" y="65" width="200" height="30" rx="8"
        fill="#20543C" stroke="#252525" strokeWidth="5"
      />
      <rect
        x="103" y="65" width="34" height="30"
        fill="#F2C75C" stroke="#252525" strokeWidth="3"
      />
      <path
        d="M120 64 C90 62 78 35 100 30 C115 27 120 48 120 64 C120 48 125 27 140 30 C162 35 150 62 120 64 Z"
        fill="#F2C75C" stroke="#252525" strokeWidth="4"
      />
      <circle
        cx="120" cy="52" r="8"
        fill="#D9433D" stroke="#252525" strokeWidth="3"
      />
      <path
        d="M25 35 L30 48 L43 53 L30 58 L25 71 L20 58 L7 53 L20 48 Z"
        fill="#F2C75C"
      />
      <path
        d="M210 25 L214 36 L225 40 L214 44 L210 55 L206 44 L195 40 L206 36 Z"
        fill="#F2C75C"
      />
    </svg>
  );
}

/* ---------- gift popup ---------- */

function GiftPopup({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-charcoal/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.85, y: 20 }}
        transition={{ type: 'spring', stiffness: 170, damping: 18 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-cream border-[3px] border-charcoal shadow-magnet p-5 sm:p-8 text-center"
      >
        {/* close button */}
        <button
          onClick={onClose}
          aria-label="Close gift"
          className="absolute right-4 top-3 z-10 text-charcoal text-3xl font-bold hover:scale-110 transition-transform"
        >
          ×
        </button>

        {/* popup heading */}
        <p className="uppercase tracking-[0.25em] text-xs sm:text-sm font-bold text-red mb-5">
          A LITTLE GIFT FOR BABY
        </p>

        {/* personal Tết note */}
        <div className="mb-6 rounded-2xl bg-yellow/40 border-2 border-charcoal/20 p-5">
          <p className="font-hand italic font-semibold text-xl sm:text-2xl leading-relaxed text-charcoal">
            Hết Giáng Sinh rồi hóng tới Tết thui nhỉii, chúc cậu năm mới thành công, mọi việc tấn tới nhá
          </p>
        </div>

        {/* YouTube video */}
        <div
          className="relative w-full overflow-hidden rounded-2xl border-[3px] border-charcoal shadow-magnet"
          style={{ aspectRatio: '16 / 9' }}
        >
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
            title="Nhạc Tết Chill 2027 - Tuyển Tập Nhạc Xuân Chill Đinh Mùi"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>

        {/* close popup */}
        <button
          onClick={onClose}
          className="mt-6 rounded-full bg-red border-[3px] border-charcoal shadow-magnetSm px-8 py-3 text-cream font-extrabold uppercase tracking-widest text-sm hover:-translate-y-1 transition-transform"
        >
          YAY, CẢM ƠN NHA!
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Easter Egg section ---------- */

export function EasterEggGift({ unlocked }: { unlocked: boolean }) {
  const [showPopup, setShowPopup] = useState(false);

  // Hide the gift until all 9 records have been discovered
  if (!unlocked) return null;

  return (
    <section className="relative bg-cream px-4 py-16 sm:py-20 overflow-hidden">
      <div className="max-w-xl mx-auto flex flex-col items-center text-center">
        <p className="uppercase tracking-[0.25em] text-xs sm:text-sm font-bold text-red mb-3">
          Một món quà nhỏ dành cho Baby
        </p>

        <h2 className="font-display font-black text-2xl sm:text-3xl text-charcoal leading-snug">
          BABY ĐÃ SƯU TẦM ĐỦ 9 ĐĨA RỒI!
        </h2>

        <p className="mt-3 text-navy/80">
          Có một món quà cuối cùng đang chờ cậu mở đó…
        </p>

        {/* clickable gift box */}
        <motion.button
          onClick={() => setShowPopup(true)}
          whileHover={{ scale: 1.06, rotate: -2 }}
          whileTap={{ scale: 0.96 }}
          animate={{ y: [0, -8, 0] }}
          transition={{
            y: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
          }}
          className="mt-8 flex flex-col items-center cursor-pointer focus:outline-none"
          aria-label="Open your Christmas gift"
        >
          <GiftIllustration />

          <span className="mt-2 rounded-full bg-forest border-2 border-charcoal shadow-magnetSm px-6 py-3 text-cream font-extrabold uppercase tracking-widest text-sm">
            MỞ QUÀ NÈ BABY!
          </span>
        </motion.button>
      </div>

      {/* popup */}
      <AnimatePresence>
        {showPopup && (
          <GiftPopup onClose={() => setShowPopup(false)} />
        )}
      </AnimatePresence>
    </section>
  );
}
