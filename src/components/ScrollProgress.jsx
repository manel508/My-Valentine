import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Heart, Star, Sparkles } from 'lucide-react';

const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();

    // Smooth the progress for the traveler
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const left = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

    return (
        <div className="fixed top-0 left-0 right-0 h-6 z-[100] group">
            {/* The Track */}
            <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]" />

            {/* The Progress Fill (Sparkly & Shimmering) */}
            <div className="absolute inset-y-0 left-0 w-full origin-left overflow-hidden">
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-valentine-pink/40 via-valentine-rose/40 to-valentine-pink/40 origin-left"
                    style={{ scaleX: smoothProgress }}
                >
                    {/* Sparkle Pattern Overlay */}
                    <div className="absolute inset-0 opacity-40 animate-pulse bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
                    <div className="absolute inset-0 shimmer-text opacity-30" />
                </motion.div>
            </div>

            {/* The Heart Traveler */}
            <motion.div
                style={{ left }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none"
            >
                <div className="relative">
                    {/* Magical Aura */}
                    <div className="absolute inset-0 bg-valentine-pink/50 blur-2xl scale-[4] rounded-full animate-pulse" />

                    <motion.div
                        animate={{
                            scale: [1, 1.25, 1],
                            rotate: [0, 10, -10, 0]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <Heart
                            size={28}
                            fill="currentColor"
                            className="text-valentine-pink drop-shadow-[0_0_15px_rgba(213,61,98,1)]"
                        />
                    </motion.div>

                    {/* Denser Floating Sparkles */}
                    <motion.div
                        animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], rotate: 90 }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
                        className="absolute -top-5 -right-4 text-valentine-gold"
                    >
                        <Sparkles size={14} fill="currentColor" />
                    </motion.div>

                    <motion.div
                        animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], rotate: -45 }}
                        transition={{ duration: 1.8, repeat: Infinity, delay: 0.3 }}
                        className="absolute -bottom-3 -left-5 text-white"
                    >
                        <Star size={10} fill="currentColor" />
                    </motion.div>

                    <motion.div
                        animate={{ opacity: [0, 0.8, 0], scale: [0, 1.2, 0], y: [-10, -30] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                        className="absolute top-0 left-6 text-valentine-rose"
                    >
                        <Star size={6} fill="currentColor" />
                    </motion.div>

                    <motion.div
                        animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.1 }}
                        className="absolute -top-2 left-[-1.5rem] text-valentine-mint"
                    >
                        <Sparkles size={12} />
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default ScrollProgress;
