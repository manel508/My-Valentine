import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, CheckCircle } from 'lucide-react';

const coupons = [
    { id: 1, title: "Breakfast in Bed", icon: "🍳", desc: "Redeemable anytime you're feeling extra sleepy.", color: "bg-valentine-pink" },
    { id: 2, title: "Movie Night Choice", icon: "🎬", desc: "You get to pick the movie. No complaints from me!", color: "bg-valentine-gold" },
    { id: 3, title: "Massage Session", icon: "💆‍♂️", desc: "A 30-minute full body massage, world-class quality.", color: "bg-valentine-purple" },
    { id: 4, title: "Get Out of Chores", icon: "🗑️", desc: "One free pass to skip any household chore.", color: "bg-valentine-mint" },
];

const CouponBook = () => {
    const [claimed, setClaimed] = useState([]);

    const toggleClaim = (id) => {
        if (claimed.includes(id)) {
            setClaimed(claimed.filter(item => item !== id));
        } else {
            setClaimed([...claimed, id]);
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-6xl md:text-8xl text-center mb-16 text-valentine-text transform -rotate-1">
                GIFT COUPONS
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {coupons.map((coupon, index) => (
                    <motion.div
                        key={coupon.id}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.02, rotate: (index % 2 === 0 ? -1 : 1) }}
                        className={`scrapbook-paper scrapbook-rough-edge p-8 transition-all cursor-pointer relative overflow-hidden ${claimed.includes(coupon.id) ? 'opacity-90 grayscale-[0.5]' : ''
                            }`}
                        onClick={() => toggleClaim(coupon.id)}
                    >
                        {/* Perforation Line Effect */}
                        <div className="absolute right-12 top-0 bottom-0 border-r-2 border-dashed border-gray-200" />

                        <div className="flex flex-col h-full pr-16">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-5xl filter drop-shadow-sm">{coupon.icon}</span>
                                <div className={`px-4 py-1 rounded-full ${coupon.color} text-white font-editorial tracking-widest text-sm`}>
                                    VAL-[#00{coupon.id}]
                                </div>
                            </div>

                            <h3 className="text-3xl font-editorial mb-3 text-valentine-text">{coupon.title}</h3>
                            <p className="font-handwritten text-xl text-valentine-text/70 leading-tight">{coupon.desc}</p>

                            <div className="mt-8 flex items-center gap-2">
                                {claimed.includes(coupon.id) ? (
                                    <div className="flex items-center gap-2 text-valentine-mint">
                                        <CheckCircle size={20} />
                                        <span className="font-editorial text-lg">REDEEMED</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 text-valentine-pink">
                                        <Ticket size={20} />
                                        <span className="font-editorial text-lg">READY TO USE</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Tape decoration */}
                        <div className="scrapbook-tape -top-2 -left-8 -rotate-45 scale-75 opacity-50" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default CouponBook;
