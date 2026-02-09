import React from 'react';
import { motion } from 'framer-motion';
import defaultImage from '../assets/IMG20260109111455.jpg';

const Polaroid = ({ image, caption, rotation = 0, className = "" }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: rotation - 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: rotation }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, rotate: rotation + 2, zIndex: 10 }}
            className={`relative inline-block ${className}`}
        >
            <div className="scrapbook-paper scrapbook-rough-edge shadow-2xl p-4 pb-16">
                <div className="w-full aspect-square overflow-hidden bg-gray-100 mb-4">
                    <img
                        src={image || defaultImage}
                        alt={caption}
                        className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
                    />
                </div>
                {caption && (
                    <p className="font-handwritten text-2xl text-center text-valentine-text mt-2">
                        {caption}
                    </p>
                )}
            </div>

            {/* Central Washi Tape Decoration */}
            <div className="scrapbook-tape -top-4 left-1/2 -translate-x-1/2 rotate-3" />

            {/* Subtle shadow decoration */}
            <div className="absolute bottom-4 right-4 w-3 h-3 bg-black/10 rounded-full blur-sm" />
        </motion.div>
    );
};

export default Polaroid;
