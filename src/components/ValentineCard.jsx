import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ValentineCard = ({ onYes }) => {
    const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
    const [noButtonScale, setNoButtonScale] = useState(1);
    const [noButtonRotate, setNoButtonRotate] = useState(0);

    const handleNoHover = () => {
        // Randomized movement
        const newX = (Math.random() - 0.5) * 500;
        const newY = (Math.random() - 0.5) * 500;

        // Chaotic changes
        const newScale = Math.max(0.3, noButtonScale * 0.8);
        const newRotate = (Math.random() - 0.5) * 90;

        setNoButtonPos({ x: newX, y: newY });
        setNoButtonScale(newScale);
        setNoButtonRotate(newRotate);
    };

    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 1.2, opacity: 0 }}
            transition={{ type: 'spring', damping: 15, stiffness: 80 }}
            className="relative z-10 glass-card p-12 md:p-24 rounded-[4rem] shadow-2xl text-center max-w-4xl w-full mx-auto border-2 border-white/60 overflow-hidden"
        >
            {/* Animated Glowing Border Effect */}
            <motion.div
                className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                animate={{
                    background: [
                        "conic-gradient(from 0deg at 50% 50%, #f472b6, #fb7185, #f472b6)",
                        "conic-gradient(from 360deg at 50% 50%, #f472b6, #fb7185, #f472b6)"
                    ]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{ filter: "blur(40px)" }}
            />

            {/* Decorative Hearts in Card */}
            <div className="absolute top-6 left-6 text-pink-200/40 text-5xl transform -rotate-12 select-none">💖</div>
            <div className="absolute bottom-6 right-6 text-pink-200/40 text-5xl transform rotate-12 select-none">💖</div>

            {/* Dudu & Bubu Innovative Use */}
            <div className="mb-10 relative inline-block">
                <motion.div
                    animate={{
                        scale: [1, 1.05, 1],
                        rotate: [0, 2, -2, 0]
                    }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="relative z-10"
                >
                    {/* Using local asset as requested by user */}
                    <img
                        src="/image.jpeg"
                        alt="Dudu and Bubu"
                        className="w-72 h-72 mx-auto rounded-3xl shadow-2xl border-4 border-white/80 object-cover"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'block';
                        }}
                    />
                    <div className="hidden text-[10rem] py-10">🐻🐼</div>
                </motion.div>

                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.4, 1, 0.4],
                        rotate: [0, 15, -15, 0]
                    }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="absolute -top-6 -right-6 text-5xl"
                >
                    ✨
                </motion.div>
            </div>

            <h1 className="text-5xl md:text-6xl font-black text-pink-600 mb-8 leading-tight drop-shadow-md">
                Will you be my Valentine? 💖
            </h1>

            <p className="text-2xl text-pink-400 mb-12 font-bold italic tracking-wide">
                "I promise to be the Bubu to your Dudu forever! 🐼🐻"
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-10 relative min-h-[160px]">
                <motion.button
                    whileHover={{
                        scale: 1.1,
                        boxShadow: "0px 0px 30px rgba(244, 114, 182, 0.5)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onYes}
                    className="bg-gradient-to-br from-pink-500 via-rose-400 to-pink-600 text-white px-14 py-6 rounded-3xl text-4xl font-black shadow-2xl transition-all z-20 heart-beat-anim"
                >
                    YES 💘
                </motion.button>

                <motion.button
                    onMouseEnter={handleNoHover}
                    animate={{
                        x: noButtonPos.x,
                        y: noButtonPos.y,
                        scale: noButtonScale,
                        rotate: noButtonRotate
                    }}
                    transition={{ type: 'spring', damping: 12, stiffness: 200 }}
                    className="bg-white/40 backdrop-blur-md text-pink-300 px-10 py-4 rounded-3xl text-2xl font-black border-2 border-white/30 shadow-xl"
                >
                    NO 😅
                </motion.button>
            </div>

            <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="mt-12 text-pink-400 font-bold text-base uppercase tracking-[0.2em]"
            >
                Click YES to start our forever journey... ✨
            </motion.div>
        </motion.div>
    );
};

export default ValentineCard;
