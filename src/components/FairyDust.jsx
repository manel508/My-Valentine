import React from 'react';
import { motion } from 'framer-motion';

const FairyDustParticle = ({ delay, x, size, duration }) => (
    <motion.div
        initial={{ y: '110vh', x, opacity: 0, scale: 0 }}
        animate={{
            y: '-10vh',
            opacity: [0, 0.8, 0.8, 0],
            scale: [0, 1, 1, 0],
            x: `calc(${x} + ${Math.sin(delay) * 50}px)`
        }}
        transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut"
        }}
        className="fixed pointer-events-none z-0 bg-white rounded-full blur-[1px] shadow-[0_0_10px_white]"
        style={{ width: size, height: size }}
    />
);

const FairyDust = () => {
    const particles = Array.from({ length: 30 });

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {particles.map((_, i) => (
                <FairyDustParticle
                    key={i}
                    delay={Math.random() * 20}
                    x={`${Math.random() * 100}vw`}
                    size={Math.random() * 3 + 1}
                    duration={20 + Math.random() * 20}
                />
            ))}
        </div>
    );
};

export default FairyDust;
