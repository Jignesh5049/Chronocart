'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, ArrowRight, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { formatPrice, getBespokeConfigSummary, getProductHref } from '@/lib/utils';

export default function CartDrawer() {
    const mounted = useHasMounted();
    const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalItems, getTotalPrice } = useCartStore();

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeCart();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, closeCart]);

    if (!mounted) return null;

    const total = getTotalPrice();
    const itemCount = getTotalItems();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-[60] bg-luxury-navy/45 backdrop-blur-sm"
                        onClick={closeCart}
                    />

                    <motion.aside
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-[420px] bg-white shadow-luxury-lg flex flex-col"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Shopping cart"
                    >
                        <div className="flex items-center justify-between px-7 py-6 border-b border-luxury-beige">
                            <div className="flex items-center gap-3">
                                <ShoppingBag size={18} className="text-luxury-navy" />
                                <h2 className="font-serif text-xl text-luxury-navy">Your Cart</h2>
                                {itemCount > 0 && (
                                    <span className="w-6 h-6 rounded-full bg-luxury-gold text-luxury-navy font-sans text-[11px] font-medium flex items-center justify-center">
                                        {itemCount}
                                    </span>
                                )}
                            </div>
                            <button
                                type="button"
                                onClick={closeCart}
                                aria-label="Close cart"
                                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-luxury-cream text-luxury-navy/70 hover:text-luxury-navy transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto px-7 py-6 space-y-4">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full space-y-5 text-center">
                                    <div className="w-16 h-16 rounded-full bg-luxury-cream border border-luxury-beige flex items-center justify-center">
                                        <ShoppingBag size={24} className="text-luxury-gold-dark" />
                                    </div>
                                    <div>
                                        <p className="font-serif text-2xl text-luxury-navy">Your cart is empty</p>
                                        <p className="font-sans text-sm text-luxury-taupe mt-2">
                                            Explore our collection of mechanical timepieces.
                                        </p>
                                    </div>
                                    <Link
                                        href="/shop"
                                        onClick={closeCart}
                                        className="inline-flex items-center justify-center rounded-full bg-luxury-navy text-luxury-cream px-8 py-3.5 font-sans text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-luxury-charcoal transition-colors"
                                    >
                                        Explore Collection
                                    </Link>
                                </div>
                            ) : (
                                items.map((item) => {
                                    const href = getProductHref(item.product);
                                    const configSummary = getBespokeConfigSummary(item.product);
                                    return (
                                    <motion.div
                                        key={item.product.id}
                                        layout
                                        initial={{ opacity: 0, x: 16 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 16, transition: { duration: 0.2 } }}
                                        className="flex gap-4 p-4 bg-luxury-cream/60 rounded-xl border border-luxury-beige"
                                    >
                                        <Link
                                            href={href}
                                            onClick={closeCart}
                                            className="relative w-20 h-24 rounded-lg overflow-hidden bg-luxury-beige shrink-0"
                                        >
                                            <Image
                                                src={item.product.images[0]}
                                                alt={item.product.name}
                                                fill
                                                className="object-cover"
                                                sizes="80px"
                                            />
                                        </Link>

                                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                                            <div>
                                                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-luxury-gold-dark">
                                                    {item.product.collection}
                                                </p>
                                                <Link
                                                    href={href}
                                                    onClick={closeCart}
                                                    className="font-serif text-base text-luxury-navy hover:text-luxury-gold-dark transition-colors line-clamp-1"
                                                >
                                                    {item.product.name}
                                                </Link>
                                                {configSummary && (
                                                    <p className="font-sans text-[11px] text-luxury-taupe leading-snug mt-0.5 line-clamp-2">
                                                        {configSummary}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex items-center justify-between pt-2">
                                                <div className="flex items-center gap-2 bg-white rounded-full px-2 py-1 border border-luxury-beige">
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                        aria-label={`Decrease quantity of ${item.product.name}`}
                                                        className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-luxury-cream text-luxury-navy transition-colors"
                                                    >
                                                        <Minus size={10} />
                                                    </button>
                                                    <span className="font-sans text-xs text-luxury-navy w-4 text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                        aria-label={`Increase quantity of ${item.product.name}`}
                                                        className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-luxury-cream text-luxury-navy transition-colors"
                                                    >
                                                        <Plus size={10} />
                                                    </button>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <span className="font-serif text-base text-luxury-navy">
                                                        {formatPrice(item.product.price * item.quantity)}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeItem(item.product.id)}
                                                        aria-label={`Remove ${item.product.name} from cart`}
                                                        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-luxury-beige/70 text-luxury-taupe hover:text-luxury-navy transition-colors"
                                                    >
                                                        <Trash2 size={12} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                    );
                                })
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className="px-7 py-6 border-t border-luxury-beige space-y-4 bg-white">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-luxury-taupe">
                                        <span className="font-sans text-sm">Subtotal</span>
                                        <span className="font-sans text-sm">{formatPrice(total)}</span>
                                    </div>
                                    <div className="flex justify-between text-luxury-taupe">
                                        <span className="font-sans text-sm">Insured Shipping</span>
                                        <span className="font-sans text-sm">Complimentary</span>
                                    </div>
                                    <div className="flex justify-between pt-3 border-t border-luxury-beige">
                                        <span className="font-serif text-lg text-luxury-navy">Total</span>
                                        <span className="font-serif text-xl text-luxury-navy">{formatPrice(total)}</span>
                                    </div>
                                </div>

                                <div className="space-y-2.5">
                                    <Link
                                        href="/checkout"
                                        onClick={closeCart}
                                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-luxury-navy text-luxury-cream py-4 font-sans text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-luxury-charcoal transition-colors"
                                    >
                                        Proceed to Checkout
                                        <ArrowRight size={14} />
                                    </Link>
                                    <Link
                                        href="/cart"
                                        onClick={closeCart}
                                        className="w-full inline-flex items-center justify-center rounded-full border border-luxury-navy/25 text-luxury-navy py-3 font-sans text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-luxury-cream transition-colors"
                                    >
                                        View Cart
                                    </Link>
                                </div>

                                <p className="text-center font-sans text-[10px] text-luxury-taupe tracking-wider uppercase">
                                    Insured shipping · Lifetime warranty · 30-day returns
                                </p>
                            </div>
                        )}
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
