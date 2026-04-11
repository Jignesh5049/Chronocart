'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import ProductGallery from '@/components/product/ProductGallery';
import ProductReviews from '@/components/product/ProductReviews';
import ProductCard from '@/components/product/ProductCard';
import type { Product } from '@/types';
import { Heart, ShoppingBag, ChevronDown, Star, Shield, RefreshCw, Truck, Award, Check } from 'lucide-react';

const Watch3DViewer = dynamic(() => import('@/components/product/Watch3DViewer'), { ssr: false });

const TABS = ['Overview', 'Specifications', 'Reviews'] as const;
type Tab = (typeof TABS)[number];

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
                <Star
                    key={i}
                    size={14}
                    className={i <= Math.round(rating) ? 'fill-luxury-gold text-luxury-gold' : 'fill-gray-200 text-gray-200'}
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

    const { addItem, openCart } = useCartStore();
    const { toggleItem, isWishlisted } = useWishlistStore();
    const wishlisted = isWishlisted(product.id);

    const handleAddToCart = () => {
        for (let i = 0; i < qty; i++) addItem(product);
        setAdded(true);
        openCart();
        setTimeout(() => setAdded(false), 2500);
    };

    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;
    const stockCount = product.stockCount ?? 0;

    return (
        <div className="min-h-screen bg-white">
            {/* Breadcrumb */}
            <div className="max-w-7xl mx-auto px-6 pt-28 pb-4">
                <nav className="flex items-center gap-2 text-sm font-dm-sans text-gray-400">
                    <Link href="/" className="hover:text-luxury-gold transition-colors">Home</Link>
                    <span>/</span>
                    <Link href="/shop" className="hover:text-luxury-gold transition-colors">Shop</Link>
                    <span>/</span>
                    <span className="text-luxury-dark">{product.name}</span>
                </nav>
            </div>

            {/* Main grid */}
            <div className="max-w-7xl mx-auto px-6 pb-20 grid lg:grid-cols-2 gap-16">
                {/* Left — gallery / 3D toggle */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="flex gap-3 mb-4">
                        <button
                            onClick={() => setView3D(false)}
                            className={`px-4 py-1.5 rounded-full text-xs font-dm-sans tracking-widest uppercase border transition-all ${!view3D
                                ? 'bg-luxury-dark text-white border-luxury-dark'
                                : 'border-gray-200 text-gray-500 hover:border-gray-400'
                                }`}
                        >
                            Gallery
                        </button>
                        <button
                            onClick={() => setView3D(true)}
                            className={`px-4 py-1.5 rounded-full text-xs font-dm-sans tracking-widest uppercase border transition-all ${view3D
                                ? 'bg-luxury-dark text-white border-luxury-dark'
                                : 'border-gray-200 text-gray-500 hover:border-gray-400'
                                }`}
                        >
                            360° View
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        {view3D ? (
                            <motion.div
                                key="3d"
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.4 }}
                                className="rounded-3xl overflow-hidden bg-gradient-to-br from-white to-luxury-rose/30 h-[540px]"
                            >
                                <Watch3DViewer />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="gallery"
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.4 }}
                            >
                                <ProductGallery images={product.images} productName={product.name} />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Trust badges */}
                    <div className="mt-8 grid grid-cols-2 gap-3">
                        {[
                            { icon: Shield, label: 'Lifetime Warranty' },
                            { icon: Truck, label: 'Free Express Shipping' },
                            { icon: RefreshCw, label: '30-Day Returns' },
                            { icon: Award, label: 'Certificate of Authenticity' },
                        ].map(({ icon: Icon, label }) => (
                            <div key={label} className="flex items-center gap-2.5 p-3 rounded-xl bg-luxury-rose/20 border border-luxury-rose/30">
                                <Icon size={15} className="text-luxury-gold flex-shrink-0" />
                                <span className="text-xs font-dm-sans text-luxury-dark/70">{label}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Right — product info */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="flex flex-col"
                >
                    {/* Badges */}
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-xs font-dm-sans tracking-widest uppercase text-luxury-gold border border-luxury-gold/40 px-3 py-1 rounded-full">
                            {product.collection}
                        </span>
                        {product.isNew && (
                            <span className="text-xs font-dm-sans tracking-widest uppercase bg-luxury-mint text-luxury-dark px-3 py-1 rounded-full">
                                New
                            </span>
                        )}
                        {product.isLimited && (
                            <span className="text-xs font-dm-sans tracking-widest uppercase bg-luxury-pink text-luxury-dark px-3 py-1 rounded-full">
                                Limited
                            </span>
                        )}
                        {product.isBestseller && (
                            <span className="text-xs font-dm-sans tracking-widest uppercase bg-luxury-dark text-white px-3 py-1 rounded-full">
                                Bestseller
                            </span>
                        )}
                    </div>

                    <h1 className="font-cormorant text-4xl xl:text-5xl font-light text-luxury-dark leading-tight mb-2">
                        {product.name}
                    </h1>
                    <p className="text-sm font-dm-sans text-gray-500 mb-4 italic">{product.tagline}</p>

                    {/* Rating */}
                    <div className="flex items-center gap-3 mb-6">
                        <StarRating rating={product.rating} />
                        <span className="text-sm font-dm-sans text-gray-500">
                            {product.rating} ({product.reviewCount} reviews)
                        </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-4 mb-6">
                        <span className="font-cormorant text-3xl font-semibold text-luxury-dark">
                            ${product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                            <>
                                <span className="font-dm-sans text-lg text-gray-400 line-through">
                                    ${product.originalPrice.toLocaleString()}
                                </span>
                                <span className="text-sm font-dm-sans bg-luxury-pink/60 text-luxury-dark px-2.5 py-0.5 rounded-full">
                                    -{discount}%
                                </span>
                            </>
                        )}
                    </div>

                    <p className="font-dm-sans text-gray-600 leading-relaxed mb-8">{product.description}</p>

                    {/* Key features */}
                    <div className="mb-8 grid grid-cols-1 gap-2">
                        {product.features.slice(0, 4).map((f) => (
                            <div key={f} className="flex items-center gap-2">
                                <Check size={14} className="text-luxury-gold flex-shrink-0" />
                                <span className="text-sm font-dm-sans text-gray-600">{f}</span>
                            </div>
                        ))}
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center gap-4 mb-6">
                        <span className="text-sm font-dm-sans text-gray-500 uppercase tracking-wider">Qty</span>
                        <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                            <button
                                onClick={() => setQty((q) => Math.max(1, q - 1))}
                                className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 text-lg"
                            >
                                −
                            </button>
                            <span className="w-10 text-center font-dm-sans text-luxury-dark">{qty}</span>
                            <button
                                onClick={() => setQty((q) => q + 1)}
                                className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 text-lg"
                            >
                                +
                            </button>
                        </div>
                        {stockCount > 0 && stockCount <= 5 && (
                            <span className="text-xs font-dm-sans text-red-500">Only {stockCount} left</span>
                        )}
                    </div>

                    {/* CTA buttons */}
                    <div className="flex gap-3 mb-8">
                        <motion.button
                            onClick={handleAddToCart}
                            whileTap={{ scale: 0.97 }}
                            className={`flex-1 flex items-center justify-center gap-2.5 py-4 rounded-full font-dm-sans text-sm tracking-widest uppercase transition-all ${added
                                ? 'bg-luxury-mint text-luxury-dark'
                                : 'bg-luxury-dark text-white hover:bg-luxury-charcoal'
                                }`}
                        >
                            <ShoppingBag size={16} />
                            {added ? 'Added to Cart' : 'Add to Cart'}
                        </motion.button>

                        <motion.button
                            onClick={() => toggleItem(product.id)}
                            whileTap={{ scale: 0.9 }}
                            className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all ${wishlisted
                                ? 'border-luxury-pink bg-luxury-pink/10 text-luxury-pink'
                                : 'border-gray-200 text-gray-400 hover:border-luxury-pink hover:text-luxury-pink'
                                }`}
                        >
                            <Heart size={18} className={wishlisted ? 'fill-luxury-pink' : ''} />
                        </motion.button>
                    </div>

                    {/* Quick specs */}
                    <div className="border-t border-gray-100 pt-6 grid grid-cols-2 gap-3">
                        {[
                            ['Movement', product.specifications.movement],
                            ['Case', product.specifications.caseMaterial],
                            ['Size', product.specifications.caseSize],
                            ['Crystal', product.specifications.crystal],
                        ].map(([label, val]) => (
                            <div key={label}>
                                <p className="text-xs font-dm-sans text-gray-400 uppercase tracking-wider mb-0.5">{label}</p>
                                <p className="text-sm font-dm-sans text-luxury-dark">{val}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Tabs section */}
            <div className="max-w-7xl mx-auto px-6 pb-24">
                <div className="flex gap-0 border-b border-gray-200 mb-12">
                    {TABS.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`relative px-8 py-4 font-dm-sans text-sm tracking-wider uppercase transition-colors ${activeTab === tab
                                ? 'text-luxury-dark'
                                : 'text-gray-400 hover:text-gray-600'
                                }`}
                        >
                            {tab}
                            {activeTab === tab && (
                                <motion.div
                                    layoutId="tab-underline"
                                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-dark"
                                />
                            )}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'Overview' && (
                        <motion.div
                            key="overview"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.35 }}
                            className="grid md:grid-cols-2 gap-12"
                        >
                            <div>
                                <h2 className="font-cormorant text-3xl text-luxury-dark mb-4">The Timepiece</h2>
                                <div
                                    className="font-dm-sans text-gray-600 leading-relaxed space-y-4 text-sm"
                                    dangerouslySetInnerHTML={{ __html: product.longDescription.replace(/\n/g, '<br/>') }}
                                />
                            </div>
                            <div className="space-y-4">
                                {product.features.map((f, i) => (
                                    <motion.div
                                        key={f}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.06 }}
                                        className="flex items-start gap-3 p-4 rounded-2xl bg-luxury-rose/10 border border-luxury-rose/20"
                                    >
                                        <div className="w-6 h-6 rounded-full bg-luxury-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check size={12} className="text-luxury-gold" />
                                        </div>
                                        <p className="text-sm font-dm-sans text-luxury-dark">{f}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'Specifications' && (
                        <motion.div
                            key="specs"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.35 }}
                        >
                            <div className="grid md:grid-cols-2 gap-4">
                                {[
                                    ['Movement', product.specifications.movement],
                                    ['Case Material', product.specifications.caseMaterial],
                                    ['Case Size', product.specifications.caseSize],
                                    ['Water Resistance', product.specifications.waterResistance],
                                    ['Crystal', product.specifications.crystal],
                                    ['Bracelet / Strap', product.specifications.bracelet],
                                    ['Power Reserve', product.specifications.powerReserve],
                                ].map(([label, val]) => (
                                    <div key={label} className="flex gap-4 p-4 bg-gray-50 rounded-2xl">
                                        <span className="text-xs font-dm-sans uppercase tracking-wider text-gray-400 w-32 flex-shrink-0 pt-0.5">
                                            {label}
                                        </span>
                                        <span className="text-sm font-dm-sans text-luxury-dark">{val}</span>
                                    </div>
                                ))}
                                <div className="flex gap-4 p-4 bg-gray-50 rounded-2xl md:col-span-2">
                                    <span className="text-xs font-dm-sans uppercase tracking-wider text-gray-400 w-32 flex-shrink-0 pt-0.5">
                                        Functions
                                    </span>
                                    <div className="flex flex-wrap gap-2">
                                        {product.specifications.functions.map((fn) => (
                                            <span key={fn} className="text-xs font-dm-sans bg-luxury-pink/20 text-luxury-dark px-3 py-1 rounded-full">
                                                {fn}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'Reviews' && (
                        <motion.div
                            key="reviews"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.35 }}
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

            {/* Related products */}
            {relatedProducts.length > 0 && (
                <div className="bg-luxury-rose/10 py-20">
                    <div className="max-w-7xl mx-auto px-6">
                        <h2 className="font-cormorant text-4xl text-luxury-dark text-center mb-12">
                            You May Also Like
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((p, i) => (
                                <motion.div
                                    key={p.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                >
                                    <ProductCard product={p} />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
