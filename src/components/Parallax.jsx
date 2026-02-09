import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const Parallax = ({ children, depth = 0.2, className = "" }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    // depth > 0: moves slower than scroll (background feeling)
    // depth < 0: moves faster than scroll (foreground feeling)
    const yTransform = useTransform(scrollYProgress, [0, 1], [100 * depth, -100 * depth]);

    // Smooth the parallax effect
    const y = useSpring(yTransform, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div ref={ref} style={{ y }} className={className}>
            {children}
        </motion.div>
    );
};

export default Parallax;
