import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const Celebration = () => {
    useEffect(() => {
        const duration = 15 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center z-10 p-12 md:p-24 w-full max-w-6xl mx-auto glass-card rounded-[5rem] border-2 border-white/50 shadow-2xl"
        >
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, -5, 0]
                }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-9xl mb-12 inline-block drop-shadow-2xl"
            >
                🐻🐼💃
            </motion.div>

            <h1 className="text-7xl md:text-9xl font-black text-pink-600 mb-10 tracking-tighter drop-shadow-md">
                YAYYYY!!! 🎉💖
            </h1>

            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-3xl md:text-4xl text-pink-400 font-bold italic mb-12"
            >
                I knew you’d say yes 😍✨
            </motion.p>

            <div className="flex justify-center gap-4 text-5xl">
                {['✨', '💖', '💍', '🥂', '🌹'].map((emoji, i) => (
                    <motion.span
                        key={i}
                        animate={{ y: [0, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                    >
                        {emoji}
                    </motion.span>
                ))}
            </div>
        </motion.div>
    );
};

export default Celebration;
