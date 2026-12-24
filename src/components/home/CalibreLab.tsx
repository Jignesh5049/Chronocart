'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

interface CalibreLayer {
    id: string;
    index: string;
    name: string;
    alloy: string;
    tolerance: string;
    finish: string;
    parts: number;
    summary: string;
    offsetMultiplier: number;
}

const LAYERS: CalibreLayer[] = [
    {
        id: 'crystal',
        index: '01',
        name: 'Sapphire Crystal',
        alloy: 'Corundum Al₂O₃',
        tolerance: '±0.02 mm',
        finish: 'Double AR Coating',
        parts: 1,
        summary: 'Box-domed synthetic sapphire rated 9 on the Mohs scale with inner anti-reflective vapour deposition.',
        offsetMultiplier: 2.5,
    },
    {
        id: 'hands',
        index: '02',
        name: 'Dauphine Hands',
        alloy: '18k White Gold',
        tolerance: '±0.005 mm',
        finish: 'Diamond-Cut Facets',
        parts: 4,
        summary: 'Center-balanced faceted hands swept at 8 beats per second by a tensioned cannon pinion.',
        offsetMultiplier: 1.5,
    },
    {
        id: 'dial',
        index: '03',
        name: 'Grand Feu Dial',
        alloy: 'Solid Silver Base',
        tolerance: '±0.03 mm',
        finish: 'Engine-Turned Guilloché',
        parts: 18,
        summary: 'Kiln-fired enamel dial with an open 6 o’clock aperture framing the flying tourbillon.',
        offsetMultiplier: 0.5,
    },
    {
        id: 'geartrain',
        index: '04',
        name: 'Tourbillon & Gear Train',
        alloy: 'Grade 5 Titanium / Brass',
        tolerance: '±0.002 mm',
        finish: 'Circular Graining',
        parts: 142,
        summary: 'Interlocking going train driving a 0.29 g titanium cage that completes one full rotation every 60 seconds.',
        offsetMultiplier: -0.5,
    },
    {
        id: 'mainplate',
        index: '05',
        name: 'Mainplate & Jewels',
        alloy: 'German Silver (Maillechort)',
        tolerance: '±0.003 mm',
        finish: 'Côtes de Genève',
        parts: 96,
        summary: 'Hand-beveled bridges housing 27 synthetic ruby bearings to eliminate friction across the pivot train.',
        offsetMultiplier: -1.5,
    },
    {
        id: 'caseback',
        index: '06',
        name: 'Exhibition Caseback',
        alloy: '18k Champagne Gold',
        tolerance: '±0.01 mm',
        finish: 'Mirror & Satin Polish',
        parts: 12,
        summary: 'Threaded sapphire display back rated to 3 ATM, revealing the engraved oscillating rotor.',
        offsetMultiplier: -2.5,
    },
];

