import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sparkleShapes = [
    "M50 0l5 45h45l-40 10 15 45-25-35-25 35 15-45-40-10h45z", // Star
    "M50 10 L61 40 L91 40 L67 58 L77 88 L50 70 L23 88 L33 58 L9 40 L39 40 Z", // Classic Star
    "M50 20 L80 50 L50 80 L20 50 Z", // Diamond
    "M50 50 m-40 0 a 40 40 0 1 0 80 0 a 40 40 0 1 0 -80 0", // Circle
];

const sparkleColors = [
    "text-white",
    "text-valentine-rose",
    "text-valentine-gold",
    "text-valentine-mint",
    "text-valentine-pink",
    "text-[#ffffff]", // Pure light
];

const Sparkle = ({ x, y, id, shape, color, size, onComplete }) => {
    return (
        <motion.svg
            initial={{ scale: 0, opacity: 1, rotate: 0, x: x - size / 2, y: y - size / 2 }}
            animate={{
                scale: [0, 1.8, 0],
                opacity: [1, 1, 0],
                rotate: [0, 180, 360],
                y: y - 60 - Math.random() * 60,
                x: x - size / 2 + (Math.random() - 0.5) * 80
            }}
            transition={{ duration: 1 + Math.random() * 0.5, ease: "easeOut" }}
            onAnimationComplete={() => onComplete(id)}
            className={`fixed pointer-events-none z-[9999] fill-current drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] ${color}`}
            style={{ width: size, height: size }}
            viewBox="0 0 100 100"
        >
            <path d={shape} />
        </motion.svg>
    );
};

