import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, Sparkles } from 'lucide-react';
import Magnetic from './Magnetic';

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 500) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <Magnetic strength={0.4} className="fixed bottom-8 right-8 z-[90]">
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5, y: 50, rotate: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.5, y: 50, rotate: 20 }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={scrollToTop}
                        className="w-16 h-16 bg-white text-valentine-pink rounded-full shadow-[0_0_30px_rgba(213,61,98,0.3)] border-4 border-valentine-pink/20 flex items-center justify-center group cursor-pointer overflow-visible"
                    >
                        <div className="relative">
                            {/* Glow */}
                            <div className="absolute inset-0 bg-valentine-pink/20 blur-xl scale-150 rounded-full group-hover:bg-valentine-pink/40 transition-colors" />

                            <Heart size={32} fill="currentColor" className="relative z-10 drop-shadow-sm" />

                            {/* Magic Sparkles */}
                            <motion.div
                                animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="absolute -top-6 -left-2 text-valentine-gold"
                            >
                                <Star size={12} fill="currentColor" />
                            </motion.div>
                            <motion.div
                                animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                                className="absolute -bottom-4 -right-4 text-valentine-rose"
                            >
                                <Sparkles size={14} />
                            </motion.div>
                        </div>
                    </motion.button>
                </Magnetic>
            )}
        </AnimatePresence>
    );
};

export default BackToTop;
