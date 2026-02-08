import React, { useState } from 'react';
import RomanticBackground from './components/RomanticBackground';
import LoveLetter from './components/LoveLetter';
import ValentineCard from './components/ValentineCard';
import LoveQuiz from './components/LoveQuiz';
import RomanticTasks from './components/RomanticTasks';
import LoverThings from './components/LoverThings';
import Celebration from './components/Celebration';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [stage, setStage] = useState('proposal'); // stages: proposal -> letter -> quiz -> tasks -> lover_things -> celebration

  return (
    <div className="min-h-screen w-full flex items-center justify-center valentine-gradient relative overflow-hidden">
      {/* Immersive Background System */}
      <RomanticBackground />

      {/* Subdued Glow Background Layer */}
      <div className="absolute inset-0 soft-glow-bg pointer-events-none" />

      {/* Interactive Content Container */}
      <main className="relative z-10 w-full min-h-screen flex items-center justify-center p-6 md:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 1.05 }}
            transition={{
              duration: 0.6,
              ease: [0.23, 1, 0.32, 1]
            }}
            className="w-full max-w-7xl mx-auto flex items-center justify-center"
          >
            {stage === 'proposal' && (
              <ValentineCard key="proposal" onYes={() => setStage('letter')} />
            )}
            {stage === 'letter' && (
              <LoveLetter key="letter" onOpen={() => setStage('quiz')} />
            )}
            {stage === 'quiz' && (
              <LoveQuiz key="quiz" onComplete={() => setStage('tasks')} />
            )}
            {stage === 'tasks' && (
              <RomanticTasks key="tasks" onComplete={() => setStage('lover_things')} />
            )}
            {stage === 'lover_things' && (
              <LoverThings key="lover_things" onNext={() => setStage('celebration')} />
            )}
            {stage === 'celebration' && (
              <Celebration key="celebration" />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Premium Footer Branding */}
      <div className="fixed bottom-8 w-full text-center z-20 pointer-events-none">
        <span className="text-pink-400 font-black text-sm uppercase tracking-[0.5em] opacity-30 drop-shadow-sm">
          Bubu 💖 Dudu Forever
        </span>
      </div>
    </div>
  );
}

export default App;
