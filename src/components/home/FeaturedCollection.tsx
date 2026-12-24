'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { getFeaturedProducts } from '@/data/products';
import { ANIMATION_VARIANTS } from '@/lib/utils';
import ProductCard from '@/components/product/ProductCard';

export default function FeaturedCollection() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });
    const featured = getFeaturedProducts();

    return (
        <section id="featured" ref={ref} className="py-24 lg:py-32 bg-white">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                    <motion.div
                        variants={ANIMATION_VARIANTS.container}
                        initial="hidden"
                        animate={isInView ? 'visible' : 'hidden'}
                        className="space-y-4"
                    >
                        <motion.div variants={ANIMATION_VARIANTS.fadeUp} className="flex items-center gap-3">
                            <div className="w-10 h-px bg-luxury-gold-dark" />
                            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold-dark font-medium">
                                Curated Selection
                            </span>
                        </motion.div>
                        <motion.h2
                            variants={ANIMATION_VARIANTS.fadeUp}
                            className="font-serif text-display-md lg:text-display-lg text-luxury-navy font-light"
                        >
                            Featured <span className="italic">Collection</span>
                        </motion.h2>
                    </motion.div>

                    <Link
                        href="/shop"
                        className="group inline-flex items-center gap-3 font-sans text-[11px] tracking-[0.25em] uppercase text-luxury-navy hover:text-luxury-gold-dark transition-colors"
                    >
                        View All Watches
                        <span className="w-8 h-px bg-luxury-navy group-hover:bg-luxury-gold-dark group-hover:w-12 transition-all duration-300" />
                    </Link>
                </div>

                <motion.div
                    variants={ANIMATION_VARIANTS.container}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
                >
                    {featured.map((product) => (
                        <motion.div key={product.id} variants={ANIMATION_VARIANTS.fadeUp} className="h-full">
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
