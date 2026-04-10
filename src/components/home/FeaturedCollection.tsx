'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { getFeaturedProducts } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { ANIMATION_VARIANTS } from '@/lib/utils';
import ProductCard from '@/components/product/ProductCard';

export default function FeaturedCollection() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const products = getFeaturedProducts();

    return (
        <section ref={ref} className="py-28 lg:py-40 bg-white">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 lg:mb-20">
                    <motion.div
                        variants={ANIMATION_VARIANTS.container}
                        initial="hidden"
                        animate={isInView ? 'visible' : 'hidden'}
                        className="space-y-4"
                    >
                        <motion.div variants={ANIMATION_VARIANTS.fadeUp} className="flex items-center gap-3">
                            <div className="w-12 h-px bg-luxury-gold" />
                            <span className="font-sans text-[10px] tracking-[0.5em] uppercase text-luxury-gold font-medium">
                                Curated Selection
                            </span>
                        </motion.div>
                        <motion.h2
                            variants={ANIMATION_VARIANTS.fadeUp}
                            className="font-serif text-display-md lg:text-display-lg text-luxury-dark leading-tight"
                        >
                            Featured
                            <br />
                            <span style={{ WebkitTextStroke: '1.5px #0f1419', color: 'transparent' }}>
                                Collection
                            </span>
                        </motion.h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        <Link
                            href="/shop"
                            className="group flex items-center gap-3 font-sans text-[11px] tracking-[0.3em] uppercase text-luxury-dark hover:text-luxury-gold transition-colors"
                        >
                            View All Watches
                            <span className="w-8 h-px bg-luxury-dark group-hover:bg-luxury-gold group-hover:w-12 transition-all duration-300" />
                        </Link>
                    </motion.div>
                </div>

                {/* Products grid */}
                <motion.div
                    variants={ANIMATION_VARIANTS.container}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
                >
                    {products.map((product, idx) => (
                        <motion.div key={product.id} variants={ANIMATION_VARIANTS.fadeUp}>
                            <ProductCard product={product} index={idx} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
