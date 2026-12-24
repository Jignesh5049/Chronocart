'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, RotateCw, ShoppingBag } from 'lucide-react';
import LiveWatchDial, { type ComplicationType, type WatchDialTheme } from '@/components/home/LiveWatchDial';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/types';

const CASE_OPTIONS = [
    { id: 'GD', name: '18k Champagne Gold', delta: 4500, primary: '#c9a55c', light: '#eed69e', dark: '#7a5d22', swatch: '#c9a55c' },
    { id: 'PT', name: 'Brushed Platinum', delta: 6200, primary: '#c8cdd4', light: '#edf0f4', dark: '#6d7580', swatch: '#c8cdd4' },
    { id: 'TI', name: 'Grade 5 Titanium', delta: 0, primary: '#8e969f', light: '#c3c9d0', dark: '#4a5058', swatch: '#8e969f' },
    { id: 'DL', name: 'Obsidian DLC', delta: 1200, primary: '#343b45', light: '#5c6572', dark: '#11151a', swatch: '#222831' },
];

const DIAL_OPTIONS = [
    { id: 'MN', name: 'Midnight Lacquer', bg: '#0e151e', edge: '#070a0f', accent: '#c9a55c', marker: '#f5f1e8', swatch: '#0e151e' },
    { id: 'IV', name: 'Grand Feu Ivory', bg: '#f4efe6', edge: '#ddd4c4', accent: '#8c6d2c', marker: '#0d131a', swatch: '#f4efe6' },
    { id: 'SL', name: 'Sunburst Slate', bg: '#2c3746', edge: '#141a22', accent: '#d8ba76', marker: '#f5f1e8', swatch: '#2c3746' },
    { id: 'RG', name: 'British Racing Green', bg: '#133027', edge: '#081813', accent: '#c9a55c', marker: '#f5f1e8', swatch: '#133027' },
];

const STRAP_OPTIONS = [
    { id: 'ES', name: 'Espresso Alligator', color: '#2b1d17', stitch: '#7e5f30', swatch: '#2b1d17' },
    { id: 'BK', name: 'Black Calfskin', color: '#141416', stitch: '#4a4a50', swatch: '#141416' },
    { id: 'CG', name: 'Cognac Saddle', color: '#6b3a1e', stitch: '#b88246', swatch: '#6b3a1e' },
    { id: 'ST', name: 'Slate Link', color: '#4f5761', stitch: '#7e8690', swatch: '#4f5761' },
];

const COMPLICATIONS: { id: ComplicationType; code: string; name: string; price: number; calibre: string; reserve: string }[] = [
    { id: 'tourbillon', code: 'T', name: 'Flying Tourbillon', price: 24000, calibre: 'CC-T01', reserve: '72h' },
    { id: 'moonphase', code: 'M', name: 'Perpetual Moonphase', price: 16500, calibre: 'CC-M02', reserve: '68h' },
    { id: 'chronograph', code: 'C', name: 'Column-Wheel Chrono', price: 13800, calibre: 'CC-C08', reserve: '60h' },
];

