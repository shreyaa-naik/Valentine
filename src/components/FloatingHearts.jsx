import React from 'react';
import { motion } from 'framer-motion';

const FloatingHearts = () => {
    const hearts = Array.from({ length: 20 });

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {hearts.map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-2xl"
                    initial={{
                        top: '120%',
                        left: `${Math.random() * 100}%`,
                        opacity: 0,
                        scale: 0.5,
                    }}
                    animate={{
                        top: '-20%',
                        opacity: [0, 1, 1, 0],
                        scale: [0.5, 1, 1, 0.5],
                        rotate: [0, 45, -45, 0],
                    }}
                    transition={{
                        duration: Math.random() * 10 + 10,
                        repeat: Infinity,
                        delay: Math.random() * 20,
                        ease: "linear",
                    }}
                >
                    {['💖', '💗', '💓', '❤️', '💕'][Math.floor(Math.random() * 5)]}
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingHearts;
