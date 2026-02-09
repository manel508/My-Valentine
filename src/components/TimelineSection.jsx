import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Heart, Star, Camera, Compass, Sparkles } from 'lucide-react';
import Polaroid from './Polaroid';
import { SparkleSticker, HeartSticker, SunDoodle, SwirlDoodle } from './Stickers';
import Parallax from './Parallax';

import img1 from '../assets/IMG-20250609-WA0112.jpg';
import img2 from '../assets/IMG-20250721-WA0003.jpg';
import img3 from '../assets/IMG-20250721-WA0006.jpg';
import img4 from '../assets/IMG-20250721-WA0010.jpg';
import img5 from '../assets/IMG-20250721-WA0063.jpg';
import img6 from '../assets/IMG-20250915-WA0001.jpg';
import img7 from '../assets/IMG-20250915-WA0004.jpg';
import img8 from '../assets/IMG-20250922-WA0004.jpg';
import img9 from '../assets/IMG-20251003-WA0008.jpg';
import img10 from '../assets/IMG-20251202-WA0001.jpg';
import img11 from '../assets/IMG-20251208-WA0002.jpg';
import img12 from '../assets/IMG20240214152038.jpg';
import img13 from '../assets/IMG20260109111455.jpg';
import img14 from '../assets/IMG_20240312_113903_809.webp';
import img15 from '../assets/IMG_20250527_121537_624.webp';
import img16 from '../assets/IMG_20250611_120923_899.webp';
import img17 from '../assets/IMG_20251104_154515_767.webp';
import img18 from '../assets/IMG_20251117_132913_155.webp';

const ALL_IMAGES = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17, img18];

const TimelineSection = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
    const springX = useSpring(x, { stiffness: 100, damping: 30, restDelta: 0.001 });

    const milestones = [
        { emoji: "🌸", icon: <Heart />, rotation: -5 },
        { emoji: "✨", icon: <Star />, rotation: 8 },
        { emoji: "🍬", icon: <Camera />, rotation: -3 },
        { emoji: "🎀", icon: <Compass />, rotation: 10 },
        { emoji: "🎀", icon: <Heart />, rotation: -7 }
    ];

    return (
        <section ref={sectionRef} className="relative h-[400vh] bg-valentine-cream/30">
            <div className="sticky top-0 h-screen overflow-hidden flex items-center">
                {/* Background Parallax Elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <Parallax depth={0.4} className="absolute top-20 left-[10%] opacity-20">
                        <Star size={100} className="text-valentine-gold fill-current" />
                    </Parallax>
                    <Parallax depth={-0.3} className="absolute bottom-20 right-[20%] opacity-20">
                        <Heart size={150} className="text-valentine-pink fill-current" />
                    </Parallax>
                </div>

                <motion.div
                    style={{ x: springX }}
                    className="flex items-center gap-32 px-[10vw] relative z-10"
                >
                    {/* The Path Line & Heart Traveler */}
                    <div className="absolute top-1/2 left-0 w-full h-2 bg-valentine-pink/5 -translate-y-1/2 z-0 rounded-full border-t border-dashed border-valentine-pink/20">
                        {/* Progress Fill */}
                        <motion.div
                            style={{ scaleX: scrollYProgress, originX: 0 }}
                            className="w-full h-full bg-valentine-pink/30 rounded-full"
                        />

                        {/* The Heart Traveler - Similar to Cursor */}
                        <motion.div
                            style={{ left: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
                            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none"
                        >
                            <div className="relative">
                                {/* Glow effect matching cursor */}
                                <div className="absolute inset-0 bg-valentine-pink/40 blur-xl scale-[2.5] rounded-full" />
                                <motion.div
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        rotate: [0, 10, -10, 0]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                >
                                    <Heart
                                        size={40}
                                        fill="currentColor"
                                        className="text-valentine-pink drop-shadow-[0_0_15px_rgba(213,61,98,0.6)]"
                                    />

                                    {/* Additional bits to match cursor magic */}
                                    <motion.div
                                        animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5], rotate: 45 }}
                                        transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                                        className="absolute -top-4 -right-4 text-valentine-gold"
                                    >
                                        <Star size={12} fill="currentColor" />
                                    </motion.div>
                                    <motion.div
                                        animate={{ opacity: [0, 1, 0], scale: [0.3, 0.8, 0.3], rotate: -20 }}
                                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                                        className="absolute -bottom-2 -left-6 text-white"
                                    >
                                        <Star size={8} fill="currentColor" />
                                    </motion.div>
                                    <motion.div
                                        animate={{ opacity: [0, 0.8, 0], scale: [0.4, 1.2, 0.4] }}
                                        transition={{ duration: 1.2, repeat: Infinity, delay: 0.8 }}
                                        className="absolute top-6 -left-4 text-valentine-rose"
                                    >
                                        <Sparkles size={10} />
                                    </motion.div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>

                    {milestones.map((item, i) => (
                        <div key={i} className="relative flex-shrink-0 w-[400px]">
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="relative z-10 flex flex-col items-center"
                            >
                                <div className="w-16 h-16 rounded-full bg-valentine-pink text-white flex items-center justify-center mb-8 shadow-lg border-4 border-white">
                                    {item.icon}
                                </div>

                                <Polaroid
                                    image={ALL_IMAGES[i + 13]}
                                    caption={item.emoji}
                                    rotation={item.rotation}
                                    className="w-64 mb-6 shadow-xl hover:rotate-0 transition-transform duration-500"
                                />

                                {/* Random Decorative Stickers */}
                                {i % 2 === 0 ? (
                                    <SparkleSticker className="-top-10 -right-10 scale-150" delay={0.3} />
                                ) : (
                                    <HeartSticker className="-bottom-5 -left-10" rotation={-15} delay={0.4} />
                                )}
                            </motion.div>
                        </div>
                    ))}

                    {/* Extra End Spacing & A Finisher */}
                    <div className="flex-shrink-0 w-[400px] flex items-center justify-center">
                        <div className="text-center">
                            <h2 className="text-4xl md:text-6xl text-valentine-pink scrapbook-marker fairy-glow">
                                TO BE CONTINUED...
                            </h2>
                            <SunDoodle className="mx-auto mt-8 scale-150" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TimelineSection;
