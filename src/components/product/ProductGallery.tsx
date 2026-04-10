'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ZoomIn, X } from 'lucide-react';

interface ProductGalleryProps {
    images: string[];
    productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [zoomed, setZoomed] = useState(false);

    const prev = () => setActiveIndex((i) => (i - 1 + images.length) % images.length);
    const next = () => setActiveIndex((i) => (i + 1) % images.length);

    return (
        <>
            <div className="space-y-4">
                {/* Main image */}
                <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-luxury-cream to-luxury-rose/20 group cursor-zoom-in">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.02 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-0"
                            onClick={() => setLightboxOpen(true)}
                        >
                            <Image
                                src={images[activeIndex]}
                                alt={`${productName} — view ${activeIndex + 1}`}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                priority={activeIndex === 0}
                            />
                        </motion.div>
                    </AnimatePresence>

                    {/* Zoom hint */}
                    <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-luxury-dark/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm">
                        <ZoomIn size={14} />
                    </div>

                    {/* Navigation arrows */}
                    {images.length > 1 && (
                        <>
                            <button
                                onClick={(e) => { e.stopPropagation(); prev(); }}
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-luxury-dark hover:bg-luxury-pink transition-all duration-300 shadow-sm opacity-0 group-hover:opacity-100"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); next(); }}
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-luxury-dark hover:bg-luxury-pink transition-all duration-300 shadow-sm opacity-0 group-hover:opacity-100"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </>
                    )}

                    {/* Dot indicators */}
                    {images.length > 1 && (
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                            {images.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={(e) => { e.stopPropagation(); setActiveIndex(i); }}
                                    className={`rounded-full transition-all duration-300 ${i === activeIndex
                                            ? 'w-6 h-2 bg-luxury-pink'
                                            : 'w-2 h-2 bg-white/60 hover:bg-luxury-pink/60'
                                        }`}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                    <div className="grid grid-cols-4 gap-3">
                        {images.map((src, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveIndex(i)}
                                className={`relative aspect-square rounded-2xl overflow-hidden transition-all duration-300 ${i === activeIndex
                                        ? 'ring-2 ring-luxury-pink ring-offset-2 opacity-100'
                                        : 'opacity-60 hover:opacity-100 hover:ring-1 hover:ring-luxury-rose'
                                    }`}
                            >
                                <Image
                                    src={src}
                                    alt={`${productName} thumbnail ${i + 1}`}
                                    fill
                                    className="object-cover"
                                    sizes="120px"
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6"
                        onClick={() => setLightboxOpen(false)}
                    >
                        <button
                            onClick={() => setLightboxOpen(false)}
                            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        >
                            <X size={22} />
                        </button>

                        <div className="relative max-w-4xl max-h-[90vh] w-full aspect-square">
                            <Image
                                src={images[activeIndex]}
                                alt={productName}
                                fill
                                className="object-contain"
                                sizes="100vw"
                            />
                        </div>

                        {images.length > 1 && (
                            <>
                                <button
                                    onClick={(e) => { e.stopPropagation(); prev(); }}
                                    className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                                >
                                    <ChevronLeft size={20} />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); next(); }}
                                    className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </>
                        )}

                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                            <p className="font-sans text-xs text-white/50 tracking-widest">
                                {activeIndex + 1} / {images.length}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