const ClickHeart = ({ x, y, id, onComplete }) => {
    const randomAngle = Math.random() * Math.PI * 2;
    const distance = 50 + Math.random() * 100;
    const destX = Math.cos(randomAngle) * distance;
    const destY = Math.sin(randomAngle) * distance;

    return (
        <motion.svg
            initial={{ scale: 0, opacity: 1, x: x - 10, y: y - 10 }}
            animate={{
                scale: [0, 1.5, 0],
                opacity: [1, 1, 0],
                x: x + destX,
                y: y + destY,
                rotate: Math.random() * 360
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onAnimationComplete={() => onComplete(id)}
            className="fixed pointer-events-none z-[9999] fill-current text-valentine-pink drop-shadow-sm"
            style={{ width: 20, height: 20 }}
            viewBox="0 0 100 100"
        >
            <path d="M50 85c-2-2-35-25-35-45 0-12 10-20 20-20 7 0 12 4 15 8 3-4 8-8 15-8 10 0 20 8 20 20 0 20-33 43-35 45z" />
        </motion.svg>
    );
};

const ClickSparkle = ({ x, y, id, shape, color, onComplete }) => {
    const randomAngle = Math.random() * Math.PI * 2;
    const distance = 40 + Math.random() * 80;
    const destX = Math.cos(randomAngle) * distance;
    const destY = Math.sin(randomAngle) * distance;

    return (
        <motion.svg
            initial={{ scale: 0, opacity: 1, x: x - 5, y: y - 5 }}
            animate={{
                scale: [0, 1.5, 0],
                opacity: [1, 1, 0],
                x: x + destX,
                y: y + destY,
                rotate: Math.random() * 720
            }}
            transition={{ duration: 0.6 + Math.random() * 0.4, ease: "easeOut" }}
            onAnimationComplete={() => onComplete(id)}
            className={`fixed pointer-events-none z-[9999] fill-current drop-shadow-sm ${color}`}
            style={{ width: 12, height: 12 }}
            viewBox="0 0 100 100"
        >
            <path d={shape} />
        </motion.svg>
    );
};

const CursorMagic = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [sparkles, setSparkles] = useState([]);
    const [clickEffects, setClickEffects] = useState([]);
    const [isHovering, setIsHovering] = useState(false);
    const [lastSpawn, setLastSpawn] = useState(0);

    const removeSparkle = useCallback((id) => {
        setSparkles(prev => prev.filter(s => s.id !== id));
    }, []);

    const removeClickEffect = useCallback((id) => {
        setClickEffects(prev => prev.filter(e => e.id !== id));
    }, []);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX: x, clientY: y } = e;
            setMousePos({ x, y });

            // Detect if hovering over clickable element
            const target = e.target;
            const isClickable = target.closest('button, a, [role="button"], .cursor-pointer, .cursor-grab, .cursor-grabbing');
            setIsHovering(!!isClickable);

            const now = Date.now();
            if (now - lastSpawn > 40) {
                const newSparkle = {
                    id: `${now}-${Math.random()}`,
                    x,
                    y,
                    shape: sparkleShapes[Math.floor(Math.random() * sparkleShapes.length)],
                    color: sparkleColors[Math.floor(Math.random() * sparkleColors.length)],
                    size: 10 + Math.random() * 15
                };
                setSparkles(prev => [...prev.slice(-25), newSparkle]);
                setLastSpawn(now);
            }
        };

        const handleClick = (e) => {
            const { clientX: x, clientY: y } = e;

            // Spawn Hearts
            const heartBursts = Array.from({ length: 6 }).map((_, i) => ({
                id: `heart-${Date.now()}-${i}`,
                type: 'heart',
                x,
                y
            }));

            // Spawn Sparkles
            const sparkleBursts = Array.from({ length: 8 }).map((_, i) => ({
                id: `sparkle-${Date.now()}-${i}`,
                type: 'sparkle',
                x,
                y,
                shape: sparkleShapes[Math.floor(Math.random() * sparkleShapes.length)],
                color: sparkleColors[Math.floor(Math.random() * sparkleColors.length)]
            }));

            setClickEffects(prev => [...prev, ...heartBursts, ...sparkleBursts]);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('click', handleClick);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('click', handleClick);
        };
    }, [lastSpawn]);

    return (
        <>
            {/* Heart Cursor Follower with Glow */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[10000] hidden md:block"
                animate={{
                    x: mousePos.x - 20,
                    y: mousePos.y - 20,
                    scale: isHovering ? 1.5 : 1
                }}
                transition={{
                    x: { type: "spring", stiffness: 450, damping: 28, mass: 0.5 },
                    y: { type: "spring", stiffness: 450, damping: 28, mass: 0.5 },
                    scale: { duration: 0.2 }
                }}
            >
                <motion.div
                    className="relative"
                    whileTap={{ scale: 1.5, rotate: [0, -10, 10, 0] }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                    <div className="absolute inset-0 bg-valentine-pink/30 blur-xl scale-150 rounded-full" />
                    <svg viewBox="0 0 100 100" className="w-10 h-10 text-valentine-pink fill-current drop-shadow-[0_0_10px_rgba(213,61,98,0.5)]">
                        <path d="M50 85c-2-2-35-25-35-45 0-12 10-20 20-20 7 0 12 4 15 8 3-4 8-8 15-8 10 0 20 8 20 20 0 20-33 43-35 45z" />
                    </svg>
                </motion.div>
            </motion.div>

            {/* Effects Layer */}
            <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
                <AnimatePresence>
                    {sparkles.map((sparkle) => (
                        <Sparkle
                            key={sparkle.id}
                            {...sparkle}
                            onComplete={removeSparkle}
                        />
                    ))}
                    {clickEffects.map((effect) => (
                        effect.type === 'heart' ? (
                            <ClickHeart
                                key={effect.id}
                                {...effect}
                                onComplete={removeClickEffect}
                            />
                        ) : (
                            <ClickSparkle
                                key={effect.id}
                                {...effect}
                                onComplete={removeClickEffect}
                            />
                        )
                    ))}
                </AnimatePresence>
            </div>
        </>
    );
};

export default CursorMagic;
