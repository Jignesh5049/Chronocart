'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import BrandMark from '@/components/ui/BrandMark';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const [imageState, setImageState] = useState<'loading' | 'loaded' | 'error'>('loading');
    const mounted = useHasMounted();
    const addItem = useCartStore((s) => s.addItem);
    const toggleItem = useWishlistStore((s) => s.toggleItem);
    const isWishlisted = useWishlistStore((s) => s.isWishlisted(product.id));
    const wishlisted = mounted && isWishlisted;

    const discount = product.originalPrice
        ? calculateDiscount(product.originalPrice, product.price)
        : null;

    return (
        <article className="group relative flex flex-col h-full bg-luxury-cream rounded-xl overflow-hidden border border-luxury-beige/70 shadow-card hover:shadow-card-hover transition-all duration-300">
            <div className="relative aspect-[3/4] overflow-hidden bg-luxury-navy">
                {imageState === 'loading' && (
                    <div className="absolute inset-0 bg-luxury-beige animate-pulse" />
                )}

                <Link href={`/product/${product.id}`} className="block absolute inset-0" aria-label={product.name}>
                    {imageState === 'error' ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#131b24] to-[#080c11] p-6 text-center">
                            <BrandMark handColor="#f7f5f0" className="w-16 h-16 opacity-80 mb-4" />
                            <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-luxury-gold">
                                {product.specifications.caliber}
                            </p>
                            <p className="font-serif text-xl text-luxury-cream mt-1">
                                {product.name}
                            </p>
                        </div>
                    ) : (
                        <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
                                imageState === 'loaded' ? 'opacity-100' : 'opacity-0'
                            }`}
                            onLoad={() => setImageState('loaded')}
                            onError={() => setImageState('error')}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>

                {product.badge && (
                    <span
                        className={`absolute top-4 left-4 z-10 pointer-events-none font-sans text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full font-medium backdrop-blur-sm ${
                            product.isLimited
                                ? 'bg-luxury-navy/90 text-luxury-gold border border-luxury-gold/30'
                                : 'bg-luxury-cream/95 text-luxury-navy border border-luxury-beige'
                        }`}
                    >
                        {product.badge}
                    </span>
                )}

                <button
                    type="button"
                    onClick={() => toggleItem(product.id)}
                    className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-luxury-cream/95 backdrop-blur-sm flex items-center justify-center shadow-sm border border-luxury-beige hover:border-luxury-gold-dark transition-colors"
                    aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                >
                    <Heart
                        size={14}
                        className={wishlisted ? 'fill-luxury-gold-dark text-luxury-gold-dark' : 'text-luxury-navy/70'}
                    />
                </button>

                <div className="absolute inset-x-4 bottom-4 z-10 md:opacity-0 md:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-300">
                    <button
                        type="button"
                        onClick={() => addItem(product)}
                        className="w-full flex items-center justify-center gap-2 bg-luxury-navy text-luxury-cream font-sans text-[10px] tracking-[0.2em] uppercase py-3 rounded-lg border border-luxury-gold/30 hover:bg-luxury-gold hover:text-luxury-navy transition-colors shadow-sm"
                    >
                        <ShoppingBag size={14} />
                        Add to Cart
                    </button>
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                    <p className="font-sans text-[9px] tracking-[0.25em] uppercase text-luxury-gold-dark font-medium mb-1">
                        {product.collection}
                    </p>
                    <h3 className="font-serif text-lg text-luxury-navy leading-snug">
                        <Link href={`/product/${product.id}`} className="hover:text-luxury-gold-dark transition-colors">
                            {product.name}
                        </Link>
                    </h3>
                </div>

                <div className="space-y-2">
                    <div className="flex items-center gap-2.5 pt-2.5 border-t border-luxury-beige">
                        <span className="font-sans text-sm font-medium text-luxury-navy">
                            {formatPrice(product.price)}
                        </span>
                        {product.originalPrice && (
                            <>
                                <span className="font-sans text-xs text-luxury-taupe line-through">
                                    {formatPrice(product.originalPrice)}
                                </span>
                                {discount && (
                                    <span className="font-sans text-[11px] text-luxury-gold-dark font-medium">
                                        -{discount}%
                                    </span>
                                )}
                            </>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex gap-0.5" aria-label={`Rated ${product.rating} out of 5`}>
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                    key={i}
                                    size={12}
                                    className={
                                        i < Math.floor(product.rating)
                                            ? 'fill-luxury-gold text-luxury-gold'
                                            : 'text-luxury-beige'
                                    }
                                />
                            ))}
                        </div>
                        <span className="font-sans text-xs text-luxury-taupe">
                            ({product.reviewCount})
                        </span>
                    </div>
                </div>
            </div>
        </article>
    );
}
