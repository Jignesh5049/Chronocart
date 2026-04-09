'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
    const [visible, setVisible] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => setVisible(false), 500);
                    return 100;
                }
                return prev + Math.random() * 18 + 4;
            });
        }, 120);
        return () => clearInterval(timer);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-luxury-dark"
                >
                    {/* Background pattern */}
                    <div
                        className="absolute inset-0 opacity-[0.04]"
                        style={{
                            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,183,197,0.8) 1px, transparent 0)`,
                            backgroundSize: '40px 40px',
                        }}
                    />

                    {/* Rotating ring */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
                        className="absolute w-80 h-80 rounded-full border border-luxury-pink/10"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
                        className="absolute w-64 h-64 rounded-full border border-luxury-pink/20"
                        style={{
                            borderTopColor: '#ffb7c5',
                            borderRightColor: 'transparent',
                            borderBottomColor: 'transparent',
                            borderLeftColor: 'transparent',
                        }}
                    />

                    {/* Watch icon */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="relative mb-10"
                    >
                        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                            <circle cx="32" cy="32" r="28" stroke="#ffb7c5" strokeWidth="1.5" />
                            <circle cx="32" cy="32" r="20" stroke="#ffb7c5" strokeWidth="1" opacity="0.5" />
                            {/* Hour hand */}
                            <line x1="32" y1="32" x2="32" y2="18" stroke="#ffb7c5" strokeWidth="2" strokeLinecap="round" />
                            {/* Minute hand */}
                            <line x1="32" y1="32" x2="44" y2="32" stroke="#ffb7c5" strokeWidth="1.5" strokeLinecap="round" />
                            <circle cx="32" cy="32" r="2" fill="#ffb7c5" />
                        </svg>
                    </motion.div>

                    {/* Brand name */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="text-center mb-2"
                    >
                        <h1 className="font-serif text-4xl text-white tracking-[0.35em] uppercase">
                            ChronoCart
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="font-sans text-[10px] text-luxury-pink/60 tracking-[0.4em] uppercase mb-16"
                    >
                        Haute Horlogerie · Genève
                    </motion.p>

                    {/* Progress bar */}
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="w-48 h-px bg-white/10 relative overflow-hidden rounded-full"
                    >
                        <motion.div
                            className="absolute top-0 left-0 h-full bg-luxury-pink rounded-full"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                            transition={{ duration: 0.1 }}
                        />
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.4 }}
                        transition={{ delay: 0.7 }}
                        className="font-sans text-[10px] text-white/40 tracking-[0.3em] uppercase mt-4"
                    >
                        {Math.min(Math.round(progress), 100)}%
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
