import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Heart } from 'lucide-react';
import { HeartSticker, SketchArrow, SparkleSticker } from './Stickers';

const questions = [
    { id: 1, text: "What's our favorite song?", type: "text", placeholder: "Write here..." },
    { id: 2, text: "Where should our next date be?", type: "options", options: ["Moonlight Picnic", "Secret Garden", "Cinema Night", "Cozy Cafe"] },
    { id: 3, text: "Scale of 1-10, how cute are we together?", type: "range", min: 1, max: 10 },
    { id: 4, text: "A secret wish for us?", type: "textarea", placeholder: "Scribble it down..." },
];

const Questionnaire = () => {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleNext = () => {
        if (step < questions.length - 1) {
            setStep(step + 1);
        } else {
            setIsSubmitted(true);
        }
    };

    const handleAnswer = (val) => {
        setAnswers({ ...answers, [questions[step].id]: val });
    };

    return (
        <div className="max-w-2xl mx-auto relative px-4 py-12">
            <motion.div
                initial={{ rotate: -1 }}
                whileInView={{ rotate: 0 }}
                className="scrapbook-paper scrapbook-rough-edge p-8 md:p-16 relative bg-white shadow-2xl"
            >
                {/* Washi tape at corners */}
                <div className="scrapbook-tape -top-6 -left-10 -rotate-12 opacity-80" />
                <div className="scrapbook-tape -bottom-4 -right-8 rotate-12 opacity-60 bg-valentine-gold/40" />

                {/* Decorative Stickers */}
                <HeartSticker className="-top-8 -right-8" rotation={20} />
                <SketchArrow className="bottom-0 -left-16 hidden md:block" rotation={200} />

                <h2 className="text-5xl md:text-7xl text-center mb-12 text-valentine-text font-editorial tracking-tighter">
                    THE <span className="scrapbook-marker">SLAM BOOK</span>
                </h2>

                <AnimatePresence mode="wait">
                    {!isSubmitted ? (
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            className="space-y-10"
                        >
                            <div className="space-y-2">
                                <p className="text-sm font-editorial tracking-widest text-valentine-pink">QUESTION {step + 1}/{questions.length}</p>
                                <h3 className="text-3xl md:text-4xl font-handwritten text-valentine-text">{questions[step].text}</h3>
                            </div>

                            <div className="min-h-[160px] flex items-center">
                                {questions[step].type === "text" && (
                                    <input
                                        type="text"
                                        className="w-full p-4 border-b-2 border-dashed border-valentine-rose/50 bg-transparent text-3xl font-handwritten focus:outline-none placeholder:opacity-30"
                                        placeholder={questions[step].placeholder}
                                        onChange={(e) => handleAnswer(e.target.value)}
                                        value={answers[questions[step].id] || ""}
                                        autoFocus
                                    />
                                )}

                                {questions[step].type === "options" && (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                                        {questions[step].options.map((opt) => (
                                            <button
                                                key={opt}
                                                onClick={() => handleAnswer(opt)}
                                                className={`p-4 font-handwritten text-xl scrapbook-rough-edge transition-all ${answers[questions[step].id] === opt
                                                        ? 'bg-valentine-pink text-white -rotate-1'
                                                        : 'bg-valentine-rose/10 text-valentine-text hover:bg-valentine-rose/20 rotate-1 shadow-sm'
                                                    }`}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {questions[step].type === "range" && (
                                    <div className="space-y-6 w-full">
                                        <input
                                            type="range"
                                            min={questions[step].min}
                                            max={questions[step].max}
                                            className="w-full accent-valentine-pink h-2 bg-valentine-rose/20 rounded-lg appearance-none cursor-pointer"
                                            onChange={(e) => handleAnswer(e.target.value)}
                                            value={answers[questions[step].id] || 5}
                                        />
                                        <p className="text-center text-5xl font-editorial text-valentine-pink">
                                            {answers[questions[step].id] || 5}
                                        </p>
                                    </div>
                                )}

                                {questions[step].type === "textarea" && (
                                    <textarea
                                        className="w-full p-6 border-2 border-dashed border-valentine-rose/30 rounded-lg bg-transparent text-2xl font-handwritten focus:outline-none min-h-[120px] resize-none"
                                        placeholder={questions[step].placeholder}
                                        onChange={(e) => handleAnswer(e.target.value)}
                                        value={answers[questions[step].id] || ""}
                                    />
                                )}
                            </div>

                            <button
                                onClick={handleNext}
                                className="w-full py-6 bg-valentine-text text-white text-3xl font-editorial tracking-widest scrapbook-rough-edge hover:bg-valentine-pink transition-all flex items-center justify-center gap-4 group"
                            >
                                {step === questions.length - 1 ? "SEAL IT! ❤️" : "NEXT PAGE"}
                                <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center py-12 space-y-8"
                        >
                            <div className="relative inline-block px-8">
                                <SparkleSticker className="-top-10 -right-4" />
                                <h3 className="text-5xl md:text-7xl font-editorial text-valentine-pink">MEMENTO SAVED!</h3>
                            </div>
                            <p className="text-2xl md:text-3xl font-handwritten text-valentine-text leading-relaxed">
                                "These notes are tucked away safely in my heart. <br /> Can't wait to talk about them over dinner! ❤️"
                            </p>
                            <div className="flex justify-center pt-4">
                                <HeartSticker className="relative" rotation={15} />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default Questionnaire;
