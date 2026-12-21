import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { SnowflakeSticker, StarSticker, GiftSticker, CandyCaneSticker, NoteSticker } from './Stickers';

/* ---------- BABY NOTE — one single sticky note ---------- */

export function BabyNote() {
  const [note, setNote] = useState<{ message: string; signature: string | null } | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [signature, setSignature] = useState('');
  const [toast, setToast] = useState(false);

  const pin = () => {
    if (!draft.trim()) return;
    setNote({ message: draft.trim(), signature: signature.trim() || null });
    setDraft('');
    setSignature('');
    setComposerOpen(false);
    setToast(true);
    setTimeout(() => setToast(false), 2600);
  };

  return (
    <section className="relative min-h-screen bg-forest px-4 py-24 overflow-hidden flex flex-col items-center justify-center">
      <SnowflakeSticker className="absolute left-[6%] top-[10%] w-12 opacity-15" />
      <SnowflakeSticker className="absolute right-[10%] top-[30%] w-9 opacity-15" />
      <SnowflakeSticker className="absolute left-[15%] bottom-[12%] w-14 opacity-10" />
      <SnowflakeSticker className="absolute right-[18%] bottom-[22%] w-8 opacity-15" />
      <StarSticker className="absolute left-[12%] top-[45%] w-9 opacity-25 animate-twinkle" />
      <StarSticker className="absolute right-[14%] top-[18%] w-7 opacity-25 animate-twinkle" />

      <div className="relative z-10 w-full max-w-2xl text-center">
        <h2 className="font-display font-black text-4xl sm:text-5xl text-cream mb-14">BABY NOTE</h2>

        <div className="relative inline-block">
          <motion.div
            key={note?.message ?? 'empty'}
            initial={note ? { opacity: 0, scale: 0.85, rotate: -6 } : false}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ type: 'spring', stiffness: 160, damping: 16 }}
            className="relative w-[min(88vw,480px)] min-h-[280px] rounded-lg border-2 border-charcoal/80 bg-[#F8DE9A] p-10 pt-12 shadow-sticker text-left"
          >
            {/* magnet pin */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-red border-[3px] border-charcoal shadow-magnetSm flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-cream/70" />
            </div>

            <NoteSticker className="absolute top-4 right-4 w-6 opacity-40" />
            <CandyCaneSticker className="absolute bottom-4 right-5 w-5 h-10 opacity-50 rotate-12" />

            {note ? (
              <>
                <p className="font-hand italic font-semibold text-2xl leading-snug text-charcoal">{note.message}</p>
                {note.signature && (
                  <p className="mt-8 text-right font-hand italic font-semibold text-xl text-navy">— {note.signature}</p>
                )}
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center py-8 gap-3 opacity-45">
                <StarSticker className="w-9" />
                <p className="font-hand italic font-semibold text-2xl text-charcoal text-center">
                  Chưa có note nào cả…
                  <br />cậu là người đầu tiên đó!
                </p>
              </div>
            )}
          </motion.div>
        </div>

        <div className="mt-12">
          <motion.button
            onClick={() => setComposerOpen(true)}
            whileHover={{ scale: 1.05, rotate: 1.5 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full bg-yellow border-[3px] border-charcoal shadow-magnet px-8 py-4 font-body font-extrabold text-charcoal text-sm cursor-pointer"
          >
            Nếu thấy dui thì để lại note cho tớ dui lấy nháa
          </motion.button>
        </div>
      </div>

      {/* composer modal */}
      <AnimatePresence>
        {composerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setComposerOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.85, y: 30, rotate: -2 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.85, y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl bg-cream border-[3px] border-charcoal shadow-magnet p-8"
            >
              <div className="flex items-center gap-3 mb-5">
                <NoteSticker className="w-7" />
                <h3 className="font-display font-bold text-2xl text-charcoal">Viết note dui dui</h3>
              </div>

              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Write a little something for Baby Santa..."
                rows={4}
                className="w-full rounded-2xl border-2 border-charcoal/30 bg-white/70 px-4 py-3 font-hand italic font-semibold text-xl placeholder:font-normal placeholder:text-charcoal/35 focus:outline-none focus:border-forest resize-none"
              />
              <input
                value={signature}
                onChange={(e) => setSignature(e.target.value)}
                placeholder="From your Secret Santa"
                className="mt-3 w-full rounded-full border-2 border-charcoal/30 bg-white/70 px-4 py-2.5 font-hand italic font-semibold text-lg placeholder:font-normal placeholder:text-charcoal/35 focus:outline-none focus:border-forest"
              />

              <button
                onClick={pin}
                className="mt-6 w-full rounded-full bg-red border-[3px] border-charcoal shadow-magnetSm py-3.5 font-body font-extrabold uppercase tracking-widest text-cream cursor-pointer"
              >
                Pin my note!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* success toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 rounded-full bg-yellow border-[3px] border-charcoal shadow-magnet px-6 py-3 flex items-center gap-3"
          >
            <StarSticker className="w-6" />
            <p className="font-hand italic font-semibold text-xl text-charcoal">Your little note has been pinned!</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
