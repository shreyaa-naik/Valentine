import React from 'react';
import { motion } from 'framer-motion';

const RomanticBackground = () => {
    const petals = Array.from({ length: 25 });
    const hearts = Array.from({ length: 25 });
    const bokeh = Array.from({ length: 15 });

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 soft-glow-bg">
            {/* Drifting Petals - Density Increased */}
            {petals.map((_, i) => (
                <div
                    key={`petal-${i}`}
                    className="drifting-petal text-xl md:text-3xl"
                    style={{
                        left: `${Math.random() * 100}%`,
                        animationDuration: `${Math.random() * 15 + 10}s`,
                        animationDelay: `${Math.random() * 25}s`,
                        opacity: Math.random() * 0.5 + 0.3,
                    }}
                >
                    {['🌸', '🍃', '💮', '✨'][Math.floor(Math.random() * 4)]}
                </div>
            ))}

            {/* Rising Hearts - Density Increased */}
            {hearts.map((_, i) => (
                <motion.div
                    key={`heart-${i}`}
                    className="absolute text-pink-300 drop-shadow-sm"
                    initial={{
                        bottom: '-10%',
                        left: `${Math.random() * 100}%`,
                        opacity: 0,
                        scale: 0.5,
                    }}
                    animate={{
                        bottom: '110%',
                        opacity: [0, 0.7, 0.7, 0],
                        scale: [0.5, 1.2, 1.2, 0.5],
                        x: [0, Math.random() * 100 - 50, 0],
                    }}
                    transition={{
                        duration: Math.random() * 10 + 15,
                        repeat: Infinity,
                        delay: Math.random() * 25,
                        ease: "linear",
                    }}
                >
                    {['💖', '💗', '💕', '💘'][Math.floor(Math.random() * 4)]}
                </motion.div>
            ))}

            {/* Deep Bokeh / Glow Dots - Larger and More Immersive */}
            {bokeh.map((_, i) => (
                <motion.div
                    key={`bokeh-${i}`}
                    className="absolute bg-pink-100/30 rounded-full blur-[60px] md:blur-[120px]"
                    style={{
                        width: `${Math.random() * 400 + 200}px`,
                        height: `${Math.random() * 400 + 200}px`,
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                        duration: Math.random() * 8 + 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
};

export default RomanticBackground;