function LayerArt({ id }: { id: string }) {
    switch (id) {
        case 'crystal':
            return (
                <svg viewBox="0 0 240 240" className="w-full h-full">
                    <circle cx="120" cy="120" r="102" fill="rgba(220,238,255,0.12)" stroke="rgba(235,245,255,0.65)" strokeWidth="2.5" />
                    <path d="M58 84 Q120 38 182 84" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="120" cy="120" r="90" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="8 6" />
                </svg>
            );
        case 'hands':
            return (
                <svg viewBox="0 0 240 240" className="w-full h-full">
                    <circle cx="120" cy="120" r="98" fill="none" stroke="rgba(201,165,92,0.35)" strokeWidth="1" />
                    <g transform="rotate(308 120 120)">
                        <polygon points="120,62 126,120 120,134 114,120" fill="#f5f1e8" />
                    </g>
                    <g transform="rotate(52 120 120)">
                        <polygon points="120,38 124,120 120,136 116,120" fill="#e6e1d8" />
                    </g>
                    <g transform="rotate(142 120 120)">
                        <line x1="120" y1="146" x2="120" y2="30" stroke="#c9a55c" strokeWidth="2" />
                    </g>
                    <circle cx="120" cy="120" r="6" fill="#c9a55c" />
                </svg>
            );
        case 'dial':
            return (
                <svg viewBox="0 0 240 240" className="w-full h-full">
                    <circle cx="120" cy="120" r="100" fill="#101823" stroke="#c9a55c" strokeWidth="2" />
                    {[90, 82, 74, 62].map((r) => (
                        <circle key={r} cx="120" cy="120" r={r} fill="none" stroke="#c9a55c" strokeWidth="0.6" opacity="0.28" />
                    ))}
                    {Array.from({ length: 12 }).map((_, i) => (
                        <rect
                            key={i}
                            x="118"
                            y="26"
                            width="4"
                            height={i % 3 === 0 ? 15 : 10}
                            rx="1"
                            fill="#f5f1e8"
                            transform={`rotate(${i * 30} 120 120)`}
                            opacity={i === 6 ? 0 : 0.9}
                        />
                    ))}
                    <circle cx="120" cy="168" r="24" fill="#06090d" stroke="#c9a55c" strokeWidth="1.8" />
                </svg>
            );
        case 'geartrain':
            return (
                <svg viewBox="0 0 240 240" className="w-full h-full">
                    <circle cx="120" cy="120" r="98" fill="rgba(16,22,30,0.45)" stroke="rgba(201,165,92,0.4)" strokeWidth="1.2" />
                    {/* Main barrel gear */}
                    <g transform="translate(86 86)">
                        <g className="animate-slow-spin">
                            <circle r="34" fill="none" stroke="#d4b26a" strokeWidth="4" strokeDasharray="5 4" />
                            <circle r="27" fill="none" stroke="#c9a55c" strokeWidth="2" />
                            <line x1="-27" y1="0" x2="27" y2="0" stroke="#c9a55c" strokeWidth="2.5" />
                            <line x1="0" y1="-27" x2="0" y2="27" stroke="#c9a55c" strokeWidth="2.5" />
                            <circle r="5" fill="#9c2238" />
                        </g>
                    </g>
                    {/* Second wheel */}
                    <g transform="translate(154 96)">
                        <g className="animate-reverse-spin">
                            <circle r="28" fill="none" stroke="#cbd3dc" strokeWidth="3.5" strokeDasharray="4 4" />
                            <circle r="21" fill="none" stroke="#9aa6b4" strokeWidth="1.8" />
                            <line x1="-21" y1="0" x2="21" y2="0" stroke="#cbd3dc" strokeWidth="2" />
                            <line x1="0" y1="-21" x2="0" y2="21" stroke="#cbd3dc" strokeWidth="2" />
                            <circle r="4.5" fill="#9c2238" />
                        </g>
                    </g>
                    {/* Tourbillon cage */}
                    <g transform="translate(120 166)">
                        <g className="animate-slow-spin">
                            <circle r="28" fill="none" stroke="#eed69e" strokeWidth="3" strokeDasharray="3 4" />
                            <circle r="21" fill="none" stroke="#c9a55c" strokeWidth="2" />
                            <line x1="-21" y1="0" x2="21" y2="0" stroke="#eed69e" strokeWidth="1.8" />
                            <line x1="0" y1="-21" x2="0" y2="21" stroke="#eed69e" strokeWidth="1.8" />
                            <circle r="5" fill="#9c2238" stroke="#eed69e" strokeWidth="1" />
                        </g>
                    </g>
                </svg>
            );
        case 'mainplate':
            return (
                <svg viewBox="0 0 240 240" className="w-full h-full">
                    <defs>
                        <pattern id="cotes" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)">
                            <line x1="0" y1="0" x2="0" y2="14" stroke="#8a96a6" strokeWidth="6" opacity="0.22" />
                        </pattern>
                    </defs>
                    <circle cx="120" cy="120" r="100" fill="#2a333f" stroke="#9aa6b4" strokeWidth="2" />
                    <circle cx="120" cy="120" r="95" fill="url(#cotes)" />
                    {[
                        [86, 86],
                        [154, 96],
                        [120, 120],
                        [120, 166],
                        [76, 146],
                        [164, 146],
                    ].map(([cx, cy], i) => (
                        <g key={i}>
                            <circle cx={cx} cy={cy} r="8" fill="#c9a55c" opacity="0.7" />
                            <circle cx={cx} cy={cy} r="4.5" fill="#a51d3a" />
                        </g>
                    ))}
                </svg>
            );
        default:
            return (
                <svg viewBox="0 0 240 240" className="w-full h-full">
                    <circle cx="120" cy="120" r="104" fill="#181f28" stroke="#c9a55c" strokeWidth="8" />
                    <circle cx="120" cy="120" r="88" fill="none" stroke="#c9a55c" strokeWidth="1" strokeDasharray="3 5" opacity="0.65" />
                    <g className="animate-slow-spin" style={{ transformOrigin: '120px 120px' }}>
                        <path d="M120 120 L198 120 A78 78 0 0 1 120 198 Z" fill="rgba(201,165,92,0.55)" stroke="#eed69e" strokeWidth="1.5" />
                    </g>
                    <circle cx="120" cy="120" r="10" fill="#c9a55c" />
                </svg>
            );
    }
}

