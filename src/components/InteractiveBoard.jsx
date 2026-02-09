import React, { useState, useCallback } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Star, Clover, Heart, Bookmark, Camera, Sparkles } from 'lucide-react';
import { FlowerDoodle, SwirlDoodle, RainbowDoodle, SunDoodle, StarSticker, HeartSticker } from './Stickers';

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

// --- ENCHANTED COMPONENTS ---

// Magic Sparkly Trail for dragging
const DragSparkle = ({ x, y, id, onComplete }) => (
    <motion.div
        initial={{ scale: 0, opacity: 1, x, y }}
        animate={{
            scale: [0, 1.2, 0],
            opacity: [1, 1, 0],
            y: y - 50,
            x: x + (Math.random() - 0.5) * 40
        }}
        transition={{ duration: 0.8 }}
        onAnimationComplete={() => onComplete(id)}
        className="absolute pointer-events-none z-[1000] text-valentine-gold"
    >
        <Star size={12} fill="currentColor" className="drop-shadow-glow" />
    </motion.div>
);

const WashiTape = ({ type = "gold", rotation = 0, className = "" }) => {
    const styles = {
        gold: "bg-gradient-to-r from-valentine-cream via-valentine-rose to-valentine-cream border-y border-valentine-rose/20 opacity-70",
        pink: "bg-valentine-pink opacity-50 border-y border-white/20",
        checkered: "bg-valentine-gold opacity-30"
    };

    return (
        <div
            className={`absolute h-8 w-32 shadow-sm mix-blend-multiply ${styles[type]} ${className}`}
            style={{
                rotate: `${rotation}deg`,
                backgroundImage: type === 'checkered' ? 'radial-gradient(#4d8af0 2px, transparent 0)' : 'none',
                backgroundSize: type === 'checkered' ? '12px 12px' : 'auto'
            }}
        />
    );
};

// Reusable Draggable Wrapper with Drag Trails
const DraggableElement = ({ children, initialPos = { x: 0, y: 0 }, rotation = 0, zIndex = 10, isPhoto = false }) => {
    const [sparkles, setSparkles] = useState([]);

    const addSparkle = useCallback((e, info) => {
        const id = `${Date.now()}-${Math.random()}`;
        setSparkles(prev => [...prev, { id, x: info.point.x - 400, y: info.point.y - 1200 }]); // Approximation for board relative pos
    }, []);

    const removeSparkle = useCallback((id) => {
        setSparkles(prev => prev.filter(s => s.id !== id));
    }, []);

    return (
        <>
            {sparkles.map(s => <DragSparkle key={s.id} {...s} onComplete={removeSparkle} />)}
            <motion.div
                drag
                dragMomentum={false}
                initial={{ ...initialPos, rotate: rotation, scale: 0 }}
                whileInView={{ scale: 1 }}
                whileHover={{
                    scale: 1.05,
                    zIndex: 100,
                    cursor: 'grab',
                    boxShadow: isPhoto ? "0 0 35px rgba(255,255,255,0.7)" : "none"
                }}
                whileDrag={{ scale: 1.1, zIndex: 200, cursor: 'grabbing' }}
                onDrag={addSparkle}
                className="absolute"
                style={{ left: initialPos.x, top: initialPos.y, zIndex }}
            >
                {children}
            </motion.div>
        </>
    );
};

const CloudNote = ({ color, children, rotation = 0, initialPos = { x: 0, y: 0 }, size = "normal" }) => (
    <DraggableElement initialPos={initialPos} rotation={rotation}>
        <div className={`relative ${color} cloud-note shadow-lg ${size === 'small' ? 'min-w-[140px] py-4' : 'min-w-[180px] py-6'} max-w-[240px] flex flex-col items-center px-6`}>
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                <div className="w-5 h-5 bg-red-600 rounded-full border-2 border-red-800 shadow-md relative">
                    <div className="absolute top-1 left-1 w-1.5 h-1.5 bg-white/40 rounded-full" />
                </div>
            </div>
            <div className={`font-handwritten ${size === 'small' ? 'text-xs' : 'text-sm'} text-center leading-tight`}>
                {children}
            </div>
        </div>
    </DraggableElement>
);

