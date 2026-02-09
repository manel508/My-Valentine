import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Star, Stars, Sparkles, Camera, ArrowRight, Check } from 'lucide-react';
import ScrapbookSection from './components/ScrapbookSection';
import Polaroid from './components/Polaroid';
import SpeechBubble from './components/SpeechBubble';
import { HeartSticker, StarSticker, SketchArrow, CircleSticker, SparkleSticker, FlowerDoodle, SwirlDoodle, RainbowDoodle, SunDoodle } from './components/Stickers';
import FloatingHearts from './components/FloatingHearts';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import AudioPlayer from './components/AudioPlayer';
import CursorMagic from './components/CursorMagic';
import FairyDust from './components/FairyDust';
import InteractiveBoard from './components/InteractiveBoard';
import Parallax from './components/Parallax';
import TimelineSection from './components/TimelineSection';
import Magnetic from './components/Magnetic';

import img1 from './assets/IMG-20250609-WA0112.jpg';
import img2 from './assets/IMG-20250721-WA0003.jpg';
import img3 from './assets/IMG-20250721-WA0006.jpg';
import img4 from './assets/IMG-20250721-WA0010.jpg';
import img5 from './assets/IMG-20250721-WA0063.jpg';
import img6 from './assets/IMG-20250915-WA0001.jpg';
import img7 from './assets/IMG-20250915-WA0004.jpg';
import img8 from './assets/IMG-20250922-WA0004.jpg';
import img9 from './assets/IMG-20251003-WA0008.jpg';
import img10 from './assets/IMG-20251202-WA0001.jpg';
import img11 from './assets/IMG-20251208-WA0002.jpg';
import img12 from './assets/IMG20240214152038.jpg';
import img13 from './assets/IMG20260109111455.jpg';
import img14 from './assets/IMG_20240312_113903_809.webp';
import img15 from './assets/IMG_20250527_121537_624.webp';
import img16 from './assets/IMG_20250611_120923_899.webp';
import img17 from './assets/IMG_20251104_154515_767.webp';
import img18 from './assets/IMG_20251117_132913_155.webp';

const ALL_IMAGES = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17, img18];

const getRandomImage = (exclude = []) => {
  const filtered = ALL_IMAGES.filter(img => !exclude.includes(img));
  return filtered[Math.floor(Math.random() * filtered.length)];
};

