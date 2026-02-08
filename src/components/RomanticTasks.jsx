import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const RomanticTasks = ({ onComplete }) => {
    const [tasks, setTasks] = useState([
        { id: 1, text: "Give Bubu a big hug (virtually or real!) 🫂", done: false },
        { id: 2, text: "Promise to always share your snacks 🍟", done: false },
        { id: 3, text: "Tell Bubu she's the most beautiful person ever 👸", done: false },
        { id: 4, text: "Prepare for a lifetime of Dudu & Bubu vibes 🐻🐼", done: false }
    ]);

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
    };

    const allDone = tasks.every(t => t.done);

    return (
        <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="max-w-3xl w-full glass-card p-10 md:p-20 rounded-[4rem] shadow-2xl border-2 border-white/50 mx-auto"
        >
            <h2 className="text-4xl md:text-6xl font-black text-pink-600 text-center mb-12 md:mb-16 drop-shadow-md tracking-tight">
                Tasks For U 📋💘
            </h2>

            <div className="space-y-4 mb-10">
                {tasks.map((task) => (
                    <motion.div
                        key={task.id}
                        whileHover={{ x: 10 }}
                        onClick={() => toggleTask(task.id)}
                        className={`flex items-center gap-4 p-5 rounded-2xl cursor-pointer transition-all border-2 
              ${task.done ? 'bg-pink-100/50 border-pink-300 opacity-70' : 'bg-white/60 border-pink-50 hover:border-pink-200 shadow-sm'}`}
                    >
                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all
              ${task.done ? 'bg-pink-500 border-pink-500' : 'bg-white border-pink-200'}`}>
                            {task.done && <Check size={20} className="text-white" />}
                        </div>
                        <span className={`text-lg font-bold ${task.done ? 'text-pink-600 line-through' : 'text-pink-400'}`}>
                            {task.text}
                        </span>
                    </motion.div>
                ))}
            </div>

            <motion.button
                disabled={!allDone}
                whileHover={allDone ? { scale: 1.05 } : {}}
                whileTap={allDone ? { scale: 0.95 } : {}}
                onClick={onComplete}
                className={`w-full py-5 rounded-3xl text-2xl font-black shadow-xl transition-all
          ${allDone
                        ? 'bg-gradient-to-r from-pink-500 to-rose-400 text-white cursor-pointer shadow-pink-200'
                        : 'bg-gray-100 text-gray-300 cursor-not-allowed shadow-none'}`}
            >
                {allDone ? "All Tasks Completed! 💖" : "Complete All Tasks to Proceed..."}
            </motion.button>
        </motion.div>
    );
};

export default RomanticTasks;
