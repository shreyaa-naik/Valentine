import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LoveLetter = ({ onOpen }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="relative cursor-pointer z-10"
                onClick={() => setIsOpen(true)}
            >
                {/* ENVELOPE */}
                <motion.div
                    animate={isOpen ? { rotateX: 180, scale: 0.8, opacity: 0 } : { rotateX: 0, scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="w-80 h-52 bg-pink-100/80 backdrop-blur-md rounded-b-lg shadow-2xl border-2 border-white/50 flex items-center justify-center group"
                >
                    <motion.span
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="text-6xl drop-shadow-lg"
                    >
                        💌
                    </motion.span>

                    {/* Flap */}
                    <div className="absolute top-0 left-0 w-full h-full bg-pink-200/50 clip-envelope-flap origin-top" />
                </motion.div>

                {/* LETTER */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ y: 100, opacity: 0, scale: 0.8 }}
                            animate={{ y: 0, opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ delay: 0.2, duration: 0.8, type: 'spring' }}
                            onClick={(e) => e.stopPropagation()}
                            className="
                absolute left-1/2 -translate-x-1/2 -translate-y-1/2 top-1/2
                w-[90%] md:w-[35rem] max-h-[85vh]
                glass-card
                text-black
                p-10 md:p-16
                rounded-[4rem]
                shadow-[0_20px_60px_rgba(255,182,193,0.6)]
                border-2 border-white/60
                z-[9999]
                overflow-y-auto
                custom-scrollbar
              "
                        >
                            <h2 className="font-serif text-3xl md:text-4xl text-pink-600 mb-8 text-center drop-shadow-sm font-black">
                                My Dearest Love 💖
                            </h2>

                            <div className="space-y-6 text-pink-600 text-lg md:text-xl leading-relaxed italic font-medium">
                                <p>
                                    Every single day with you feels like something out of a soft,
                                    romantic dream. You walked into my life quietly, but somehow
                                    became the loudest happiness in my heart.
                                </p>

                                <p>
                                    Loving you feels effortless, like breathing — natural and
                                    necessary. You are my comfort on difficult days and my favorite
                                    reason to smile on the best ones.
                                </p>

                                <p>
                                    Just like Dudu and Bubu, we find joy in the smallest moments:
                                    silly laughs, quiet hugs, and unspoken understanding. I wouldn’t
                                    trade that magic for anything in the world.
                                </p>

                                <p>
                                    Thank you for being my safe place, my partner in chaos, and the
                                    person I want to choose every single day — today, tomorrow,
                                    and always.
                                </p>
                            </div>

                            <p className="text-pink-500 font-extrabold italic my-10 text-center text-2xl">
                                Forever yours,
                                <br />
                                <span className="text-pink-600">Shreya (your Bubu 💞)</span>
                            </p>

                            <motion.button
                                whileHover={{
                                    scale: 1.05,
                                    backgroundColor: "#000",
                                    boxShadow: "0px 10px 20px rgba(0,0,0,0.2)"
                                }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onOpen}
                                className="
                  w-full
                  bg-black
                  text-white
                  px-8
                  py-5
                  rounded-3xl
                  text-xl
                  font-black
                  shadow-2xl
                  border-2 border-black
                  transition-all
                "
                            >
                                Finished Reading? Tap Here! ✨
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default LoveLetter;
