import React from 'react';
import { motion } from 'framer-motion';
import { HeartSticker, StarSticker, SparkleSticker } from './Stickers';

const notes = [
    { text: "Your morning coffee face ☕", color: "bg-white", rotation: -2, tape: "left" },
    { text: "How you always know what I'm thinking", color: "bg-valentine-rose/40", rotation: 3, tape: "top" },
    { text: "Your obsession with silly memes", color: "bg-valentine-yellow/20", rotation: -1, tape: "right" },
    { text: "The way you hold my hand", color: "bg-white", rotation: 4, tape: "bottom" },
    { text: "Our late night walk talks", color: "bg-valentine-mint/30", rotation: -3, tape: "top" },
    { text: "You're my favorite person, period.", color: "bg-white", rotation: 2, tape: "left" },
];

const ReasonsSection = () => {
    return (
        <div className="relative py-20 px-4 min-h-[80vh] flex flex-col items-center">
            <h2 className="text-6xl md:text-8xl text-valentine-text mb-20 scrapbook-marker transform -rotate-2">
                REASONS WHY...
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl w-full relative">
                {/* Decorative stickers scattered around */}
                <HeartSticker className="-top-10 left-0 hidden md:block" rotation={15} delay={0.5} />
                <SparkleSticker className="top-1/2 -right-10" />
                <StarSticker className="-bottom-10 left-1/4" rotation={-10} delay={0.8} />

                {notes.map((note, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8, rotate: note.rotation - 10 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: note.rotation }}
                        whileHover={{ scale: 1.05, rotate: note.rotation + 2 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className={`scrapbook-paper scrapbook-rough-edge p-8 shadow-xl relative min-h-[180px] flex items-center justify-center text-center ${note.color}`}
                    >
                        {/* Washi Tape */}
                        <div className={`scrapbook-tape opacity-60 pointer-events-none 
                            ${note.tape === 'left' ? '-top-4 -left-8 -rotate-12' :
                                note.tape === 'top' ? '-top-6 left-1/2 -translate-x-1/2 rotate-2' :
                                    note.tape === 'right' ? '-top-4 -right-8 rotate-12' :
                                        '-bottom-4 right-1/2 translate-x-1/2 -rotate-3'}`}
                        />

                        <p className="font-handwritten text-2xl md:text-3xl text-valentine-text leading-tight">
                            {note.text}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ReasonsSection;
