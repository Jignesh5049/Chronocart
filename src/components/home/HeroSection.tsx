'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { products } from '@/data/products';

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 600], [0, -120]);
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);
    const watchY = useTransform(scrollY, [0, 600], [0, -60]);
    const heroProduct = products[0];
    const accentProduct = products[1];

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-luxury-cream via-luxury-cream to-luxury-beige"
        >
            {/* Background elements - minimalist */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Subtle gradient orbs */}
                <div className="absolute top-1/4 -left-48 w-[700px] h-[700px] rounded-full bg-luxury-gold/5 blur-[120px]" />
                <div className="absolute bottom-1/4 -right-48 w-[600px] h-[600px] rounded-full bg-luxury-navy/3 blur-[100px]" />

                {/* Minimal dot grid */}
                <div
                    className="absolute inset-0 opacity-[0.015]"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, #0f1419 1px, transparent 0)',
                        backgroundSize: '48px 48px',
                    }}
                />

                {/* Vertical accent lines */}
                <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-luxury-gold/30 to-transparent" />
                <div className="absolute top-0 right-1/4 w-px h-32 bg-gradient-to-b from-luxury-gold/20 to-transparent" />
            </div>

            <div className="relative max-w-screen-xl mx-auto px-6 lg:px-12 w-full pt-24 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center min-h-[calc(100vh-6rem)]">
                    {/* Left: Text Content */}
                    <motion.div style={{ y, opacity }} className="flex flex-col justify-center space-y-10 z-10">
                        {/* Eyebrow */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.8 }}
                            className="flex items-center gap-4"
                        >
                            <div className="w-12 h-px bg-luxury-gold" />
                            <span className="font-sans text-[10px] tracking-[0.5em] uppercase text-luxury-gold font-medium">
                                Precision & Artistry
                            </span>
                        </motion.div>

                        {/* Main headline - single powerful line */}
                        <div className="space-y-4">
                            <motion.h1
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.25, duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                                className="font-serif text-5xl lg:text-7xl text-luxury-dark leading-tight tracking-tight"
                            >
                                Timeless
                            </motion.h1>
                            <motion.h1
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4, duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                                className="font-serif text-5xl lg:text-7xl leading-tight tracking-tight"
                                style={{ WebkitTextStroke: '2px #0f1419', color: 'transparent' }}
                            >
                                Elegance
                            </motion.h1>
                        </div>

                        {/* Subheading with refined typography */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.55, duration: 0.8 }}
                            className="font-sans text-lg text-luxury-dark/65 leading-relaxed max-w-lg"
                        >
                            Each watch is a masterpiece. Exceptional timepieces crafted by master watchmakers for those who understand that true luxury is found in precision and mechanical poetry.
                        </motion.p>

                        {/* CTAs - refined buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7, duration: 0.8 }}
                            className="flex flex-col sm:flex-row gap-4 pt-4"
                        >
                            <Link
                                href="/shop"
                                className="px-8 py-4 bg-luxury-navy text-luxury-gold font-sans text-sm tracking-[0.25em] uppercase rounded-lg hover:bg-luxury-charcoal transition-all duration-300 font-medium border border-luxury-navy/50"
                            >
                                Explore Collection
                            </Link>
                            <Link
                                href="/shop?category=limited"
                                className="px-8 py-4 bg-transparent text-luxury-dark font-sans text-sm tracking-[0.25em] uppercase rounded-lg hover:bg-luxury-navy/5 transition-all duration-300 border border-luxury-dark/30 hover:border-luxury-dark"
                            >
                                Limited Editions
                            </Link>
                        </motion.div>

                        {/* Stats - clean minimal layout */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.85, duration: 0.8 }}
                            className="grid grid-cols-3 gap-8 pt-10 border-t border-luxury-dark/15"
                        >
                            {[
                                { value: '8', label: 'Exclusive Models' },
                                { value: '500+', label: 'Collectors' },
                                { value: '5★', label: 'Rating' },
                            ].map(({ value, label }) => (
                                <div key={label} className="space-y-2">
                                    <p className="font-serif text-3xl text-luxury-dark">{value}</p>
                                    <p className="font-sans text-[9px] text-luxury-dark/50 tracking-[0.25em] uppercase">{label}</p>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right: Watch Hero Image */}
                    <motion.div
                        style={{ y: watchY }}
                        className="relative h-[520px] lg:h-[620px] flex items-center justify-center"
                    >
                        <div className="absolute inset-0 bg-luxury-gold/10 rounded-full blur-[100px] scale-90" />

                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
                            className="absolute w-[520px] h-[520px] rounded-full border border-dashed border-luxury-gold/20"
                        />
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 25, ease: 'linear', repeat: Infinity }}
                            className="absolute w-[400px] h-[400px] rounded-full border border-luxury-navy/10"
                        />

                        {/* Main cinematic watch panel */}
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-[330px] h-[470px] lg:w-[390px] lg:h-[560px] rounded-[2.2rem] overflow-hidden border border-luxury-gold/20 shadow-[0_40px_80px_rgba(15,20,25,0.24)]"
                        >
                            <Image
                                src={heroProduct.images[0]}
                                alt={heroProduct.name}
                                fill
                                priority
                                className="object-cover"
                                sizes="(max-width: 1024px) 330px, 390px"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy/55 via-luxury-navy/5 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
                                <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-luxury-gold/90 mb-2">
                                    Signature Piece
                                </p>
                                <h3 className="font-serif text-2xl lg:text-3xl text-luxury-cream leading-tight">
                                    {heroProduct.name}
                                </h3>
                            </div>
                        </motion.div>

                        {/* Accent angled card */}
                        <motion.div
                            initial={{ opacity: 0, x: -20, y: 10 }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            transition={{ delay: 0.75, duration: 0.7 }}
                            className="hidden md:block absolute -left-3 bottom-12 w-40 h-52 lg:w-48 lg:h-60 rounded-2xl overflow-hidden border border-luxury-gold/25 shadow-[0_20px_50px_rgba(15,20,25,0.2)] rotate-[-12deg]"
                        >
                            <Image
                                src={accentProduct.images[0]}
                                alt={accentProduct.name}
                                fill
                                className="object-cover"
                                sizes="176px"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy/45 via-transparent to-transparent" />
                        </motion.div>

                        {/* Material info card */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.0, duration: 0.7 }}
                            className="absolute right-0 top-1/4 bg-luxury-cream/95 backdrop-blur-sm rounded-xl p-4 lg:p-5 shadow-luxury border border-luxury-beige/60"
                        >
                            <p className="font-sans text-[8px] text-luxury-dark/40 tracking-[0.3em] uppercase">Material</p>
                            <p className="font-serif text-base lg:text-lg text-luxury-dark mt-1">{heroProduct.specifications.caseMaterial}</p>
                        </motion.div>

                        {/* Movement info card */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.15, duration: 0.7 }}
                            className="absolute left-1 bottom-1/4 bg-luxury-cream/95 backdrop-blur-sm rounded-xl p-4 lg:p-5 shadow-luxury border border-luxury-beige/60 max-w-[220px]"
                        >
                            <p className="font-sans text-[8px] text-luxury-dark/40 tracking-[0.3em] uppercase">Calibre</p>
                            <p className="font-serif text-sm lg:text-base text-luxury-dark mt-1 line-clamp-2">
                                {heroProduct.specifications.movement.split(',')[0]}
                            </p>
                        </motion.div>

                        <div className="absolute -bottom-1 right-8 font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-dark/45">
                            Chronocart Atelier
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-luxury-dark/40">Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <ChevronDown size={18} className="text-luxury-dark/40" />
                </motion.div>
            </motion.div>
        </section>
    );
}
