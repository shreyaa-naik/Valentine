import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoveQuiz = ({ onComplete }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [showFeedback, setShowFeedback] = useState(null);

    const questions = [
        {
            question: "Who is the cuter one? 🐻🐼",
            options: ["Dudu ", "Bubu ", "Obviously both of us! ✨"],
            answer: 2
        },
        {
            question: "What is Bubu's favorite thing to do with Dudu?",
            options: ["Sharing Snacks 🍟", "Infinite Cuddles 🫂", "Stealing Dudu's hoodies 🧥"],
            answer: 1
        },
        {
            question: "How much do I love you?",
            options: ["To the moon and back 🌙", "Infinite times infinity ♾️", "More than Bubu loves bamboo! 🎋"],
            answer: 1
        }
    ];

    const handleAnswer = (index) => {
        setShowFeedback(index === questions[currentStep].answer ? 'correct' : 'funny');
        setTimeout(() => {
            setShowFeedback(null);
            if (currentStep < questions.length - 1) {
                setCurrentStep(currentStep + 1);
            } else {
                onComplete();
            }
        }, 1500);
    };

    return (
        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-3xl w-full glass-card p-8 md:p-20 rounded-[3.5rem] shadow-2xl text-center border-2 border-white/40 relative overflow-hidden mx-auto"
        >
            {/* Subtle Background Glow for Quiz */}
            <div className="absolute inset-0 bg-pink-100/10 pointer-events-none" />

            <h2 className="text-4xl md:text-6xl font-black text-pink-600 mb-8 md:mb-16 drop-shadow-sm tracking-tight relative z-10">
                The Lover's Quiz 🧠💖
            </h2>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentStep}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                    className="min-h-[300px] flex flex-col justify-center relative z-10 px-2 md:px-0"
                >
                    <p className="text-2xl md:text-4xl text-pink-500 font-bold mb-10 md:mb-14 italic leading-snug">
                        "{questions[currentStep].question}"
                    </p>

                    <div className="grid grid-cols-1 gap-6">
                        {questions[currentStep].options.map((option, i) => (
                            <motion.button
                                key={i}
                                whileHover={{ scale: 1.05, backgroundColor: "rgba(251, 226, 230, 0.9)" }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleAnswer(i)}
                                className="bg-white/50 backdrop-blur-sm text-pink-600 py-6 px-10 rounded-3xl font-black text-xl md:text-2xl border-2 border-pink-100 transition-all shadow-sm hover:shadow-pink-200/50"
                            >
                                {option}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </AnimatePresence>

            <AnimatePresence>
                {showFeedback && (
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1.2, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl z-50 pointer-events-none`}
                    >
                        {showFeedback === 'correct' ? '✅🥰' : '😜💘'}
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="mt-8 text-pink-300 text-sm font-bold">
                Question {currentStep + 1} of {questions.length}
            </div>
        </motion.div>
    );
};

export default LoveQuiz;
