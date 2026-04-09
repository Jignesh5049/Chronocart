'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, ArrowRight, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import Button from '@/components/ui/Button';

export default function CartDrawer() {
    const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice } = useCartStore();
    const total = getTotalPrice();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[60] bg-luxury-dark/40 backdrop-blur-sm"
                        onClick={closeCart}
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-[420px] bg-white shadow-luxury-lg flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-7 py-6 border-b border-luxury-rose/20">
                            <div className="flex items-center gap-3">
                                <ShoppingBag size={18} className="text-luxury-dark" />
                                <h2 className="font-serif text-xl text-luxury-dark">Your Cart</h2>
                                {items.length > 0 && (
                                    <span className="w-6 h-6 rounded-full bg-luxury-pink text-luxury-dark font-sans text-[11px] flex items-center justify-center">
                                        {items.reduce((t, i) => t + i.quantity, 0)}
                                    </span>
                                )}
                            </div>
                            <button
                                onClick={closeCart}
                                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-luxury-rose/30 text-luxury-dark/60 hover:text-luxury-dark transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto px-7 py-6 space-y-5">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full space-y-6 text-center">
                                    <div className="w-20 h-20 rounded-full bg-luxury-rose/20 flex items-center justify-center">
                                        <ShoppingBag size={28} className="text-luxury-rose-deep" />
                                    </div>
                                    <div>
                                        <p className="font-serif text-2xl text-luxury-dark">Your cart is empty</p>
                                        <p className="font-sans text-sm text-luxury-dark/50 mt-2">
                                            Discover our exclusive collection
                                        </p>
                                    </div>
                                    <Button variant="primary" onClick={closeCart}>
                                        <Link href="/shop">Explore Collection</Link>
                                    </Button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <motion.div
                                        key={item.product.id}
                                        layout
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
                                        className="flex gap-4 p-4 bg-luxury-cream/50 rounded-2xl border border-luxury-rose/15"
                                    >
                                        {/* Image */}
                                        <Link
                                            href={`/product/${item.product.id}`}
                                            onClick={closeCart}
                                            className="relative w-20 h-24 rounded-xl overflow-hidden bg-white shrink-0"
                                        >
                                            <Image
                                                src={item.product.images[0]}
                                                alt={item.product.name}
                                                fill
                                                className="object-cover"
                                                sizes="80px"
                                            />
                                        </Link>

                                        {/* Info */}
                                        <div className="flex-1 min-w-0 space-y-2">
                                            <div>
                                                <p className="font-sans text-[10px] tracking-widest uppercase text-luxury-gold/70">
                                                    {item.product.collection}
                                                </p>
                                                <Link
                                                    href={`/product/${item.product.id}`}
                                                    onClick={closeCart}
                                                    className="font-serif text-base text-luxury-dark hover:text-luxury-charcoal transition-colors line-clamp-1"
                                                >
                                                    {item.product.name}
                                                </Link>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                {/* Quantity */}
                                                <div className="flex items-center gap-2 bg-white rounded-full px-2 py-1 border border-luxury-rose/30">
                                                    <button
                                                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                        className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-luxury-rose/30 text-luxury-dark transition-colors"
                                                    >
                                                        <Minus size={10} />
                                                    </button>
                                                    <span className="font-sans text-xs text-luxury-dark w-4 text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                        className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-luxury-rose/30 text-luxury-dark transition-colors"
                                                    >
                                                        <Plus size={10} />
                                                    </button>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <span className="font-serif text-base text-luxury-dark">
                                                        {formatPrice(item.product.price * item.quantity)}
                                                    </span>
                                                    <button
                                                        onClick={() => removeItem(item.product.id)}
                                                        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-luxury-rose/40 text-luxury-dark/40 hover:text-luxury-dark transition-colors"
                                                    >
                                                        <Trash2 size={12} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="px-7 py-6 border-t border-luxury-rose/20 space-y-4 bg-white">
                                {/* Subtotal */}
                                <div className="space-y-2">
                                    <div className="flex justify-between text-luxury-dark/50">
                                        <span className="font-sans text-sm">Subtotal</span>
                                        <span className="font-sans text-sm">{formatPrice(total)}</span>
                                    </div>
                                    <div className="flex justify-between text-luxury-dark/50">
                                        <span className="font-sans text-sm">Shipping</span>
                                        <span className="font-sans text-sm">Complimentary</span>
                                    </div>
                                    <div className="flex justify-between pt-3 border-t border-luxury-rose/20">
                                        <span className="font-serif text-lg text-luxury-dark">Total</span>
                                        <span className="font-serif text-xl text-luxury-dark">{formatPrice(total)}</span>
                                    </div>
                                </div>

                                {/* CTA buttons */}
                                <div className="space-y-3">
                                    <Button variant="dark" size="lg" fullWidth onClick={closeCart}>
                                        <Link href="/checkout" className="flex items-center justify-center gap-2 w-full">
                                            Proceed to Checkout
                                            <ArrowRight size={14} />
                                        </Link>
                                    </Button>
                                    <Button variant="outline" size="md" fullWidth onClick={closeCart}>
                                        <Link href="/cart" className="w-full text-center">
                                            View Cart
                                        </Link>
                                    </Button>
                                </div>

                                <p className="text-center font-sans text-[10px] text-luxury-dark/30 tracking-widest">
                                    Free shipping · Lifetime warranty · Secure payment
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
