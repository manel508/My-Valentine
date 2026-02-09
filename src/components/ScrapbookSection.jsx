import React from 'react';

const ScrapbookSection = ({ children, color = 'bg-valentine-cream', id, className = "" }) => {
    return (
        <section
            id={id}
            className={`relative min-h-screen py-24 px-6 overflow-hidden ${color} ${className}`}
        >
            {/* Global Grain Overlay within section */}
            <div className="grain-overlay" />

            <div className="relative z-10 w-full max-w-7xl mx-auto">
                {children}
            </div>

            {/* Paper Texture Base */}
            <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-multiply"
                style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/handmade-paper.png")' }} />
        </section>
    );
};

export default ScrapbookSection;