export default function CalibreLab() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [explosion, setExplosion] = useState(0.72);
    const [selectedId, setSelectedId] = useState<string>('geartrain');
    const [manualOverride, setManualOverride] = useState(false);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    const getExplosionFromScroll = (progress: number) => {
        // Peak separation when the section sits near the center of the viewport
        const curve = Math.max(0, Math.min(1, 1 - Math.abs(progress - 0.5) * 2.4));
        return 0.18 + curve * 0.82;
    };

    useMotionValueEvent(scrollYProgress, 'change', (latest) => {
        if (manualOverride) return;
        setExplosion(getExplosionFromScroll(latest));
    });

    const activeLayer = LAYERS.find((l) => l.id === selectedId) ?? LAYERS[3];
    const spacing = explosion * 46;

    return (
        <section
            id="calibre"
            ref={sectionRef}
            className="relative py-24 lg:py-32 bg-[#070a0e] text-luxury-cream border-t border-luxury-slate/60 overflow-hidden scroll-mt-16"
        >
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-px bg-luxury-gold" />
                            <span className="font-mono text-[10px] tracking-[0.35em] uppercase text-luxury-gold">
                                Interactive Anatomy · 273 Components
                            </span>
                        </div>
                        <h2 className="font-serif text-display-md lg:text-display-lg font-light">
                            Deconstruct <span className="italic text-luxury-gold">Calibre CC-T01</span>
                        </h2>
                    </div>

                    <div className="w-full max-w-xs space-y-2">
                        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase text-luxury-cream/60">
                            <label htmlFor="explosion-slider">Separation</label>
                            <span className="text-luxury-gold">{Math.round(explosion * 100)}%</span>
                        </div>
                        <input
                            id="explosion-slider"
                            type="range"
                            min={0}
                            max={100}
                            value={Math.round(explosion * 100)}
                            onChange={(e) => {
                                setManualOverride(true);
                                setExplosion(parseInt(e.target.value, 10) / 100);
                            }}
                            className="w-full accent-[#c9a55c]"
                        />
                        {manualOverride && (
                            <button
                                type="button"
                                onClick={() => {
                                    setManualOverride(false);
                                    setExplosion(getExplosionFromScroll(scrollYProgress.get()));
                                }}
                                className="font-mono text-[10px] tracking-[0.2em] uppercase text-luxury-cream/45 hover:text-luxury-gold transition-colors"
                            >
                                Re-link to scroll
                            </button>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Isometric exploded-view stack */}
                    <div className="lg:col-span-7 flex items-center justify-center min-h-[460px] sm:min-h-[540px] perspective-1400">
                        <div
                            className="relative w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] preserve-3d"
                            style={{ transform: 'rotateX(54deg) rotateZ(-26deg)' }}
                        >
                            {LAYERS.map((layer) => {
                                const isActive = layer.id === selectedId;
                                const z = layer.offsetMultiplier * spacing;
                                return (
                                    <motion.button
                                        key={layer.id}
                                        type="button"
                                        onClick={() => setSelectedId(layer.id)}
                                        aria-label={`Inspect ${layer.name}`}
                                        animate={{
                                            z,
                                            scale: isActive ? 1.07 : 1,
                                            opacity: isActive ? 1 : 0.62,
                                        }}
                                        transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                                        className={`absolute inset-0 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold focus-visible:ring-offset-4 focus-visible:ring-offset-[#070a0e] ${
                                            isActive ? 'drop-shadow-[0_0_24px_rgba(201,165,92,0.4)]' : ''
                                        }`}
                                        style={{ transform: `translateZ(${z}px)` }}
                                    >
                                        <LayerArt id={layer.id} />
                                    </motion.button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Layer selector & technical specification panel */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                            {LAYERS.map((layer) => {
                                const isActive = layer.id === selectedId;
                                return (
                                    <button
                                        key={layer.id}
                                        type="button"
                                        onClick={() => setSelectedId(layer.id)}
                                        className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors ${
                                            isActive
                                                ? 'border-luxury-gold bg-luxury-gold/15 text-luxury-cream'
                                                : 'border-luxury-slate bg-luxury-charcoal/50 text-luxury-cream/60 hover:border-luxury-gold/50 hover:text-luxury-cream'
                                        }`}
                                    >
                                        <span className="block font-mono text-[10px] text-luxury-gold mb-0.5">
                                            {layer.index}
                                        </span>
                                        <span className="block font-sans text-xs leading-tight">
                                            {layer.name}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <motion.div
                            key={activeLayer.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25 }}
                            className="p-7 rounded-2xl bg-luxury-charcoal border border-luxury-slate space-y-5"
                        >
                            <div>
                                <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-luxury-gold mb-1">
                                    Layer {activeLayer.index} of 06
                                </p>
                                <h3 className="font-serif text-3xl text-luxury-cream font-light">
                                    {activeLayer.name}
                                </h3>
                            </div>

                            <p className="font-sans text-sm text-luxury-cream/70 leading-relaxed">
                                {activeLayer.summary}
                            </p>

                            <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-luxury-slate">
                                {[
                                    ['Material', activeLayer.alloy],
                                    ['Tolerance', activeLayer.tolerance],
                                    ['Finishing', activeLayer.finish],
                                    ['Components', String(activeLayer.parts)],
                                ].map(([label, val]) => (
                                    <div key={label}>
                                        <dt className="font-mono text-[9px] tracking-[0.22em] uppercase text-luxury-cream/45 mb-1">
                                            {label}
                                        </dt>
                                        <dd className="font-sans text-sm text-luxury-cream">{val}</dd>
                                    </div>
                                ))}
                            </dl>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
