import { motion } from 'framer-motion';
import { SparkleSticker, SnowflakeSticker, StarSticker, GiftSticker, NoteSticker } from './Stickers';

export function ChristmasDecorations() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <SparkleSticker className="absolute left-[8%] top-[18%] w-8 animate-twinkle" />
      <StarSticker className="absolute right-[10%] top-[14%] w-10 animate-float-y" />
      <span className="absolute left-[14%] bottom-[24%] w-9 animate-float-y inline-block" style={{ animationDelay: '1.2s' }}><SnowflakeSticker className="w-9" /></span>
      <SparkleSticker className="absolute right-[16%] bottom-[30%] w-6 animate-twinkle" style={{ animationDelay: '0.6s' }} />
      <StarSticker className="absolute left-[42%] top-[8%] w-6 animate-twinkle" style={{ animationDelay: '1.8s' }} />
    </div>
  );
}

export function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-cream px-6 py-16">
      <ChristmasDecorations />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col items-center text-center max-w-3xl"
      >
        <motion.h1
          className="font-display font-black text-charcoal leading-[1.05] text-5xl sm:text-6xl md:text-7xl"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 120 }}
        >
          HO<span className="text-red">HO</span>HO
          <br />
          HELLO <span className="text-forest">BABY</span>
        </motion.h1>

        <div className="mt-8 flex items-center justify-center gap-4">
          <StarSticker className="w-8 animate-bounce-soft" />
          <span className="animate-bounce-soft inline-block" style={{ animationDelay: '0.3s' }}><GiftSticker className="w-12" /></span>
          <span className="animate-bounce-soft inline-block" style={{ animationDelay: '0.6s' }}><NoteSticker className="w-9" /></span>
        </div>

        <p className="mt-8 max-w-xl text-lg md:text-xl text-navy/90 leading-relaxed font-body">
          Vì cậu{' '}
          <span className="font-hand italic font-bold text-2xl text-red">note thích nghe nhạc</span>{' '}
          nên tớ có làm một list nhạc Giáng Sinh tuyển chọn để cậu nghe cho dui,
          mong cậu thích nóa
        </p>

        <motion.button
          onClick={onStart}
          whileHover={{ scale: 1.06, rotate: -2 }}
          whileTap={{ scale: 0.94 }}
          className="mt-12 rounded-full bg-red px-12 py-5 font-body text-xl font-extrabold uppercase tracking-widest text-cream shadow-magnet border-[3px] border-charcoal cursor-pointer"
        >
          Lên nhạc!
        </motion.button>

        <p className="mt-6 font-hand italic font-semibold text-lg text-forest/80">
          (bấm vô là nhạc giáng sinh dậy liền à)
        </p>
      </motion.div>
    </section>
  );
}
