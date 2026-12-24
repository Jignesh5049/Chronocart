'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, Eye, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import LiveWatchDial from '@/components/home/LiveWatchDial';
import { useEscapementAudio } from '@/hooks/useEscapementAudio';

const LOUPE_SIZE = 160;
const LOUPE_SCALE = 1.9;

function formatLiveClock(date: Date) {
    return date.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
    });
}

export default function HeroSection() {
    const [lumeMode, setLumeMode] = useState(false);
    const [loupeActive, setLoupeActive] = useState(false);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [loupePos, setLoupePos] = useState({
        px: 0,
        py: 0,
        w: 340,
        h: 459,
        visible: false,
    });
    const [liveClock, setLiveClock] = useState('--:--:--');
    const stageRef = useRef<HTMLDivElement>(null);
    const audio = useEscapementAudio();

    useEffect(() => {
        const update = () => setLiveClock(formatLiveClock(new Date()));
        update();
        const id = window.setInterval(update, 1000);
        return () => window.clearInterval(id);
    }, []);

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const nx = px / rect.width;
        const ny = py / rect.height;
        setTilt({ x: (0.5 - ny) * 14, y: (nx - 0.5) * 14 });
        setLoupePos({ px, py, w: rect.width, h: rect.height, visible: true });
    };

    const handlePointerLeave = () => {
        setTilt({ x: 0, y: 0 });
        setLoupePos((prev) => ({ ...prev, visible: false }));
    };

    return (
        <section
            className="relative min-h-screen flex items-center overflow-hidden transition-colors duration-700"
            style={{
                background: lumeMode
                    ? 'radial-gradient(circle at 68% 48%, #0a1f1c 0%, #05080b 48%, #020304 100%)'
                    : 'radial-gradient(circle at 68% 48%, #151e28 0%, #0b1016 52%, #06090d 100%)',
            }}
        >
            {/* Fine radial tick backdrop behind the dial */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[8%] top-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full border border-luxury-gold/10 hidden lg:block"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[12%] top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full border border-dashed border-luxury-gold/10 hidden lg:block"
            />

            <div className="relative max-w-screen-xl mx-auto px-6 lg:px-12 w-full pt-24 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
                    {/* Left editorial column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-6 space-y-7 z-10"
                    >
                        <div className="flex items-center gap-3.5">
                            <span
                                className={`w-2 h-2 rounded-full ${
                                    lumeMode ? 'bg-[#64f2d6] shadow-[0_0_10px_#64f2d6]' : 'bg-luxury-gold'
                                }`}
                            />
                            <span className="font-mono text-[11px] tracking-[0.28em] uppercase text-luxury-cream/70">
                                {liveClock} · 28,800 vph
                            </span>
                        </div>

                        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-luxury-cream leading-[1.03] tracking-tight font-light">
                            Mechanical
                            <br />
                            <span className={lumeMode ? 'italic text-[#64f2d6]' : 'italic text-luxury-gold'}>
                                Mastery
                            </span>
                        </h1>

                        <p className="font-sans text-base lg:text-lg text-luxury-cream/65 leading-relaxed max-w-lg">
                            An interactive horology study. Inspect a live-ticking flying tourbillon with synthesized escapement audio, pull apart all six movement layers, or engrave your own bespoke reference.
                        </p>

                        {/* Interactive instrument controls */}
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            <button
                                type="button"
                                onClick={() => setLumeMode((v) => !v)}
                                aria-pressed={lumeMode}
                                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-sans text-[11px] tracking-[0.18em] uppercase border transition-all ${
                                    lumeMode
                                        ? 'border-[#64f2d6] bg-[#64f2d6]/15 text-[#64f2d6]'
                                        : 'border-luxury-cream/20 text-luxury-cream/80 hover:border-luxury-gold hover:text-luxury-gold'
                                }`}
                            >
                                {lumeMode ? <Sun size={14} /> : <Moon size={14} />}
                                {lumeMode ? 'Daylight' : 'Night Lume'}
                            </button>

                            <button
                                type="button"
                                onClick={audio.toggle}
                                aria-pressed={audio.enabled}
                                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-sans text-[11px] tracking-[0.18em] uppercase border transition-all ${
                                    audio.enabled
                                        ? 'border-luxury-gold bg-luxury-gold/15 text-luxury-gold'
                                        : 'border-luxury-cream/20 text-luxury-cream/80 hover:border-luxury-gold hover:text-luxury-gold'
                                }`}
                            >
                                {audio.enabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                                {audio.enabled ? 'Calibre On' : 'Hear Calibre'}
                            </button>

                            <button
                                type="button"
                                onClick={() => setLoupeActive((v) => !v)}
                                aria-pressed={loupeActive}
                                className={`hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-sans text-[11px] tracking-[0.18em] uppercase border transition-all ${
                                    loupeActive
                                        ? 'border-luxury-gold bg-luxury-gold/15 text-luxury-gold'
                                        : 'border-luxury-cream/20 text-luxury-cream/80 hover:border-luxury-gold hover:text-luxury-gold'
                                }`}
                            >
                                <Eye size={14} />
                                {loupeActive ? 'Loupe On' : 'Loupe'}
                            </button>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3.5 pt-3">
                            <a
                                href="#calibre"
                                className="inline-flex items-center justify-center px-8 py-4 bg-luxury-gold text-luxury-navy font-sans text-xs tracking-[0.22em] uppercase rounded-full hover:bg-luxury-cream transition-colors font-medium"
                            >
                                Deconstruct Calibre
                            </a>
                            <Link
                                href="/shop"
                                className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-luxury-cream font-sans text-xs tracking-[0.22em] uppercase rounded-full hover:bg-white/10 transition-colors border border-luxury-cream/25 hover:border-luxury-gold"
                            >
                                Explore Collection
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right live interactive mechanical watch */}
                    <div className="lg:col-span-6 flex flex-col items-center justify-center">
                        <div
                            ref={stageRef}
                            onPointerMove={handlePointerMove}
                            onPointerLeave={handlePointerLeave}
                            className={`relative perspective-1400 select-none ${
                                loupeActive ? 'sm:cursor-none' : 'cursor-grab'
                            }`}
                        >
                            <div
                                className="transition-transform duration-200 ease-out"
                                style={{
                                    transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                                }}
                            >
                                <LiveWatchDial
                                    lumeMode={lumeMode}
                                    complication="tourbillon"
                                    size={340}
                                    className="w-[290px] sm:w-[340px] lg:w-[380px] h-auto"
                                />
                            </div>

                            {/* Optical Watchmaker's Loupe overlay */}
                            {loupeActive && loupePos.visible && (
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none hidden sm:block absolute w-40 h-40 rounded-full overflow-hidden border-2 border-luxury-gold shadow-[0_12px_40px_rgba(0,0,0,0.75)] -translate-x-1/2 -translate-y-1/2 bg-[#070a0f]"
                                    style={{ left: `${loupePos.px}px`, top: `${loupePos.py}px` }}
                                >
                                    <div
                                        className="absolute top-0 left-0"
                                        style={{
                                            width: `${loupePos.w}px`,
                                            height: `${loupePos.h}px`,
                                            transformOrigin: '0 0',
                                            transform: `translate(${LOUPE_SIZE / 2 - loupePos.px * LOUPE_SCALE}px, ${LOUPE_SIZE / 2 - loupePos.py * LOUPE_SCALE}px) scale(${LOUPE_SCALE})`,
                                        }}
                                    >
                                        <LiveWatchDial
                                            lumeMode={lumeMode}
                                            complication="tourbillon"
                                            size={340}
                                            className="w-full h-full"
                                        />
                                    </div>
                                    <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/25" />
                                </div>
                            )}
                        </div>

                        <p className="mt-2 font-mono text-[10px] tracking-[0.26em] uppercase text-luxury-cream/40">
                            {loupeActive && (
                                <span className="hidden sm:inline">Move cursor over dial to magnify</span>
                            )}
                            <span className={loupeActive ? 'sm:hidden' : ''}>
                                Calibre CC-T01 · Live local time
                            </span>
                        </p>
                    </div>
                </div>
            </div>

            <a
                href="#calibre"
                aria-label="Scroll to Calibre Lab"
                className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 text-luxury-cream/40 hover:text-luxury-gold transition-colors"
            >
                <ArrowDown size={20} />
            </a>
        </section>
    );
}
