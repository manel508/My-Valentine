import React from 'react';
import { motion } from 'framer-motion';

const SpeechBubble = ({
    children,
    className = "",
    color = "bg-white",
    tailPosition = "left",
    rotation = 0
}) => {
    const tailVariants = {
        left: "left-10 -bottom-6 -rotate-12",
        right: "right-10 -bottom-6 rotate-12",
        top: "left-1/2 -top-6 -translate-x-1/2 rotate-180"
    };

    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: rotation - 5 }}
            whileInView={{ scale: 1, opacity: 1, rotate: rotation }}
            viewport={{ once: true }}
            className={`relative p-8 md:p-12 ${color} ${className} scrapbook-paper scrapbook-rough-edge`}
        >
            <div className="relative z-10">
                {children}
            </div>

            {/* Hand-drawn tail */}
            <div className={`absolute w-12 h-12 ${color} scrapbook-rough-edge ${tailVariants[tailPosition]}`}
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
        </motion.div>
    );
};

export default SpeechBubble;
