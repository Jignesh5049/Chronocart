'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';

export default function ScrollShowcase() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

    const scroll = (direction: 'left' | 'right') => {
        scrollContainerRef.current?.scrollBy({
            left: direction === 'right' ? 360 : -360,
            behavior: 'smooth',
        });
    };

    return (
        <section className="py-24 lg:py-32 bg-luxury-navy overflow-hidden">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 mb-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-px bg-luxury-gold" />
                            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold">
                                The Full Collection
                            </span>
                        </div>
                        <h2 className="font-serif text-display-md lg:text-display-lg text-luxury-cream font-light leading-tight">
                            Every <span className="italic">Reference</span>
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => scroll('left')}
                            aria-label="Scroll collection left"
                            className="w-11 h-11 rounded-full border border-luxury-cream/20 flex items-center justify-center text-luxury-cream/70 hover:text-luxury-gold hover:border-luxury-gold transition-colors"
                        >
                            <ArrowRight size={17} className="rotate-180" />
                        </button>
                        <button
                            type="button"
                            onClick={() => scroll('right')}
                            aria-label="Scroll collection right"
                            className="w-11 h-11 rounded-full border border-luxury-cream/20 flex items-center justify-center text-luxury-cream/70 hover:text-luxury-gold hover:border-luxury-gold transition-colors"
                        >
                            <ArrowRight size={17} />
                        </button>
                        <Link
                            href="/shop"
                            className="ml-3 font-sans text-[11px] tracking-[0.25em] uppercase text-luxury-cream/70 hover:text-luxury-gold transition-colors"
                        >
                            Shop All
                        </Link>
                    </div>
                </div>
            </div>

            <div
                ref={scrollContainerRef}
                className="flex gap-6 overflow-x-auto scrollbar-hide px-6 lg:px-12 pb-4 snap-x snap-mandatory"
            >
                {products.map((product) => (
                    <Link
                        key={product.id}
                        href={`/product/${product.id}`}
                        className="group flex-shrink-0 w-72 sm:w-80 snap-start"
                    >
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-luxury-charcoal border border-luxury-slate">
                            {failedImages[product.id] ? (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#16202b] to-[#0a0f14] p-6">
                                    <BrandMark handColor="#f7f5f0" className="w-20 h-20 opacity-75 mb-4" />
                                    <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-luxury-gold/80">
                                        {product.specifications.caliber}
                                    </p>
                                </div>
                            ) : (
                                <Image
                                    src={product.images[0]}
                                    alt={product.name}
                                    fill
                                    onError={() =>
                                        setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                                    }
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="320px"
                                />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy/90 via-luxury-navy/20 to-transparent" />

                            {product.badge && (
                                <span className="absolute top-4 left-4 bg-luxury-navy/85 backdrop-blur-sm border border-luxury-gold/40 text-luxury-gold font-sans text-[9px] tracking-[0.2em] uppercase px-3 py-1 rounded-full">
                                    {product.badge}
                                </span>
                            )}

                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-luxury-gold mb-1">
                                    {product.collection}
                                </p>
                                <h3 className="font-serif text-xl text-luxury-cream mb-2">{product.name}</h3>
                                <div className="flex items-center justify-between">
                                    <p className="font-sans text-sm text-luxury-cream/80">{formatPrice(product.price)}</p>
                                    <span className="w-8 h-8 rounded-full border border-luxury-gold/40 flex items-center justify-center text-luxury-gold group-hover:bg-luxury-gold group-hover:text-luxury-navy transition-colors">
                                        <ArrowRight size={14} />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
