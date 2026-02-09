import React from 'react';
import { motion } from 'framer-motion';

const PaperHeart = ({ delay, x, size, rotation }) => (
    <motion.div
        initial={{ y: '110vh', x, rotate: rotation, opacity: 0 }}
        animate={{
            y: '-20vh',
            rotate: rotation + 360,
            opacity: [0, 0.4, 0]
        }}
        transition={{
            duration: 15 + Math.random() * 10,
            delay,
            repeat: Infinity,
            ease: "linear"
        }}
        className="fixed pointer-events-none z-0"
        style={{ width: size, height: size }}
    >
        <svg viewBox="0 0 100 100" className="w-full h-full text-valentine-pink fill-current opacity-30">
            {/* Irregular hand-drawn-like heart */}
            <path d="M50 85c-2-2-35-25-35-45 0-12 10-20 20-20 7 0 12 4 15 8 3-4 8-8 15-8 10 0 20 8 20 20 0 20-33 43-35 45z" />
            {/* Texture overlay (simulated with standard SVG pattern for reliability) */}
            <rect width="100" height="100" fill="url(#paperPattern)" style={{ mixBlendMode: 'multiply' }} />
            <defs>
                <pattern id="paperPattern" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="rgba(0,0,0,0.1)" />
                </pattern>
            </defs>
        </svg>
    </motion.div>
);

const FloatingHearts = () => {
    const hearts = Array.from({ length: 15 });

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((_, i) => (
                <PaperHeart
                    key={i}
                    delay={i * 2}
                    x={`${Math.random() * 100}vw`}
                    size={Math.random() * 30 + 20}
                    rotation={Math.random() * 360}
                />
            ))}
        </div>
    );
};

export default FloatingHearts;
