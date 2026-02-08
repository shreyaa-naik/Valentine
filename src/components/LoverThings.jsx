import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Stars, MapPin, ShieldCheck } from 'lucide-react';

const LoverThings = ({ onNext }) => {
    const loversThings = [
        {
            title: "My Promises",
            icon: <ShieldCheck className="text-pink-400" />,
            content: "I promise to always be your Bubu, to cheer you up when you're sad, and to share all the snacks with you! 🍟"
        },
        {
            title: "Our Next Adventure",
            icon: <MapPin className="text-rose-400" />,
            content: "A moonlit dinner, a long walk, or just cuddles on the couch. Every moment with you is an adventure. 🌙"
        },
        {
            title: "Forever Things",
            icon: <Heart className="text-pink-500" />,
            content: "Infinite forehead kisses, holding hands forever, and being your #1 fan in everything you do! 💖"
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-7xl w-full mx-auto p-10 md:p-20 z-10"
        >
            <h2 className="text-5xl md:text-8xl font-black text-pink-600 text-center mb-16 md:mb-24 drop-shadow-md tracking-tight">
                All Our Lover Things 💖
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
                {loversThings.map((thing, i) => (
                    <motion.div
                        key={i}
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: i * 0.2, type: 'spring', damping: 20 }}
                        whileHover={{ y: -15, scale: 1.02 }}
                        className="glass-card p-10 rounded-[3rem] border-2 border-white/40 shadow-2xl text-center h-full flex flex-col items-center justify-center min-h-[350px]"
                    >
                        <motion.div
                            className="mb-8 bg-pink-50 p-6 rounded-full shadow-inner"
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 3, delay: i * 0.5 }}
                        >
                            {thing.icon}
                        </motion.div>
                        <h3 className="text-2xl font-black text-pink-500 mb-4 tracking-wide">{thing.title}</h3>
                        <p className="text-pink-400 text-lg italic leading-relaxed font-medium">
                            {thing.content}
                        </p>
                    </motion.div>
                ))}
            </div>

            <div className="flex justify-center">
                <motion.button
                    whileHover={{
                        scale: 1.1,
                        boxShadow: "0px 0px 30px rgba(244, 114, 182, 0.4)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onNext}
                    className="bg-gradient-to-br from-pink-500 to-rose-400 text-white px-16 py-6 rounded-3xl text-3xl font-black shadow-2xl transition-all"
                >
                    One Last Thing... ✨
                </motion.button>
            </div>
        </motion.div>
    );
};

export default LoverThings;
