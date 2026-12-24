'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { calculateDiscount, formatPrice } from '@/lib/utils';
import ProductGallery from '@/components/product/ProductGallery';
import ProductReviews from '@/components/product/ProductReviews';
import ProductCard from '@/components/product/ProductCard';
import Watch3DViewer from '@/components/product/Watch3DViewer';
import type { Product } from '@/types';
import { Heart, ShoppingBag, Star, Shield, RefreshCw, Truck, Award, Check } from 'lucide-react';

const TABS = ['Overview', 'Specifications', 'Reviews'] as const;
type Tab = (typeof TABS)[number];

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
            {[1, 2, 3, 4, 5].map((i) => (
                <Star
                    key={i}
                    size={14}
                    className={i <= Math.round(rating) ? 'fill-luxury-gold text-luxury-gold' : 'fill-luxury-beige text-luxury-beige'}
                />
            ))}
        </div>
    );
}

export default function ProductDetailClient({
    product,
    relatedProducts,
}: {
    product: Product;
    relatedProducts: Product[];
}) {
    const [activeTab, setActiveTab] = useState<Tab>('Overview');
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);
    const [view3D, setView3D] = useState(false);
    const mounted = useHasMounted();

    const addItem = useCartStore((s) => s.addItem);
    const { toggleItem, isWishlisted } = useWishlistStore();
    const wishlisted = mounted && isWishlisted(product.id);

    const handleAddToCart = () => {
        addItem(product, qty);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const discount = product.originalPrice
        ? calculateDiscount(product.originalPrice, product.price)
        : 0;
    const stockCount = product.stockCount ?? 0;

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 pt-28 pb-6">
                <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-sans text-luxury-taupe">
                    <Link href="/" className="hover:text-luxury-gold-dark transition-colors">
                        Home
                    </Link>
                    <span>/</span>
                    <Link href="/shop" className="hover:text-luxury-gold-dark transition-colors">
                        Shop
                    </Link>
                    <span>/</span>
                    <span className="text-luxury-navy">{product.name}</span>
                </nav>
            </div>

            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 pb-20 grid lg:grid-cols-2 gap-12 lg:gap-16">
                <div>
                    <div className="flex gap-2.5 mb-4">
                        <button
                            type="button"
                            onClick={() => setView3D(false)}
                            className={`px-4 py-1.5 rounded-full text-[11px] font-sans tracking-[0.18em] uppercase border transition-colors ${
                                !view3D
                                    ? 'bg-luxury-navy text-luxury-cream border-luxury-navy'
                                    : 'border-luxury-beige text-luxury-taupe hover:border-luxury-navy'
                            }`}
                        >
                            Gallery
                        </button>
                        <button
                            type="button"
                            onClick={() => setView3D(true)}
                            className={`px-4 py-1.5 rounded-full text-[11px] font-sans tracking-[0.18em] uppercase border transition-colors ${
                                view3D
                                    ? 'bg-luxury-navy text-luxury-cream border-luxury-navy'
                                    : 'border-luxury-beige text-luxury-taupe hover:border-luxury-navy'
                            }`}
                        >
                            360° View
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        {view3D ? (
                            <motion.div
                                key="3d"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Watch3DViewer />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="gallery"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <ProductGallery images={product.images} productName={product.name} />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                        {[
                            { icon: Shield, label: 'Lifetime Warranty' },
                            { icon: Truck, label: 'Complimentary Shipping' },
                            { icon: RefreshCw, label: '30-Day Returns' },
                            { icon: Award, label: 'Certificate of Authenticity' },
                        ].map(({ icon: Icon, label }) => (
                            <div
                                key={label}
                                className="flex items-center gap-2.5 p-3 rounded-xl bg-luxury-cream border border-luxury-beige"
                            >
                                <Icon size={15} className="text-luxury-gold-dark flex-shrink-0" />
                                <span className="text-xs font-sans text-luxury-navy/80">{label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col">
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-luxury-gold-dark border border-luxury-gold/60 px-3 py-1 rounded-full font-medium">
                            {product.collection}
                        </span>
                        {product.isNew && (
                            <span className="text-[10px] font-sans tracking-[0.2em] uppercase bg-luxury-cream border border-luxury-beige text-luxury-navy px-3 py-1 rounded-full">
                                New
                            </span>
                        )}
                        {product.isLimited && (
                            <span className="text-[10px] font-sans tracking-[0.2em] uppercase bg-luxury-navy text-luxury-gold px-3 py-1 rounded-full">
                                Limited
                            </span>
                        )}
                        {product.isBestseller && (
                            <span className="text-[10px] font-sans tracking-[0.2em] uppercase bg-luxury-gold/20 text-luxury-navy px-3 py-1 rounded-full">
                                Bestseller
                            </span>
                        )}
                    </div>

                    <h1 className="font-serif text-4xl xl:text-5xl font-light text-luxury-navy leading-tight mb-2">
                        {product.name}
                    </h1>
                    <p className="text-sm font-sans text-luxury-taupe mb-4 italic">{product.tagline}</p>

                    <div className="flex items-center gap-3 mb-6">
                        <StarRating rating={product.rating} />
                        <span className="text-sm font-sans text-luxury-taupe">
                            {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                        </span>
                    </div>

                    <div className="flex items-baseline gap-3 mb-6">
                        <span className="font-serif text-3xl font-medium text-luxury-navy">
                            {formatPrice(product.price)}
                        </span>
                        {product.originalPrice && (
                            <>
                                <span className="font-sans text-base text-luxury-taupe line-through">
                                    {formatPrice(product.originalPrice)}
                                </span>
                                <span className="text-xs font-sans bg-luxury-cream border border-luxury-beige text-luxury-gold-dark px-2.5 py-0.5 rounded-full font-medium">
                                    -{discount}%
                                </span>
                            </>
                        )}
                    </div>

                    <p className="font-sans text-luxury-navy/80 leading-relaxed mb-7">{product.description}</p>

                    <div className="mb-8 space-y-2">
                        {product.features.slice(0, 4).map((f) => (
                            <div key={f} className="flex items-center gap-2.5">
                                <Check size={14} className="text-luxury-gold-dark flex-shrink-0" />
                                <span className="text-sm font-sans text-luxury-navy/80">{f}</span>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center gap-4 mb-6">
                        <span className="text-xs font-sans text-luxury-taupe uppercase tracking-[0.2em]">Qty</span>
                        <div className="flex items-center border border-luxury-beige rounded-full overflow-hidden">
                            <button
                                type="button"
                                onClick={() => setQty((q) => Math.max(1, q - 1))}
                                aria-label="Decrease quantity"
                                className="w-10 h-10 flex items-center justify-center text-luxury-navy hover:bg-luxury-cream transition-colors"
                            >
                                −
                            </button>
                            <span className="w-10 text-center font-sans text-sm text-luxury-navy">{qty}</span>
                            <button
                                type="button"
                                onClick={() => setQty((q) => q + 1)}
                                aria-label="Increase quantity"
                                className="w-10 h-10 flex items-center justify-center text-luxury-navy hover:bg-luxury-cream transition-colors"
                            >
                                +
                            </button>
                        </div>
                        {stockCount > 0 && stockCount <= 5 && (
                            <span className="text-xs font-sans text-luxury-gold-dark font-medium">
                                Only {stockCount} remaining
                            </span>
                        )}
                    </div>

                    <div className="flex gap-3 mb-8">
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            className={`flex-1 flex items-center justify-center gap-2.5 py-4 rounded-full font-sans text-xs tracking-[0.22em] uppercase transition-colors ${
                                added
                                    ? 'bg-luxury-gold text-luxury-navy'
                                    : 'bg-luxury-navy text-luxury-cream hover:bg-luxury-charcoal'
                            }`}
                        >
                            <ShoppingBag size={16} />
                            {added ? 'Added to Cart' : 'Add to Cart'}
                        </button>

                        <button
                            type="button"
                            onClick={() => toggleItem(product.id)}
                            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                            className={`w-14 h-14 rounded-full flex items-center justify-center border transition-colors ${
                                wishlisted
                                    ? 'border-luxury-gold-dark bg-luxury-cream text-luxury-gold-dark'
                                    : 'border-luxury-beige text-luxury-taupe hover:border-luxury-navy hover:text-luxury-navy'
                            }`}
                        >
                            <Heart size={18} className={wishlisted ? 'fill-luxury-gold-dark' : ''} />
                        </button>
                    </div>

                    <div className="border-t border-luxury-beige pt-6 grid grid-cols-2 gap-4">
                        {[
                            ['Movement', product.specifications.movement],
                            ['Case', product.specifications.caseMaterial],
                            ['Size', product.specifications.caseSize],
                            ['Crystal', product.specifications.crystal],
                        ].map(([label, val]) => (
                            <div key={label}>
                                <p className="text-[10px] font-sans text-luxury-taupe uppercase tracking-[0.2em] mb-1">
                                    {label}
                                </p>
                                <p className="text-sm font-sans text-luxury-navy">{val}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 pb-24">
                <div className="flex gap-0 border-b border-luxury-beige mb-10 overflow-x-auto">
                    {TABS.map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setActiveTab(tab)}
                            className={`relative px-7 py-4 font-sans text-xs tracking-[0.2em] uppercase transition-colors whitespace-nowrap ${
                                activeTab === tab ? 'text-luxury-navy font-medium' : 'text-luxury-taupe hover:text-luxury-navy'
                            }`}
                        >
                            {tab}
                            {activeTab === tab && (
                                <motion.div
                                    layoutId="tab-underline"
                                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold-dark"
                                />
                            )}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'Overview' && (
                        <motion.div
                            key="overview"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="grid md:grid-cols-2 gap-12"
                        >
                            <div>
                                <h2 className="font-serif text-3xl text-luxury-navy mb-4">The Timepiece</h2>
                                <div className="font-sans text-luxury-navy/80 leading-relaxed space-y-4 text-sm">
                                    {product.longDescription
                                        .split('\n')
                                        .filter(Boolean)
                                        .map((paragraph, i) => (
                                            <p key={i}>{paragraph}</p>
                                        ))}
                                </div>
                            </div>
                            <div className="space-y-3">
                                {product.features.map((f) => (
                                    <div
                                        key={f}
                                        className="flex items-start gap-3 p-4 rounded-xl bg-luxury-cream border border-luxury-beige"
                                    >
                                        <div className="w-6 h-6 rounded-full bg-white border border-luxury-beige flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check size={12} className="text-luxury-gold-dark" />
                                        </div>
                                        <p className="text-sm font-sans text-luxury-navy">{f}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'Specifications' && (
                        <motion.div
                            key="specs"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="grid md:grid-cols-2 gap-4"
                        >
                            {[
                                ['Movement', product.specifications.movement],
                                ['Calibre', product.specifications.caliber],
                                ['Case Material', product.specifications.caseMaterial],
                                ['Case Size', product.specifications.caseSize],
                                ['Thickness', product.specifications.caseThickness],
                                ['Water Resistance', product.specifications.waterResistance],
                                ['Crystal', product.specifications.crystal],
                                ['Bracelet / Strap', product.specifications.bracelet],
                                ['Power Reserve', product.specifications.powerReserve],
                                ['Frequency', product.specifications.frequency],
                                ['Jewels', product.specifications.jewels],
                            ].map(([label, val]) => (
                                <div key={label} className="flex gap-4 p-4 bg-luxury-cream rounded-xl border border-luxury-beige">
                                    <span className="text-[11px] font-sans uppercase tracking-[0.15em] text-luxury-taupe w-32 flex-shrink-0 pt-0.5">
                                        {label}
                                    </span>
                                    <span className="text-sm font-sans text-luxury-navy">{val}</span>
                                </div>
                            ))}
                            <div className="flex gap-4 p-4 bg-luxury-cream rounded-xl border border-luxury-beige md:col-span-2">
                                <span className="text-[11px] font-sans uppercase tracking-[0.15em] text-luxury-taupe w-32 flex-shrink-0 pt-0.5">
                                    Functions
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {product.specifications.functions.map((fn) => (
                                        <span
                                            key={fn}
                                            className="text-xs font-sans bg-white border border-luxury-beige text-luxury-navy px-3 py-1 rounded-full"
                                        >
                                            {fn}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'Reviews' && (
                        <motion.div
                            key="reviews"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                        >
                            <ProductReviews
                                reviews={product.reviews}
                                rating={product.rating}
                                reviewCount={product.reviewCount}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {relatedProducts.length > 0 && (
                <section className="bg-luxury-cream border-t border-luxury-beige py-20">
                    <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                        <h2 className="font-serif text-4xl font-light text-luxury-navy text-center mb-12">
                            You May Also Like
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((p) => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
