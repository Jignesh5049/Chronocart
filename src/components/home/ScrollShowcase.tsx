'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

export default function ScrollShowcase() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const amount = 400;
            scrollContainerRef.current.scrollBy({
                left: direction === 'right' ? amount : -amount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section ref={ref} className="py-28 lg:py-40 bg-luxury-dark overflow-hidden">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 mb-14">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        className="space-y-4"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-px bg-luxury-pink" />
                            <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-luxury-pink">
                                The Full Collection
                            </span>
                        </div>
                        <h2 className="font-serif text-display-md lg:text-display-lg text-white leading-tight">
                            Every
                            <br />
                            Masterpiece
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="flex items-center gap-3"
                    >
                        <button
                            onClick={() => scroll('left')}
                            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 hover:bg-white/5 transition-all"
                        >
                            <ArrowRight size={18} className="rotate-180" />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 hover:bg-white/5 transition-all"
                        >
                            <ArrowRight size={18} />
                        </button>
                        <Link
                            href="/shop"
                            className="ml-3 font-sans text-[11px] tracking-[0.3em] uppercase text-white/50 hover:text-luxury-pink transition-colors"
                        >
                            Shop All
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Horizontal scroll */}
            <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
                <div
                    ref={scrollContainerRef}
                    className="flex gap-6 overflow-x-auto scrollbar-hide px-6 lg:px-12 pb-8 snap-x snap-mandatory"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {products.map((product, idx) => (
                        <Link
                            key={product.id}
                            href={`/product/${product.id}`}
                            className="group flex-shrink-0 w-72 sm:w-80 snap-start"
                        >
                            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-luxury-charcoal">
                                <Image
                                    src={product.images[0]}
                                    alt={product.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="320px"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/80 via-luxury-dark/20 to-transparent" />

                                {/* Badge */}
                                {product.badge && (
                                    <div className="absolute top-4 left-4 bg-luxury-pink/90 backdrop-blur-sm text-luxury-dark font-sans text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full">
                                        {product.badge}
                                    </div>
                                )}

                                {/* Info */}
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-pink/70 mb-1">
                                        {product.collection}
                                    </p>
                                    <h3 className="font-serif text-xl text-white mb-2">{product.name}</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="font-sans text-base text-white/70">{formatPrice(product.price)}</p>
                                        <div className="w-8 h-8 rounded-full bg-luxury-pink/20 flex items-center justify-center text-luxury-pink group-hover:bg-luxury-pink group-hover:text-luxury-dark transition-all duration-300">
                                            <ArrowRight size={14} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