const MagicStarBackground = ({ initialPos }) => (
    <motion.div
        animate={{
            scale: [1, 2, 1],
            opacity: [0.1, 0.5, 0.1],
            rotate: [0, 180, 360]
        }}
        transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            ease: "easeInOut"
        }}
        className="absolute pointer-events-none text-valentine-gold"
        style={{ left: initialPos.x, top: initialPos.y }}
    >
        <Star size={8 + Math.random() * 8} fill="currentColor" className="sticker-glow" />
    </motion.div>
);

const InteractiveBoard = () => {
    // Parallax Values
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(x);
        mouseY.set(y);
    };

    const bgX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), { stiffness: 100, damping: 30 });
    const bgY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-20, 20]), { stiffness: 100, damping: 30 });

    return (
        <div
            onMouseMove={handleMouseMove}
            className="relative py-4 px-4 flex flex-col items-center bg-valentine-cream/20 min-h-[140vh] overflow-hidden"
        >
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

            {/* Decorative Header */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="text-center mb-4 relative z-50 pointer-events-none"
            >
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-valentine-pink/5 blur-[100px] rounded-full" />
                <h2 className="text-4xl md:text-[5rem] text-valentine-pink font-sans font-black tracking-tighter uppercase leading-[0.8] fairy-glow">
                    THE MAGIC <br />
                    <span className="text-valentine-text/5 tracking-[0.2em] ml-10">UNIVERSE</span>
                </h2>
                <p className="font-handwritten text-xl md:text-2xl text-valentine-pink/30 mt-6 italic">Every scattering piece, a million shared memories.</p>
            </motion.div>

            <motion.div
                style={{ x: bgX, y: bgY }}
                className="relative w-full max-w-[1200px] aspect-[1/1] md:aspect-[1.4/1] grid-board rounded-sm p-12 overflow-visible shadow-[0_0_80px_rgba(0,0,0,0.1)] bg-[radial-gradient(circle_at_center,_white_0%,_#fffdf9_100%)]"
            >
                {/* Magic Particles */}
                {Array.from({ length: 30 }).map((_, i) => (
                    <MagicStarBackground key={i} initialPos={{ x: `${Math.random() * 100}%`, y: `${Math.random() * 100}%` }} />
                ))}

                {/* --- DENSE LAYER: NOTES (Hyper-Dense & Tightly Compounded) --- */}
                <CloudNote color="bg-valentine-pink/10 text-valentine-pink" initialPos={{ x: '15%', y: '12%' }} rotation={-5}>Laughing at <br />silly jokes 🤭</CloudNote>
                <CloudNote color="bg-valentine-mint/10 text-valentine-mint" initialPos={{ x: '25%', y: '10%' }} rotation={3}>Support for <br />crazy dreams 🚀</CloudNote>
                <CloudNote color="bg-valentine-rose/10 text-valentine-rose" initialPos={{ x: '38%', y: '15%' }} rotation={-1}>Late night <br />galaxy talks 🌌</CloudNote>
                <CloudNote color="bg-valentine-mint/10 text-valentine-mint" initialPos={{ x: '50%', y: '12%' }} rotation={4}>Ordinary turned <br />special ✨</CloudNote>
                <CloudNote color="bg-valentine-pink/10 text-valentine-pink" initialPos={{ x: '62%', y: '15%' }} rotation={-2}>My favorite <br />human ever 🌎</CloudNote>
                <CloudNote color="bg-valentine-gold/10 text-valentine-gold" initialPos={{ x: '75%', y: '12%' }} rotation={6}>Sunshine on <br />cloudy days ☀️</CloudNote>

                <CloudNote color="bg-valentine-rose/20 text-valentine-rose" initialPos={{ x: '18%', y: '28%' }} rotation={-3}>Infinite <br />kindness ❤️</CloudNote>
                <CloudNote color="bg-valentine-mint/20 text-valentine-mint" initialPos={{ x: '78%', y: '32%' }} rotation={-4}>The perfect <br />puzzle piece 🧩</CloudNote>
                <CloudNote color="bg-valentine-gold/20 text-valentine-gold" initialPos={{ x: '60%', y: '25%' }} rotation={5}>Every second <br />is adventure 🏔️</CloudNote>
                <CloudNote color="bg-valentine-pink/20 text-valentine-pink" initialPos={{ x: '45%', y: '32%' }} rotation={8}>Soulmate <br />vibes 💖</CloudNote>

                <CloudNote color="bg-valentine-pink/10 text-valentine-pink" initialPos={{ x: '15%', y: '72%' }} rotation={-2}>Sleepy head <br />vibes 😴</CloudNote>
                <CloudNote color="bg-valentine-mint/10 text-valentine-mint" initialPos={{ x: '28%', y: '75%' }} rotation={1}>Home is where <br />you are 🏠</CloudNote>
                <CloudNote color="bg-valentine-gold/10 text-valentine-gold" initialPos={{ x: '52%', y: '78%' }} rotation={-3}>Warm souls <br />& noodles 🍜</CloudNote>
                <CloudNote color="bg-valentine-pink/10 text-valentine-pink" initialPos={{ x: '72%', y: '72%' }} rotation={2}>Love you <br />to the stars 🌌</CloudNote>
                <CloudNote color="bg-valentine-mint/10 text-valentine-mint" initialPos={{ x: '42%', y: '68%' }} rotation={-5}>You make me <br />whole... 💍</CloudNote>

                <CloudNote color="bg-white text-valentine-text" initialPos={{ x: '28%', y: '48%' }} rotation={8} size="small">The way you <br />hold my hand 🤝</CloudNote>
                <CloudNote color="bg-valentine-pink/30 text-valentine-pink" initialPos={{ x: '68%', y: '52%' }} rotation={-12} size="small">Our morning <br />coffee rituals ☕</CloudNote>
                <CloudNote color="bg-valentine-rose/30 text-valentine-rose" initialPos={{ x: '22%', y: '58%' }} rotation={15} size="small">Shared silences <br />are best 🤐</CloudNote>
                <CloudNote color="bg-valentine-gold/30 text-valentine-gold" initialPos={{ x: '52%', y: '48%' }} rotation={-5} size="small">Matching <br />pajamas 👗</CloudNote>

                {/* --- PHOTOS WITH ENCHANTED WASHI TAPE --- */}

                <DraggableElement initialPos={{ x: '55%', y: '18%' }} rotation={8} isPhoto={true}>
                    <div className="w-56 p-4 bg-white shadow-2xl ring-1 ring-black/5">
                        <WashiTape type="gold" rotation={-5} className="-top-4 left-1/2 -translate-x-1/2" />
                        <img src={ALL_IMAGES[3]} alt="Us" className="w-full h-56 object-cover" />
                        <p className="mt-2 font-handwritten text-lg text-center text-gray-400">Pure Oasis.</p>
                    </div>
                </DraggableElement>

                <DraggableElement initialPos={{ x: '52%', y: '42%' }} rotation={2} isPhoto={true} zIndex={5}>
                    <div className="w-[280px] p-4 bg-[#334155] shadow-2xl rounded-sm border-[8px] border-[#1e293b]">
                        <WashiTape type="checkered" rotation={45} className="-top-6 -right-6 !w-20" />
                        <img src={ALL_IMAGES[4]} alt="Landscape" className="w-full h-40 object-cover" />
                        <div className="absolute top-0 right-0 p-2 drop-shadow-md text-white/40"><Camera size={16} /></div>
                    </div>
                </DraggableElement>

                <DraggableElement initialPos={{ x: '20%', y: '35%' }} rotation={-10} isPhoto={true}>
                    <div className="w-40 h-40 relative overflow-hidden shadow-2xl border-6 border-white sticker-glow" style={{ clipPath: 'path("M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z")' }}>
                        <img src={ALL_IMAGES[5]} alt="Heart" className="w-full h-full object-cover scale-150" />
                    </div>
                </DraggableElement>

                <DraggableElement initialPos={{ x: '15%', y: '62%' }} rotation={5} isPhoto={true}>
                    <div className="flex flex-col gap-1.5 p-1.5 bg-white/40 backdrop-blur-md shadow-lg rounded-sm ring-1 ring-white/20">
                        <WashiTape type="pink" rotation={-10} className="-top-3 left-4 !w-16" />
                        <img src={ALL_IMAGES[6]} className="w-20 h-20 object-cover rounded-sm grayscale-[0.2]" />
                        <img src={ALL_IMAGES[7]} className="w-20 h-20 object-cover rounded-sm grayscale-[0.2]" />
                    </div>
                </DraggableElement>

                <DraggableElement initialPos={{ x: '68%', y: '62%' }} rotation={-4} isPhoto={true}>
                    <div className="w-48 p-2 bg-white shadow-2xl border-white border-b-[25px]">
                        <WashiTape type="gold" rotation={160} className="-bottom-1 -left-8 !w-24" />
                        <img src={ALL_IMAGES[8]} alt="Bottom" className="w-full h-48 object-cover" />
                        <p className="mt-2 font-handwritten text-lg text-center text-gray-300 text-xs">Unstoppable.</p>
                    </div>
                </DraggableElement>

                <DraggableElement initialPos={{ x: '35%', y: '38%' }} rotation={15} isPhoto={true}>
                    <div className="w-20 h-20 rounded-full border-4 border-white shadow-xl overflow-hidden ring-4 ring-pink-100">
                        <img src={ALL_IMAGES[9]} className="w-full h-full object-cover" />
                    </div>
                </DraggableElement>

                <DraggableElement initialPos={{ x: '45%', y: '58%' }} rotation={-10} isPhoto={true} zIndex={40}>
                    <div className="w-28 h-28 rounded-full border-5 border-white shadow-2xl overflow-hidden ring-4 ring-white/50 fairy-glow">
                        <img src={ALL_IMAGES[10]} className="w-full h-full object-cover" />
                    </div>
                </DraggableElement>

                <DraggableElement initialPos={{ x: '38%', y: '65%' }} rotation={-2} isPhoto={true}>
                    <div className="flex gap-1 p-1 bg-white shadow-2xl">
                        <WashiTape type="gold" rotation={0} className="-top-3 left-1/2 -translate-x-1/2 !w-20 opacity-30" />
                        {[ALL_IMAGES[11], ALL_IMAGES[12], img1].map((img, i) => (
                            <div key={i} className="w-14 h-14 bg-gray-100"><img src={img} className="w-full h-full object-cover" /></div>
                        ))}
                    </div>
                </DraggableElement>

                {/* --- MAGICAL STICKERS (Tightly Packed & Colorful) --- */}
                <FlowerDoodle className="top-[5%] left-[45%]" rotation={10} />
                <SwirlDoodle className="top-[15%] right-[20%]" rotation={-15} />
                <RainbowDoodle className="bottom-[10%] left-[35%]" />
                <SunDoodle className="top-[25%] left-[8%]" />

                <DraggableElement initialPos={{ x: '50%', y: '15%' }} rotation={20}>
                    <svg viewBox="0 0 100 100" className="w-16 h-16 text-blue-400 fill-current drop-shadow-2xl sticker-glow opacity-80">
                        <path d="M50 50 Q80 10 95 30 T50 50 Q20 10 5 30 T50 50 Z" />
                        <path d="M50 50 L70 95 L50 80 L30 95 Z" />
                    </svg>
                </DraggableElement>

                <DraggableElement initialPos={{ x: '22%', y: '70%' }} rotation={-10}>
                    <svg viewBox="0 0 100 100" className="w-20 h-20 text-valentine-pink fill-current drop-shadow-2xl sticker-glow animate-pulse">
                        <path d="M50 50 Q80 10 95 30 T50 50 Q20 10 5 30 T50 50 Z" />
                        <path d="M50 50 L70 95 L50 80 L30 95 Z" />
                        <circle cx="50" cy="50" r="10" fill="white" opacity="0.4" />
                    </svg>
                </DraggableElement>

                <DraggableElement initialPos={{ x: '72%', y: '55%' }}>
                    <motion.img
                        animate={{ y: [0, -8, 0], scale: [1, 1.05, 1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        src="https://cdn-icons-png.flaticon.com/512/3069/3069172.png"
                        alt="Deer"
                        className="w-24 h-24 object-contain drop-shadow-2xl opacity-90 fairy-glow"
                    />
                </DraggableElement>

                <DraggableElement initialPos={{ x: '18%', y: '45%' }}>
                    <div className="flex flex-col items-center text-valentine-mint sticker-glow scale-[1.0] animate-bounce-slow">
                        <Clover size={30} fill="currentColor" strokeWidth={1} />
                        <span className="font-editorial text-xl tracking-tighter -mt-1">US</span>
                    </div>
                </DraggableElement>

                <DraggableElement initialPos={{ x: '42%', y: '28%' }}>
                    <Sparkles className="text-valentine-gold opacity-40 animate-pulse" size={32} />
                </DraggableElement>

                <DraggableElement initialPos={{ x: '38%', y: '78%' }}>
                    <Heart className="text-valentine-pink opacity-60 animate-bounce-slow" size={40} fill="currentColor" />
                </DraggableElement>

                {/* Decorative Grid Pieces (Moved inward) */}
                <DraggableElement initialPos={{ x: '8%', y: '8%' }} zIndex={5}>
                    <div className="w-28 h-28 bg-valentine-gold/10 flex flex-wrap shadow-inner rounded-sm rotate-6" style={{ backgroundImage: 'radial-gradient(var(--color-valentine-gold) 2px, transparent 0)', backgroundSize: '16px 16px' }} />
                </DraggableElement>

                <DraggableElement initialPos={{ x: '78%', y: '18%' }} zIndex={5}>
                    <div className="w-28 h-28 bg-valentine-pink/10 flex flex-wrap shadow-inner rounded-sm -rotate-12" style={{ backgroundImage: 'radial-gradient(var(--color-valentine-pink) 2px, transparent 0)', backgroundSize: '16px 16px' }} />
                </DraggableElement>

                <DraggableElement initialPos={{ x: '10%', y: '75%' }} zIndex={5}>
                    <div className="w-24 h-24 bg-valentine-rose/10 flex flex-wrap shadow-inner rounded-sm rotate-45" style={{ backgroundImage: 'radial-gradient(var(--color-valentine-rose) 2px, transparent 0)', backgroundSize: '12px 12px' }} />
                </DraggableElement>

                <DraggableElement initialPos={{ x: '75%', y: '78%' }} zIndex={5}>
                    <div className="w-28 h-28 bg-valentine-mint/10 flex flex-wrap shadow-inner rounded-sm -rotate-6" style={{ backgroundImage: 'radial-gradient(var(--color-valentine-mint) 2px, transparent 0)', backgroundSize: '16px 16px' }} />
                </DraggableElement>

                {/* Additional scattered small doodles */}
                <FlowerDoodle className="top-[60%] left-[80%] scale-75 opacity-60" rotation={45} />
                <SwirlDoodle className="bottom-[25%] left-[15%] scale-75 opacity-60" rotation={90} />
                <SunDoodle className="top-[40%] right-[40%] scale-50 opacity-40" />
            </motion.div>
        </div>
    );
};

export default InteractiveBoard;