export default function BespokeAtelier() {
    const [caseId, setCaseId] = useState(CASE_OPTIONS[0].id);
    const [dialId, setDialId] = useState(DIAL_OPTIONS[0].id);
    const [strapId, setStrapId] = useState(STRAP_OPTIONS[0].id);
    const [compId, setCompId] = useState<ComplicationType>('tourbillon');
    const [engraving, setEngraving] = useState('A.V. · 2026');
    const [flipped, setFlipped] = useState(false);
    const [added, setAdded] = useState(false);

    const addItem = useCartStore((s) => s.addItem);

    const selectedCase = CASE_OPTIONS.find((c) => c.id === caseId) ?? CASE_OPTIONS[0];
    const selectedDial = DIAL_OPTIONS.find((d) => d.id === dialId) ?? DIAL_OPTIONS[0];
    const selectedStrap = STRAP_OPTIONS.find((s) => s.id === strapId) ?? STRAP_OPTIONS[0];
    const selectedComp = COMPLICATIONS.find((c) => c.id === compId) ?? COMPLICATIONS[0];

    const theme: WatchDialTheme = useMemo(
        () => ({
            casePrimary: selectedCase.primary,
            caseLight: selectedCase.light,
            caseDark: selectedCase.dark,
            dialBg: selectedDial.bg,
            dialEdge: selectedDial.edge,
            dialAccent: selectedDial.accent,
            markerColor: selectedDial.marker,
            strapColor: selectedStrap.color,
            strapStitch: selectedStrap.stitch,
        }),
        [selectedCase, selectedDial, selectedStrap]
    );

    const referenceCode = `CC-${selectedComp.code}-${selectedCase.id}-${selectedDial.id}`;
    const totalPrice = selectedComp.price + selectedCase.delta;
    const cleanEngraving = engraving.trim().toUpperCase() || 'PIECE UNIQUE';

    const handleCommission = () => {
        const engravingKey = encodeURIComponent(cleanEngraving);
        const cartId = `bespoke-${referenceCode.toLowerCase()}-${selectedStrap.id.toLowerCase()}-${engravingKey}`;
        const customWatch: Product = {
            id: cartId,
            name: `Bespoke ${selectedComp.name}`,
            collection: `Atelier · ${referenceCode}`,
            tagline: `${selectedCase.name} · ${selectedDial.name}`,
            price: totalPrice,
            description: `Custom commissioned ${selectedComp.name} in ${selectedCase.name} with ${selectedDial.name} dial and ${selectedStrap.name} strap. Engraved: "${cleanEngraving}".`,
            longDescription: `Built-to-order commission configured inside the ChronoCart Bespoke Atelier.`,
            images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80'],
            category: 'limited',
            features: [selectedCase.name, selectedDial.name, selectedStrap.name, `Engraving: ${cleanEngraving}`],
            specifications: {
                movement: `${selectedComp.calibre} In-house`,
                caseMaterial: selectedCase.name,
                caseSize: '40mm',
                caseThickness: '10.6mm',
                waterResistance: '30m / 3 ATM',
                crystal: 'Anti-reflective sapphire',
                bracelet: selectedStrap.name,
                powerReserve: selectedComp.reserve,
                functions: ['Hours', 'Minutes', 'Seconds', selectedComp.name],
                frequency: '28,800 vph (4 Hz)',
                jewels: '27 jewels',
                caliber: selectedComp.calibre,
            },
            rating: 5,
            reviewCount: 1,
            reviews: [],
            inStock: true,
            stockCount: 1,
            isLimited: true,
            badge: 'Piece Unique',
        };
        addItem(customWatch, 1);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <section
            id="atelier"
            className="py-24 lg:py-32 bg-luxury-cream border-b border-luxury-beige scroll-mt-16"
        >
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-px bg-luxury-gold-dark" />
                            <span className="font-mono text-[10px] tracking-[0.35em] uppercase text-luxury-gold-dark font-medium">
                                Bespoke Atelier
                            </span>
                        </div>
                        <h2 className="font-serif text-display-md lg:text-display-lg text-luxury-navy font-light">
                            Commission Your <span className="italic">Reference</span>
                        </h2>
                    </div>

                    <p className="font-mono text-xs tracking-[0.22em] uppercase text-luxury-taupe">
                        Ref. <span className="text-luxury-navy font-medium">{referenceCode}</span>
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Interactive 3D Flippable Preview */}
                    <div className="lg:col-span-6 flex flex-col items-center">
                        <div className="perspective-1400 w-full max-w-[380px] aspect-[4/5] relative">
                            <motion.div
                                animate={{ rotateY: flipped ? 180 : 0 }}
                                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                                className="relative w-full h-full preserve-3d"
                            >
                                {/* Front face */}
                                <div className="absolute inset-0 backface-hidden flex items-center justify-center rounded-3xl bg-[#0b1016] border border-luxury-navy/10 shadow-luxury-lg p-4">
                                    <LiveWatchDial
                                        theme={theme}
                                        complication={compId}
                                        size={300}
                                        className="w-[260px] sm:w-[290px] h-auto"
                                        label={`${referenceCode} front preview`}
                                    />
                                </div>

                                {/* Engraved caseback */}
                                <div
                                    className="absolute inset-0 backface-hidden flex items-center justify-center rounded-3xl bg-[#0b1016] border border-luxury-navy/10 shadow-luxury-lg p-4"
                                    style={{ transform: 'rotateY(180deg)' }}
                                >
                                    <svg viewBox="0 0 360 360" className="w-[290px] sm:w-[320px] h-auto" role="img" aria-label={`${referenceCode} engraved caseback`}>
                                        <defs>
                                            <linearGradient id="cb-case" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor={selectedCase.light} />
                                                <stop offset="50%" stopColor={selectedCase.primary} />
                                                <stop offset="100%" stopColor={selectedCase.dark} />
                                            </linearGradient>
                                            <path id="engraving-arc-top" d="M 52,180 A 128,128 0 0,1 308,180" />
                                            <path id="engraving-arc-bottom" d="M 308,180 A 128,128 0 0,1 52,180" />
                                        </defs>

                                        <circle cx="180" cy="180" r="158" fill="url(#cb-case)" />
                                        <circle cx="180" cy="180" r="144" fill="#181f27" stroke={selectedCase.dark} strokeWidth="2" />

                                        {/* Curved custom engraving */}
                                        <text
                                            fill={selectedCase.light}
                                            fontSize="12"
                                            letterSpacing="4"
                                            fontFamily="var(--font-dm-sans), system-ui, sans-serif"
                                            fontWeight="500"
                                        >
                                            <textPath href="#engraving-arc-top" startOffset="50%" textAnchor="middle">
                                                {cleanEngraving}
                                            </textPath>
                                        </text>
                                        <text
                                            fill={selectedCase.light}
                                            fontSize="10"
                                            letterSpacing="3.5"
                                            fontFamily="var(--font-dm-sans), system-ui, sans-serif"
                                            opacity="0.7"
                                        >
                                            <textPath href="#engraving-arc-bottom" startOffset="50%" textAnchor="middle">
                                                {`${referenceCode} · PIÈCE UNIQUE`}
                                            </textPath>
                                        </text>

                                        {/* Exhibition sapphire window */}
                                        <circle cx="180" cy="180" r="102" fill="#0d131a" stroke={selectedCase.primary} strokeWidth="2" />
                                        {/* Bridges & jewel pivots */}
                                        <line x1="100" y1="145" x2="260" y2="145" stroke="#535f6d" strokeWidth="10" opacity="0.45" />
                                        <line x1="100" y1="215" x2="260" y2="215" stroke="#535f6d" strokeWidth="10" opacity="0.45" />
                                        <circle cx="140" cy="145" r="5" fill="#9c2238" />
                                        <circle cx="220" cy="145" r="5" fill="#9c2238" />
                                        <circle cx="180" cy="215" r="6" fill="#9c2238" />

                                        {/* Animated engraved gold rotor */}
                                        <g className="origin-[180px_180px] animate-slow-spin">
                                            <path
                                                d="M 180 180 L 272 180 A 92 92 0 0 1 180 272 Z"
                                                fill="url(#cb-case)"
                                                opacity="0.88"
                                            />
                                            <text
                                                x="212"
                                                y="222"
                                                fontSize="7"
                                                letterSpacing="2"
                                                fill="#0d131a"
                                                fontWeight="600"
                                                transform="rotate(45 212 222)"
                                            >
                                                {selectedComp.calibre}
                                            </text>
                                        </g>
                                        <circle cx="180" cy="180" r="12" fill="url(#cb-case)" />
                                        <circle cx="180" cy="180" r="4" fill="#0d131a" />
                                    </svg>
                                </div>
                            </motion.div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setFlipped((f) => !f)}
                            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-luxury-navy/25 text-luxury-navy font-sans text-[11px] tracking-[0.2em] uppercase hover:bg-luxury-navy hover:text-luxury-cream transition-colors"
                        >
                            <RotateCw size={13} />
                            {flipped ? 'View Dial Front' : 'Flip to Engraved Caseback'}
                        </button>
                    </div>

                    {/* Controls */}
                    <div className="lg:col-span-6 space-y-6 bg-white p-7 sm:p-9 rounded-2xl border border-luxury-beige shadow-card">
                        {/* Complication */}
                        <div>
                            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-luxury-taupe mb-2.5">
                                Complication
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                {COMPLICATIONS.map((c) => (
                                    <button
                                        key={c.id}
                                        type="button"
                                        onClick={() => setCompId(c.id)}
                                        className={`px-3.5 py-3 rounded-xl border text-left transition-colors ${
                                            compId === c.id
                                                ? 'border-luxury-navy bg-luxury-navy text-luxury-cream'
                                                : 'border-luxury-beige text-luxury-navy hover:border-luxury-gold-dark'
                                        }`}
                                    >
                                        <span className="block font-sans text-xs font-medium">{c.name}</span>
                                        <span className={`block font-mono text-[10px] mt-0.5 ${compId === c.id ? 'text-luxury-gold' : 'text-luxury-taupe'}`}>
                                            {c.calibre} · {c.reserve}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Case */}
                        <div>
                            <div className="flex justify-between mb-2.5">
                                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-luxury-taupe">Case</span>
                                <span className="font-sans text-xs text-luxury-navy">{selectedCase.name}</span>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {CASE_OPTIONS.map((opt) => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => setCaseId(opt.id)}
                                        aria-label={opt.name}
                                        className={`w-10 h-10 rounded-full border-2 transition-transform ${
                                            caseId === opt.id ? 'border-luxury-navy scale-110 ring-2 ring-luxury-gold/50 ring-offset-2' : 'border-luxury-beige hover:scale-105'
                                        }`}
                                        style={{ backgroundColor: opt.swatch }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Dial */}
                        <div>
                            <div className="flex justify-between mb-2.5">
                                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-luxury-taupe">Dial</span>
                                <span className="font-sans text-xs text-luxury-navy">{selectedDial.name}</span>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {DIAL_OPTIONS.map((opt) => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => setDialId(opt.id)}
                                        aria-label={opt.name}
                                        className={`w-10 h-10 rounded-full border-2 transition-transform ${
                                            dialId === opt.id ? 'border-luxury-navy scale-110 ring-2 ring-luxury-gold/50 ring-offset-2' : 'border-luxury-beige hover:scale-105'
                                        }`}
                                        style={{ backgroundColor: opt.swatch }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Strap */}
                        <div>
                            <div className="flex justify-between mb-2.5">
                                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-luxury-taupe">Strap</span>
                                <span className="font-sans text-xs text-luxury-navy">{selectedStrap.name}</span>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {STRAP_OPTIONS.map((opt) => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => setStrapId(opt.id)}
                                        aria-label={opt.name}
                                        className={`w-10 h-10 rounded-full border-2 transition-transform ${
                                            strapId === opt.id ? 'border-luxury-navy scale-110 ring-2 ring-luxury-gold/50 ring-offset-2' : 'border-luxury-beige hover:scale-105'
                                        }`}
                                        style={{ backgroundColor: opt.swatch }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Custom Caseback Engraving */}
                        <div>
                            <label htmlFor="engraving-input" className="block font-mono text-[10px] tracking-[0.25em] uppercase text-luxury-taupe mb-2">
                                Caseback Engraving (auto-flips when focused)
                            </label>
                            <input
                                id="engraving-input"
                                type="text"
                                maxLength={20}
                                value={engraving}
                                onFocus={() => setFlipped(true)}
                                onChange={(e) => setEngraving(e.target.value)}
                                placeholder="e.g. A.V. · 2026"
                                className="w-full px-4 py-3 rounded-xl border border-luxury-beige font-mono text-sm tracking-[0.15em] uppercase text-luxury-navy focus:outline-none focus:border-luxury-gold-dark transition-colors"
                            />
                        </div>

                        {/* Summary & CTA */}
                        <div className="pt-5 border-t border-luxury-beige flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-luxury-taupe">
                                    Estimated Commission
                                </p>
                                <p className="font-serif text-3xl text-luxury-navy">{formatPrice(totalPrice)}</p>
                            </div>
                            <button
                                type="button"
                                onClick={handleCommission}
                                className={`inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full font-sans text-xs tracking-[0.2em] uppercase transition-colors ${
                                    added
                                        ? 'bg-luxury-gold text-luxury-navy font-medium'
                                        : 'bg-luxury-navy text-luxury-cream hover:bg-luxury-charcoal'
                                }`}
                            >
                                {added ? <Check size={15} /> : <ShoppingBag size={15} />}
                                {added ? 'Added to Cart' : 'Commission Piece'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
