'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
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
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const dialogRef = useRef<HTMLDivElement | null>(null);
    const closeButtonRef = useRef<HTMLButtonElement | null>(null);
    const wasOpenRef = useRef(false);

    const prev = useCallback(
        () => setActiveIndex((i) => (i - 1 + images.length) % images.length),
        [images.length]
    );
    const next = useCallback(
        () => setActiveIndex((i) => (i + 1) % images.length),
        [images.length]
    );

    useEffect(() => {
        if (lightboxOpen) {
            wasOpenRef.current = true;
            const raf = window.requestAnimationFrame(() => {
                closeButtonRef.current?.focus();
            });
            return () => window.cancelAnimationFrame(raf);
        }
        if (wasOpenRef.current) {
            wasOpenRef.current = false;
            triggerRef.current?.focus();
        }
    }, [lightboxOpen]);

    useEffect(() => {
        if (!lightboxOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setLightboxOpen(false);
                return;
            }
            if (e.key === 'ArrowLeft' && images.length > 1) {
                prev();
                return;
            }
            if (e.key === 'ArrowRight' && images.length > 1) {
                next();
                return;
            }
            if (e.key === 'Tab' && dialogRef.current) {
                const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
                    'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
                );
                if (focusables.length === 0) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey) {
                    if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
                        e.preventDefault();
                        last.focus();
                    }
                } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [lightboxOpen, images.length, prev, next]);

    return (
        <>
            <div className="space-y-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-luxury-cream border border-luxury-beige group">
                    <AnimatePresence mode="wait">
                        <motion.button
                            ref={triggerRef}
                            key={activeIndex}
                            type="button"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="absolute inset-0 w-full h-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-luxury-gold-dark"
                            onClick={() => setLightboxOpen(true)}
                            aria-label={`Expand ${productName} image ${activeIndex + 1}`}
                        >
                            <Image
                                src={images[activeIndex]}
                                alt={`${productName} — view ${activeIndex + 1}`}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                priority={activeIndex === 0}
                            />
                        </motion.button>
                    </AnimatePresence>

                    <div className="pointer-events-none absolute top-4 right-4 w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center text-luxury-navy/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm">
                        <ZoomIn size={14} />
                    </div>

                    {images.length > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={prev}
                                aria-label="Previous image"
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-luxury-navy hover:bg-luxury-gold transition-colors shadow-sm opacity-0 group-hover:opacity-100 focus:opacity-100"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                type="button"
                                onClick={next}
                                aria-label="Next image"
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-luxury-navy hover:bg-luxury-gold transition-colors shadow-sm opacity-0 group-hover:opacity-100 focus:opacity-100"
                            >
                                <ChevronRight size={16} />
                            </button>

                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                                {images.map((_, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => setActiveIndex(i)}
                                        aria-label={`View image ${i + 1}`}
                                        className={`rounded-full transition-all duration-300 ${
                                            i === activeIndex
                                                ? 'w-6 h-2 bg-luxury-gold'
                                                : 'w-2 h-2 bg-white/70 hover:bg-luxury-gold/80'
                                        }`}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {images.length > 1 && (
                    <div className="grid grid-cols-4 gap-3">
                        {images.map((src, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => setActiveIndex(i)}
                                aria-label={`Select thumbnail ${i + 1}`}
                                className={`relative aspect-square rounded-xl overflow-hidden transition-all duration-200 ${
                                    i === activeIndex
                                        ? 'ring-2 ring-luxury-gold-dark ring-offset-2 opacity-100'
                                        : 'opacity-65 hover:opacity-100 border border-luxury-beige'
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

            <AnimatePresence>
                {lightboxOpen && (
                    <motion.div
                        ref={dialogRef}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-luxury-navy/95 flex items-center justify-center p-6"
                        onClick={() => setLightboxOpen(false)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${productName} gallery lightbox`}
                    >
                        <button
                            ref={closeButtonRef}
                            type="button"
                            onClick={() => setLightboxOpen(false)}
                            aria-label="Close lightbox"
                            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold transition-colors"
                        >
                            <X size={22} />
                        </button>

                        <div
                            className="relative max-w-4xl max-h-[85vh] w-full aspect-square"
                            onClick={(e) => e.stopPropagation()}
                        >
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
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        prev();
                                    }}
                                    aria-label="Previous image"
                                    className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold transition-colors"
                                >
                                    <ChevronLeft size={20} />
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        next();
                                    }}
                                    aria-label="Next image"
                                    className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold transition-colors"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </>
                        )}

                        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-sans text-xs text-white/60 tracking-widest">
                            {activeIndex + 1} / {images.length}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
