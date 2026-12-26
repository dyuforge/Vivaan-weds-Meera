import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { defaultWeddingData } from './data/weddingData';
import { RomanticBotanicalCover } from './components/RomanticBotanicalCover';
import { RomanticHero } from './components/RomanticHero';
import { RomanticCoupleAndCountdown } from './components/RomanticCoupleAndCountdown';
import { RomanticEvents } from './components/RomanticEvents';
import { RomanticVenueFooter } from './components/RomanticVenueFooter';
import { AudioController } from './components/AudioController';
import { soundEngine } from './utils/soundEngine';

export function App() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    soundEngine.startMusic();
    setOpened(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setOpened(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-[#FDF8F6] text-[#283B31] overflow-x-hidden">
      <AudioController />
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div key="cover" exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
            <RomanticBotanicalCover data={defaultWeddingData} onOpen={handleOpen} />
          </motion.div>
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55 }}
          >
            <RomanticHero data={defaultWeddingData} />
            <RomanticCoupleAndCountdown data={defaultWeddingData} />
            <RomanticEvents data={defaultWeddingData} />
            <RomanticVenueFooter data={defaultWeddingData} onReplayCover={handleReplay} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