// --- SHARED MAGIC COMPONENTS ---
const MagicStar = ({ initialPos, depth = 0.2 }) => (
  <Parallax depth={depth} className="absolute pointer-events-none z-0" style={{ left: initialPos.x, top: initialPos.y }}>
    <motion.div
      animate={{
        scale: [1, 2, 1],
        opacity: [0.1, 0.4, 0.1],
        rotate: [0, 180, 360]
      }}
      transition={{
        duration: 5 + Math.random() * 5,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="text-valentine-gold"
    >
      <Star size={10 + Math.random() * 15} fill="currentColor" className="sticker-glow" />
    </motion.div>
  </Parallax>
);

function App() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isAccepted, setIsAccepted] = useState(false);

  const hero1 = ALL_IMAGES[0];
  const hero2 = ALL_IMAGES[1];
  const success = ALL_IMAGES[2];

  const handleNoHover = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    setNoButtonPos({ x: randomX, y: randomY });
  };

  const handleYes = () => {
    setIsAccepted(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#E36888', '#F08C21', '#6698CC', '#B4B534', '#F2D88F']
    });
  };

  return (
    <div className="relative selection:bg-valentine-pink selection:text-white cursor-none bg-[#fdfaf3]">
      <CursorMagic />
      <FairyDust />
      <AudioPlayer />
      <ScrollProgress />
      <BackToTop />
      <FloatingHearts />

      {/* Global Texture Overlays */}
      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.04] mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
      <div className="grain-overlay opacity-[0.05]" />

      {/* Hero Section - MAGIC UNIVERSE STYLE */}
      <ScrapbookSection color="bg-valentine-cream/50">
        <div className="relative min-h-[70vh] flex flex-col items-center justify-center overflow-hidden">
          {/* Background Stars */}
          {Array.from({ length: 15 }).map((_, i) => (
            <MagicStar
              key={i}
              initialPos={{ x: `${Math.random() * 100}%`, y: `${Math.random() * 100}%` }}
              depth={0.1 + Math.random() * 0.4}
            />
          ))}

          <HeartSticker className="top-10 left-10 md:left-20" rotation={-15} delay={0.2} parallaxDepth={0.3} />
          <StarSticker className="bottom-20 right-10 md:right-20" rotation={15} delay={0.4} parallaxDepth={-0.2} />
          <SketchArrow className="top-1/4 right-0 hidden md:block opacity-30" rotation={45} delay={0.6} parallaxDepth={0.1} />
          <FlowerDoodle className="top-1/3 left-4 md:left-12" rotation={12} delay={0.8} parallaxDepth={-0.15} />
          <SwirlDoodle className="bottom-1/4 left-10 hidden md:block" rotation={-10} delay={1} parallaxDepth={0.25} />
          <SunDoodle className="top-4 right-1/4 scale-150" rotation={5} delay={1.2} parallaxDepth={-0.3} />
          <RainbowDoodle className="bottom-10 left-1/2 -translate-x-1/2" rotation={0} delay={1.4} parallaxDepth={0.1} />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center z-20 max-w-6xl"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-center gap-4 mb-10"
            >
              <div className="h-px w-16 bg-valentine-pink/20" />
              <h2 className="text-xl md:text-2xl font-editorial text-valentine-pink uppercase tracking-[0.3em]">
                FOREVER BOND
              </h2>
              <div className="h-px w-16 bg-valentine-pink/20" />
            </motion.div>

            <div className="relative inline-block group">
              <div className="absolute -inset-8 bg-valentine-gold/10 blur-3xl rounded-full animate-pulse z-0" />
              <SpeechBubble color="bg-valentine-pink" className="relative mx-auto text-white max-w-sm md:max-w-md z-10 shadow-xl" rotation={-1}>
                <h3 className="text-2xl md:text-3xl mb-2 font-editorial">SO... Habib albi</h3>
                <p className="font-handwritten text-xl md:text-2xl">Will you make me the luckiest <br /> by being my Valentine? 🥺</p>
              </SpeechBubble>
            </div>

            <motion.div
              className="flex justify-center gap-16 mt-20"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
            >
              <Polaroid
                image={hero1}
                caption="Every glance..."
                rotation={-8}
                className="w-40 md:w-56 shadow-xl hover:rotate-0 transition-transform duration-500"
              />
              <Polaroid
                image={hero2}
                caption="Every smile."
                rotation={12}
                className="w-40 md:w-56 hidden md:block shadow-xl hover:rotate-0 transition-transform duration-500"
              />
            </motion.div>
          </motion.div>
        </div>
      </ScrapbookSection>

      {/* Unified Pinboard Masterpiece */}
      <InteractiveBoard />

      {/* Horizontal Timeline Journey */}
      <TimelineSection />

      {/* RSVP Section - LIGHT & PRETTY */}
      <ScrapbookSection color="bg-valentine-cream/10" className="text-valentine-text min-h-[60vh] overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          {Array.from({ length: 20 }).map((_, i) => (
            <MagicStar key={i} initialPos={{ x: `${Math.random() * 100}%`, y: `${Math.random() * 100}%` }} />
          ))}
        </div>

        <div className="text-center space-y-8 relative z-10 py-8 flex flex-col items-center justify-center min-h-[50vh]">
          <AnimatePresence mode="wait">
            {!isAccepted ? (
              <motion.div
                key="ask"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="space-y-16 max-w-5xl"
              >
                <div className="relative">
                  <div className="absolute -top-16 -left-16 w-32 h-32 bg-valentine-pink/20 rounded-full blur-3xl opacity-60 animate-pulse" />
                  <Stars className="absolute -top-12 -left-12 text-valentine-pink animate-bounce-slow" size={48} />
                  <h2 className="text-4xl md:text-[6rem] text-valentine-text leading-none mb-8 scrapbook-marker fairy-glow">
                    SO... YES?
                  </h2>
                  <Stars className="absolute -bottom-12 -right-12 text-valentine-gold animate-bounce-slow delay-150" size={48} />
                </div>

                <div className="flex flex-wrap justify-center gap-10 items-center px-4">
                  <Magnetic strength={0.35}>
                    <motion.button
                      whileHover={{
                        scale: 1.15,
                        rotate: -2,
                        filter: "drop-shadow(0 0 20px rgba(227, 104, 136, 0.4))"
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleYes}
                      className="group relative px-12 md:px-16 py-5 md:py-8 bg-valentine-pink text-white text-3xl md:text-5xl font-editorial border-[6px] border-white shadow-[12px_12px_0px_rgba(227,104,136,0.3)] hover:shadow-none transition-all cursor-pointer scrapbook-rough-edge overflow-hidden"
                    >
                      <motion.span
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="inline-block mr-3"
                      >
                        💖
                      </motion.span>
                      YES!
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
                      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/40" />
                    </motion.button>
                  </Magnetic>

                  <motion.button
                    initial={false}
                    animate={{
                      x: noButtonPos.x,
                      y: noButtonPos.y,
                      rotate: noButtonPos.x / 10
                    }}
                    transition={{ type: "spring", stiffness: 150, damping: 15 }}
                    onMouseEnter={handleNoHover}
                    className="px-10 py-5 bg-transparent text-valentine-pink/30 text-2xl font-handwritten border-2 border-dashed border-valentine-pink/20 rounded-full opacity-60 hover:opacity-100 transition-opacity cursor-pointer flex items-center gap-2"
                  >
                    <span className="text-xl">No...</span>
                    <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity }}>🥺</motion.span>
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-16 text-center max-w-6xl"
              >
                <div className="relative inline-block mb-10">
                  <div className="absolute inset-0 bg-valentine-cream/30 blur-[120px] rounded-full scale-150" />
                  <SparkleSticker className="-top-24 -right-24 scale-[2.5]" />
                  <StarSticker className="-bottom-20 -left-20 scale-[2]" rotation={-15} />
                  <HeartSticker className="top-1/2 -right-40 scale-150 hidden md:block" rotation={10} />
                  <RainbowDoodle className="-top-32 left-1/2 -translate-x-1/2 scale-[2]" delay={0.5} />
                  <FlowerDoodle className="bottom-0 -right-20 scale-[1.5]" rotation={25} delay={0.7} />

                  <h2 className="text-5xl md:text-[7rem] text-valentine-pink scrapbook-marker fairy-glow tracking-tighter drop-shadow-[0_0_30px_rgba(213,61,98,0.3)]">
                    MAGICAL! 🎉
                  </h2>
                </div>

                <div className="relative">
                  <div className="absolute -inset-10 bg-valentine-cream/20 blur-3xl rounded-full opacity-50" />
                  <SpeechBubble color="bg-valentine-pink" className="relative text-white mx-auto max-w-3xl shadow-2xl" rotation={1}>
                    <p className="font-handwritten text-4xl md:text-6xl text-white">
                      I can't wait to spend forever <br /> with my favorite star! ❤️
                    </p>
                  </SpeechBubble>
                </div>

                <div className="flex justify-center mt-20 relative p-10">
                  {/* Decorative Layered Photos for Success state */}
                  <div className="absolute -left-20 top-0 w-48 h-48 rotate-12 opacity-40 blur-[1px] hidden md:block">
                    <StarSticker className="w-full h-full text-valentine-gold" />
                  </div>

                  <Polaroid
                    image={success}
                    caption="Best. Day. Ever."
                    rotation={-5}
                    className="w-80 md:w-96 shadow-2xl z-20 border-[15px] border-white"
                  />

                  <div className="absolute -right-20 bottom-0 w-64 h-64 -rotate-12 opacity-50 hidden md:block">
                    <CircleSticker className="w-full h-full text-pink-200" />
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none overflow-visible">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 0.3, scale: 1 }}
                        transition={{ delay: 0.2 * i }}
                        className="absolute text-valentine-pink"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`
                        }}
                      >
                        <Heart size={40} fill="currentColor" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrapbookSection>

      {/* Footer - ETERNAL STYLE */}
      <footer className="bg-valentine-cream py-6 text-center relative overflow-hidden border-t-8 border-valentine-cream shadow-inner">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

        {/* Footer Magic Stars */}
        {Array.from({ length: 10 }).map((_, i) => (
          <MagicStar key={i} initialPos={{ x: `${Math.random() * 100}%`, y: `${Math.random() * 100}%` }} />
        ))}

        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="mb-10 text-valentine-gold opacity-30"
          >
            <Sparkles size={80} />
          </motion.div>
          <div className="flex items-center gap-4 mt-6">
            <div className="h-px w-8 bg-valentine-pink/20" />
            <p className="font-handwritten text-lg md:text-xl opacity-60 italic">Always & Forever Yours ❤️</p>
            <div className="h-px w-8 bg-valentine-pink/20" />
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
