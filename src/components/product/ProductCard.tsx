'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';

interface ProductCardProps {
    product: Product;
    index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [hovering, setHovering] = useState(false);
    const addItem = useCartStore((s) => s.addItem);
    const toggleItem = useWishlistStore((s) => s.toggleItem);
    const isWishlisted = useWishlistStore((s) => s.isWishlisted(product.id));

    const discount = product.originalPrice
        ? calculateDiscount(product.originalPrice, product.price)
        : null;

    return (
        <Link href={`/product/${product.id}`}>
            <div
                className="group relative flex flex-col bg-luxury-cream rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500"
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
            >
                {/* Image container - Hero focus */}
                <div className="relative aspect-[3/4] overflow-hidden bg-luxury-beige">
                    {/* Skeleton loader */}
                    {!imageLoaded && (
                        <div className="absolute inset-0 bg-gradient-to-br from-luxury-beige to-luxury-taupe/20 animate-pulse" />
                    )}

                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className={`object-cover transition-transform duration-700 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                            }`}
                        onLoad={() => setImageLoaded(true)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />

                    {/* Subtle overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Minimal badge */}
                    {product.badge && (
                        <div className="absolute top-4 left-4 z-10">
                            <span
                                className={`font-sans text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full font-medium backdrop-blur-md ${product.isLimited
                                        ? 'bg-luxury-navy/80 text-luxury-gold'
                                        : product.isBestseller
                                            ? 'bg-luxury-gold/80 text-luxury-navy'
                                            : 'bg-luxury-gold/80 text-luxury-navy'
                                    }`}
                            >
                                {product.badge}
                            </span>
                        </div>
                    )}

                    {/* Wishlist button */}
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            toggleItem(product.id);
                        }}
                        className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-luxury-cream/90 backdrop-blur-sm flex items-center justify-center shadow-sm border border-luxury-beige hover:bg-luxury-gold hover:border-luxury-gold hover:text-luxury-navy transition-all duration-300"
                        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                        <Heart
                            size={14}
                            className={isWishlisted ? 'fill-current text-luxury-gold' : 'text-luxury-dark/60'}
                        />
                    </button>

                    {/* Add to cart button - appears on hover */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: hovering ? 1 : 0, y: hovering ? 0 : 10 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-x-4 bottom-4 z-10"
                    >
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                addItem(product);
                            }}
                            className="w-full flex items-center justify-center gap-2 bg-luxury-navy text-luxury-gold font-sans text-[10px] tracking-[0.2em] uppercase py-3 rounded-lg border border-luxury-navy hover:bg-luxury-gold hover:text-luxury-navy transition-all duration-300 shadow-sm"
                        >
                            <ShoppingBag size={14} />
                            Add to Cart
                        </button>
                    </motion.div>
                </div>

                {/* Product info - minimal and clean */}
                <div className="p-5 space-y-3">
                    {/* Brand + Name */}
                    <div>
                        <p className="font-sans text-[9px] tracking-[0.25em] uppercase text-luxury-gold mb-1.5">
                            {product.collection}
                        </p>
                        <h3 className="font-serif text-sm text-luxury-dark leading-snug">
                            {product.name}
                        </h3>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-3 pt-2 border-t border-luxury-beige/40">
                        <span className="font-sans text-sm font-medium text-luxury-dark">
                            {formatPrice(product.price)}
                        </span>
                        {product.originalPrice && (
                            <>
                                <span className="font-sans text-xs text-luxury-dark/50 line-through">
                                    {formatPrice(product.originalPrice)}
                                </span>
                                {discount && (
                                    <span className="font-sans text-xs text-luxury-gold font-medium">
                                        -{discount}%
                                    </span>
                                )}
                            </>
                        )}
                    </div>

                    {/* Rating */}
                    {product.rating && (
                        <div className="flex items-center gap-2 pt-1">
                            <div className="flex gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={12}
                                        className={
                                            i < Math.floor(product.rating!)
                                                ? 'fill-luxury-gold text-luxury-gold'
                                                : 'text-luxury-beige'
                                        }
                                    />
                                ))}
                            </div>
                            <span className="font-sans text-xs text-luxury-dark/50">
                                ({product.reviewCount})
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
}
