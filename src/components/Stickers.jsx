import React from 'react';
import { motion } from 'framer-motion';
import Parallax from './Parallax';

const StickerWrapper = ({ children, className = "", rotation = 0, delay = 0, parallaxDepth = 0 }) => {
    const content = (
        <motion.div
            drag
            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
            whileDrag={{ scale: 1.2, zIndex: 50 }}
            initial={{
                scale: 0,
                rotate: rotation - 20,
                opacity: 0,
            }}
            whileInView={{
                scale: 1,
                rotate: rotation,
                opacity: 1,
            }}
            whileHover={{ scale: 1.1, rotate: rotation + 5 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay }}
            className={`cursor-grab active:cursor-grabbing select-none`}
        >
            {children}
        </motion.div>
    );

    return (
        <div className={`absolute ${className}`}>
            {parallaxDepth !== 0 ? (
                <Parallax depth={parallaxDepth}>
                    {content}
                </Parallax>
            ) : content}
        </div>
    );
};

const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (delay) => ({
        pathLength: 1,
        opacity: 1,
        transition: {
            pathLength: { delay, duration: 1.5, ease: "easeInOut" },
            opacity: { delay, duration: 0.5 }
        }
    })
};

export const HeartSticker = ({ className = "", rotation = 0, delay = 0, parallaxDepth = 0 }) => (
    <StickerWrapper className={className} rotation={rotation} delay={delay} parallaxDepth={parallaxDepth}>
        <svg viewBox="0 0 100 100" className="w-16 h-16 text-valentine-pink fill-current drop-shadow-sm transform -rotate-12">
            <path d="M50 85c-2-2-35-25-35-45 0-12 10-20 20-20 7 0 12 4 15 8 3-4 8-8 15-8 10 0 20 8 20 20 0 20-33 43-35 45z" />
        </svg>
    </StickerWrapper>
);

export const StarSticker = ({ className = "", rotation = 0, delay = 0, parallaxDepth = 0 }) => (
    <StickerWrapper className={className} rotation={rotation} delay={delay} parallaxDepth={parallaxDepth}>
        <svg viewBox="0 0 100 100" className="w-12 h-12 text-valentine-gold fill-current drop-shadow-sm">
            <path d="M50 15l10 30h32l-25 20 10 30-27-20-27 20 10-30-25-20h32z" />
        </svg>
    </StickerWrapper>
);

export const SketchArrow = ({ className = "", rotation = 0, delay = 0, parallaxDepth = 0 }) => (
    <StickerWrapper className={className} rotation={rotation} delay={delay} parallaxDepth={parallaxDepth}>
        <svg viewBox="0 0 100 100" className="w-20 h-20 text-valentine-text fill-none stroke-current stroke-[6] stroke-round">
            <motion.path
                variants={pathVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={delay}
                d="M20 60c10-10 40-20 70 0M75 45l15 15-15 15"
            />
        </svg>
    </StickerWrapper>
);

export const CircleSticker = ({ className = "", rotation = 0, delay = 0, parallaxDepth = 0 }) => (
    <StickerWrapper className={className} rotation={rotation} delay={delay} parallaxDepth={parallaxDepth}>
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-valentine-mint fill-none stroke-current stroke-[8] stroke-round opacity-80">
            <motion.circle
                variants={pathVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={delay}
                cx="50" cy="50" r="40" strokeDasharray="10 5"
            />
        </svg>
    </StickerWrapper>
);

export const SparkleSticker = ({ className = "", rotation = 0, delay = 0, parallaxDepth = 0 }) => (
    <StickerWrapper className={className} rotation={rotation} delay={delay} parallaxDepth={parallaxDepth}>
        <svg viewBox="0 0 100 100" className="w-10 h-10 text-white fill-current">
            <path d="M50 0l5 45h45l-40 10 15 45-25-35-25 35 15-45-40-10h45z" />
        </svg>
    </StickerWrapper>
);

export const FlowerDoodle = ({ className = "", rotation = 0, delay = 0, parallaxDepth = 0 }) => (
    <StickerWrapper className={className} rotation={rotation} delay={delay} parallaxDepth={parallaxDepth}>
        <svg viewBox="0 0 100 100" className="w-16 h-16 text-valentine-pink fill-current drop-shadow-sm">
            <path d="M50 35c-5-5-15-5-15 5 0 10 10 15 15 25 5-10 15-15 15-25 0-10-10-10-15-5z M35 50c-5-5-5-15 5-15 10 0 15 10 25 15-10 5-15 15-25 15-10 0-10-10-5-15z M50 65c-5 5-15 5-15-5 0-10 10-15 15-25 5 10 15 15 15 25 0 10-10 10-15 5z M65 50c5 5 5 15-5 15-10 0-15-10-25-15 10-5 15-15 25-15 10 0 10 10 5 15z" />
            <circle cx="50" cy="50" r="8" className="text-valentine-gold fill-current" />
        </svg>
    </StickerWrapper>
);

export const SwirlDoodle = ({ className = "", rotation = 0, delay = 0, parallaxDepth = 0 }) => (
    <StickerWrapper className={className} rotation={rotation} delay={delay} parallaxDepth={parallaxDepth}>
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-valentine-rose fill-none stroke-current stroke-[6] stroke-round">
            <motion.path
                variants={pathVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={delay}
                d="M50 50c-10-10-20 0-10 15s30 0 20-20-30-10-40 10"
            />
        </svg>
    </StickerWrapper>
);

export const RainbowDoodle = ({ className = "", rotation = 0, delay = 0, parallaxDepth = 0 }) => (
    <StickerWrapper className={className} rotation={rotation} delay={delay} parallaxDepth={parallaxDepth}>
        <svg viewBox="0 0 100 100" className="w-20 h-14 fill-none stroke-[8] stroke-round">
            <motion.path
                variants={pathVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={delay}
                d="M20 70c0-30 60-30 60 0"
                className="text-valentine-pink stroke-current"
            />
            <motion.path
                variants={pathVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={delay + 0.2}
                d="M35 70c0-15 30-15 30 0"
                className="text-valentine-gold stroke-current"
            />
        </svg>
    </StickerWrapper>
);

export const SunDoodle = ({ className = "", rotation = 0, delay = 0, parallaxDepth = 0 }) => (
    <StickerWrapper className={className} rotation={rotation} delay={delay} parallaxDepth={parallaxDepth}>
        <svg viewBox="0 0 100 100" className="w-16 h-16 text-valentine-gold fill-current">
            <circle cx="50" cy="50" r="20" />
            <g className="stroke-current stroke-[4] stroke-round">
                {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
                    <line key={angle} x1="50" y1="20" x2="50" y2="5" transform={`rotate(${angle} 50 50)`} />
                ))}
            </g>
        </svg>
    </StickerWrapper>
);
