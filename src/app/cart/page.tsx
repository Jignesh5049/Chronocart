'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { formatPrice, getBespokeConfigSummary, getProductHref } from '@/lib/utils';

export default function CartPage() {
    const mounted = useHasMounted();
    const { items, removeItem, updateQuantity, getTotalItems, getTotalPrice } = useCartStore();
    const [promoCode, setPromoCode] = useState('');
    const [promoApplied, setPromoApplied] = useState(false);
    const [promoError, setPromoError] = useState('');

    const visibleItems = mounted ? items : [];
    const totalCount = mounted ? getTotalItems() : 0;
    const subtotal = mounted ? getTotalPrice() : 0;
    const discount = promoApplied ? subtotal * 0.1 : 0;
    const total = subtotal - discount;

    const handlePromo = () => {
        if (promoCode.trim().toUpperCase() === 'CHRONO10') {
            setPromoApplied(true);
            setPromoError('');
        } else {
            setPromoApplied(false);
            setPromoError('Invalid promo code.');
        }
    };

    return (
        <div className="min-h-screen bg-white">
            <div className="bg-luxury-cream border-b border-luxury-beige pt-32 pb-12 px-6 lg:px-12">
                <div className="max-w-screen-xl mx-auto">
                    <h1 className="font-serif text-5xl text-luxury-navy font-light mb-1">Your Cart</h1>
                    <p className="font-sans text-sm text-luxury-taupe">
                        {totalCount} {totalCount === 1 ? 'item' : 'items'}
                    </p>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-16">
                {visibleItems.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 rounded-full bg-luxury-cream border border-luxury-beige flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag size={30} className="text-luxury-gold-dark" />
                        </div>
                        <h2 className="font-serif text-3xl text-luxury-navy mb-3">Your cart is empty</h2>
                        <p className="font-sans text-luxury-taupe text-sm mb-8">
                            Explore our mechanical timepieces crafted in Geneva.
                        </p>
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-2.5 bg-luxury-navy text-luxury-cream px-10 py-4 rounded-full font-sans text-xs tracking-[0.22em] uppercase hover:bg-luxury-charcoal transition-colors"
                        >
                            Explore Collection
                            <ArrowRight size={15} />
                        </Link>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-4">
                            {visibleItems.map(({ product, quantity }) => {
                                const href = getProductHref(product);
                                const configSummary = getBespokeConfigSummary(product);
                                return (
                                <div
                                    key={product.id}
                                    className="flex gap-5 p-5 bg-white border border-luxury-beige rounded-2xl hover:border-luxury-gold transition-colors"
                                >
                                    <Link
                                        href={href}
                                        className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-luxury-cream"
                                    >
                                        <Image
                                            src={product.images[0]}
                                            alt={product.name}
                                            fill
                                            className="object-cover"
                                            sizes="96px"
                                        />
                                    </Link>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start gap-4">
                                            <div>
                                                <p className="font-sans text-[10px] text-luxury-gold-dark uppercase tracking-[0.2em] mb-0.5">
                                                    {product.collection}
                                                </p>
                                                <Link
                                                    href={href}
                                                    className="font-serif text-xl text-luxury-navy hover:text-luxury-gold-dark transition-colors"
                                                >
                                                    {product.name}
                                                </Link>
                                                {configSummary && (
                                                    <p className="font-sans text-xs text-luxury-taupe mt-1">
                                                        {configSummary}
                                                    </p>
                                                )}
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeItem(product.id)}
                                                aria-label={`Remove ${product.name}`}
                                                className="text-luxury-taupe hover:text-luxury-navy transition-colors p-1"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>

                                        <div className="flex items-center justify-between mt-4">
                                            <div className="flex items-center border border-luxury-beige rounded-full overflow-hidden">
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(product.id, quantity - 1)}
                                                    aria-label={`Decrease quantity of ${product.name}`}
                                                    className="w-8 h-8 flex items-center justify-center text-luxury-navy hover:bg-luxury-cream transition-colors"
                                                >
                                                    <Minus size={12} />
                                                </button>
                                                <span className="w-8 text-center font-sans text-sm text-luxury-navy">
                                                    {quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(product.id, quantity + 1)}
                                                    aria-label={`Increase quantity of ${product.name}`}
                                                    className="w-8 h-8 flex items-center justify-center text-luxury-navy hover:bg-luxury-cream transition-colors"
                                                >
                                                    <Plus size={12} />
                                                </button>
                                            </div>

                                            <div className="text-right">
                                                <p className="font-serif text-xl text-luxury-navy font-medium">
                                                    {formatPrice(product.price * quantity)}
                                                </p>
                                                {quantity > 1 && (
                                                    <p className="font-sans text-xs text-luxury-taupe">
                                                        {formatPrice(product.price)} each
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                );
                            })}

                            <div className="pt-4">
                                <Link
                                    href="/shop"
                                    className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.18em] uppercase text-luxury-taupe hover:text-luxury-navy transition-colors"
                                >
                                    <ArrowRight size={14} className="rotate-180" />
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>

                        <div className="h-fit">
                            <div className="bg-luxury-cream rounded-2xl border border-luxury-beige p-7 sticky top-28">
                                <h2 className="font-serif text-2xl text-luxury-navy mb-6">Order Summary</h2>

                                <div className="space-y-3 mb-6 text-sm font-sans text-luxury-taupe">
                                    <div className="flex justify-between">
                                        <span>Subtotal ({totalCount} items)</span>
                                        <span className="font-medium text-luxury-navy">{formatPrice(subtotal)}</span>
                                    </div>
                                    {promoApplied && (
                                        <div className="flex justify-between text-luxury-gold-dark font-medium">
                                            <span>Promo code (10%)</span>
                                            <span>−{formatPrice(discount)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between">
                                        <span>Insured Shipping</span>
                                        <span className="text-luxury-navy font-medium">Complimentary</span>
                                    </div>
                                </div>

                                {!promoApplied ? (
                                    <div className="mb-6">
                                        <div className="flex gap-2">
                                            <div className="flex-1 relative">
                                                <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-taupe" />
                                                <label htmlFor="promo-code" className="sr-only">
                                                    Promo code
                                                </label>
                                                <input
                                                    id="promo-code"
                                                    type="text"
                                                    placeholder="Promo code"
                                                    value={promoCode}
                                                    onChange={(e) => {
                                                        setPromoCode(e.target.value);
                                                        if (promoError) setPromoError('');
                                                    }}
                                                    onKeyDown={(e) => e.key === 'Enter' && handlePromo()}
                                                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-luxury-beige rounded-xl text-sm font-sans text-luxury-navy focus:outline-none focus:border-luxury-gold-dark transition-colors"
                                                />
                                            </div>
                                            <button
                                                type="button"
                                                onClick={handlePromo}
                                                className="px-4 py-2.5 bg-luxury-navy text-luxury-cream text-xs uppercase tracking-[0.15em] font-sans rounded-xl hover:bg-luxury-charcoal transition-colors"
                                            >
                                                Apply
                                            </button>
                                        </div>
                                        {promoError && (
                                            <p className="mt-2 font-sans text-xs text-red-700">{promoError}</p>
                                        )}
                                    </div>
                                ) : (
                                    <div className="mb-6 px-3 py-2.5 bg-white border border-luxury-gold rounded-xl flex items-center gap-2 text-xs text-luxury-gold-dark font-sans font-medium">
                                        <Tag size={13} />
                                        CHRONO10 applied — 10% off
                                    </div>
                                )}

                                <div className="border-t border-luxury-beige pt-5 mb-6">
                                    <div className="flex justify-between items-baseline">
                                        <span className="font-serif text-xl text-luxury-navy">Total</span>
                                        <span className="font-serif text-2xl font-medium text-luxury-navy">
                                            {formatPrice(total)}
                                        </span>
                                    </div>
                                    <p className="font-sans text-xs text-luxury-taupe mt-1">
                                        Taxes calculated at checkout
                                    </p>
                                </div>

                                <Link
                                    href="/checkout"
                                    className="flex items-center justify-center gap-2.5 w-full bg-luxury-navy text-luxury-cream py-4 rounded-full font-sans text-xs tracking-[0.22em] uppercase hover:bg-luxury-charcoal transition-colors"
                                >
                                    Proceed to Checkout
                                    <ArrowRight size={14} />
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
