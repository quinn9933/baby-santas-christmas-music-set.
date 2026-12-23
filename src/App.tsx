
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { WelcomeScreen } from '@/components/WelcomeScreen';
import { MusicWall } from '@/components/MusicWall';
import { BabyNote } from '@/components/NoteBoard';
import { EasterEggGift } from '@/components/EasterEggGift';

export default function App() {
  const [started, setStarted] = useState(false);
  const [discovered, setDiscovered] = useState<Set<string>>(new Set());

  const discover = (id: string) => {
    setDiscovered((prev) => new Set(prev).add(id));
  };

  return (
    <main className="min-h-screen bg-cream">
      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div
            key="welcome"
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45 }}
          >
            <WelcomeScreen onStart={() => setStarted(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            {/* 1. Music Wall */}
            <MusicWall
              discovered={discovered}
              onDiscover={discover}
            />

            {/* 2. Easter Egg Gift */}
            <EasterEggGift
              unlocked={discovered.size >= 9}
            />

            {/* 3. Baby Note */}
            <BabyNote />

            <footer className="bg-charcoal py-8 text-center">
              <p className="font-hand italic font-semibold text-2xl text-cream/90">
                GỬI SANTA BABY CỦA TỚ — made with ★ và chút dui
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
