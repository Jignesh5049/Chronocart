'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';

export default function HeroSection() {
    const heroProduct = products[0];

    return (
        <section className="relative min-h-[92vh] flex items-center bg-luxury-cream border-b border-luxury-beige">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 w-full pt-28 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-6 space-y-8"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-px bg-luxury-gold-dark" />
                            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold-dark font-medium">
                                Haute Horlogerie · Genève
                            </span>
                        </div>

                        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-luxury-navy leading-[1.04] tracking-tight font-light">
                            Timeless
                            <br />
                            <span className="italic">Elegance</span>
                        </h1>

                        <p className="font-sans text-base lg:text-lg text-luxury-taupe leading-relaxed max-w-lg">
                            Small-batch Swiss watches assembled by hand in Geneva. Every reference pairs an in-house calibre with enduring, restrained proportion.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <Link
                                href="/shop"
                                className="inline-flex items-center justify-center px-8 py-4 bg-luxury-navy text-luxury-cream font-sans text-xs tracking-[0.22em] uppercase rounded-full hover:bg-luxury-charcoal transition-colors font-medium"
                            >
                                Explore Collection
                            </Link>
                            <Link
                                href="/shop?category=limited"
                                className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-luxury-navy font-sans text-xs tracking-[0.22em] uppercase rounded-full hover:bg-luxury-navy/5 transition-colors border border-luxury-navy/30 hover:border-luxury-navy"
                            >
                                Limited Editions
                            </Link>
                        </div>

                        <div className="grid grid-cols-3 gap-6 pt-8 border-t border-luxury-beige max-w-md">
                            {[
                                { value: String(products.length), label: 'References' },
                                { value: '500+', label: 'Collectors' },
                                { value: '4.9', label: 'Avg. Rating' },
                            ].map(({ value, label }) => (
                                <div key={label}>
                                    <p className="font-serif text-3xl text-luxury-navy">{value}</p>
                                    <p className="font-sans text-[10px] text-luxury-taupe tracking-[0.2em] uppercase mt-1">
                                        {label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-6"
                    >
                        <Link
                            href={`/product/${heroProduct.id}`}
                            className="group block relative aspect-[4/5] max-w-[520px] lg:ml-auto rounded-2xl overflow-hidden border border-luxury-beige shadow-luxury-lg bg-luxury-navy"
                        >
                            <Image
                                src={heroProduct.images[0]}
                                alt={heroProduct.name}
                                fill
                                priority
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                sizes="(max-width: 1024px) 100vw, 520px"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy/75 via-luxury-navy/10 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4">
                                <div>
                                    <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gold mb-1.5">
                                        Signature Piece
                                    </p>
                                    <p className="font-serif text-2xl lg:text-3xl text-luxury-cream">
                                        {heroProduct.name}
                                    </p>
                                    <p className="font-sans text-xs text-luxury-cream/75 mt-1">
                                        {heroProduct.specifications.caseMaterial} · {heroProduct.specifications.caseSize}
                                    </p>
                                </div>
                                <p className="font-sans text-sm text-luxury-cream shrink-0">
                                    {formatPrice(heroProduct.price)}
                                </p>
                            </div>
                        </Link>
                    </motion.div>
                </div>
            </div>

            <a
                href="#featured"
                aria-label="Scroll to featured collection"
                className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 text-luxury-taupe hover:text-luxury-navy transition-colors"
            >
                <ChevronDown size={20} />
            </a>
        </section>
    );
}
