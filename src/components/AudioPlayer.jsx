import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Volume2, VolumeX, Disc } from 'lucide-react';
import Magnetic from './Magnetic';

const AudioPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [vinylEffect, setVinylEffect] = useState(true);

    // Using a verified Lo-fi study track from Archive.org
    const musicUrl = "https://archive.org/download/lofi-study-112191/lofi-study-112191.mp3";
    const vinylUrl = "https://assets.mixkit.co/active_storage/sfx/2361/2361-preview.mp3"; // Vinyl crackle sample

    const musicRef = useRef(null);
    const vinylRef = useRef(null);

    useEffect(() => {
        if (isPlaying) {
            musicRef.current?.play().catch(() => setIsPlaying(false));
            if (vinylEffect) {
                vinylRef.current?.play().catch(() => setVinylEffect(false));
            }
        } else {
            musicRef.current?.pause();
            vinylRef.current?.pause();
        }
    }, [isPlaying, vinylEffect]);

    useEffect(() => {
        if (musicRef.current) musicRef.current.muted = isMuted;
        if (vinylRef.current) vinylRef.current.muted = isMuted;
    }, [isMuted]);

    return (
        <Magnetic strength={0.2} className="fixed bottom-8 left-8 z-[100]">
            <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                className="flex items-center gap-4 bg-white/80 backdrop-blur-md p-3 rounded-full border border-valentine-rose/30 shadow-lg scrapbook-rough-edge"
            >
                <audio ref={musicRef} src={musicUrl} loop />
                <audio ref={vinylRef} src={vinylUrl} loop volume={0.3} />

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors shadow-sm
                        ${isPlaying ? 'bg-valentine-pink text-white' : 'bg-valentine-rose/20 text-valentine-text'}`}
                >
                    {isPlaying ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>
                            <Disc size={24} />
                        </motion.div>
                    ) : <Music size={24} />}
                </motion.button>

                <AnimatePresence>
                    {isPlaying && (
                        <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            exit={{ opacity: 0, width: 0 }}
                            className="flex items-center gap-4 pr-4 overflow-hidden"
                        >
                            <button
                                onClick={() => setVinylEffect(!vinylEffect)}
                                className={`whitespace-nowrap font-editorial text-sm tracking-widest px-3 py-1 rounded-full border transition-all
                                    ${vinylEffect ? 'bg-valentine-gold text-white border-valentine-gold' : 'text-valentine-text/40 border-dashed'}`}
                            >
                                VINYL: {vinylEffect ? 'ON' : 'OFF'}
                            </button>

                            <button onClick={() => setIsMuted(!isMuted)} className="text-valentine-text/60 hover:text-valentine-pink transition-colors">
                                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </Magnetic>
    );
};

export default AudioPlayer;
