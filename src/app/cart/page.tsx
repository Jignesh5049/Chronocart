'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useState } from 'react';

export default function CartPage() {
    const { items, removeItem, updateQuantity, getTotalItems, getTotalPrice } = useCartStore();
    const [promoCode, setPromoCode] = useState('');
    const [promoApplied, setPromoApplied] = useState(false);

    const subtotal = getTotalPrice();
    const discount = promoApplied ? subtotal * 0.1 : 0;
    const shipping = subtotal >= 5000 ? 0 : 45;
    const total = subtotal - discount + shipping;

    const handlePromo = () => {
        if (promoCode.toUpperCase() === 'CHRONO10') {
            setPromoApplied(true);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="bg-gradient-to-r from-luxury-rose/20 to-luxury-pink/10 pt-32 pb-12 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-cormorant text-5xl text-luxury-dark font-light mb-1"
                    >
                        Your Cart
                    </motion.h1>
                    <p className="font-dm-sans text-sm text-gray-400">
                        {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'}
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-16">
                {items.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <div className="w-24 h-24 rounded-full bg-luxury-rose/20 flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag size={36} className="text-luxury-pink" />
                        </div>
                        <h2 className="font-cormorant text-3xl text-luxury-dark mb-3">Your cart is empty</h2>
                        <p className="font-dm-sans text-gray-400 text-sm mb-10">
                            Discover exceptional timepieces crafted for those who value perfection.
                        </p>
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-2.5 bg-luxury-dark text-white px-10 py-4 rounded-full font-dm-sans text-sm tracking-widest uppercase hover:bg-luxury-charcoal transition-colors"
                        >
                            Explore Collection
                            <ArrowRight size={15} />
                        </Link>
                    </motion.div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Items */}
                        <div className="lg:col-span-2 space-y-4">
                            <AnimatePresence>
                                {items.map(({ product, quantity }, i) => (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -30, height: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="flex gap-5 p-5 bg-white border border-gray-100 rounded-2xl hover:border-luxury-rose/50 transition-colors group"
                                    >
                                        {/* Image */}
                                        <Link href={`/product/${product.id}`} className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-luxury-rose/10">
                                            <Image
                                                src={product.images[0]}
                                                alt={product.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </Link>

                                        {/* Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="font-dm-sans text-xs text-gray-400 uppercase tracking-wider mb-0.5">
                                                        {product.collection}
                                                    </p>
                                                    <Link href={`/product/${product.id}`} className="font-cormorant text-xl text-luxury-dark hover:text-luxury-gold transition-colors">
                                                        {product.name}
                                                    </Link>
                                                </div>
                                                <button
                                                    onClick={() => removeItem(product.id)}
                                                    className="text-gray-300 hover:text-red-400 transition-colors ml-4 flex-shrink-0 p-1"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                {/* Quantity */}
                                                <div className="flex items-center gap-0 border border-gray-200 rounded-full overflow-hidden">
                                                    <button
                                                        onClick={() => updateQuantity(product.id, Math.max(0, quantity - 1))}
                                                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors"
                                                    >
                                                        <Minus size={12} />
                                                    </button>
                                                    <span className="w-8 text-center font-dm-sans text-sm text-luxury-dark">{quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(product.id, quantity + 1)}
                                                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors"
                                                    >
                                                        <Plus size={12} />
                                                    </button>
                                                </div>

                                                <div className="text-right">
                                                    <p className="font-cormorant text-xl text-luxury-dark font-semibold">
                                                        ${(product.price * quantity).toLocaleString()}
                                                    </p>
                                                    {quantity > 1 && (
                                                        <p className="font-dm-sans text-xs text-gray-400">
                                                            ${product.price.toLocaleString()} each
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {/* Continue shopping */}
                            <div className="pt-4">
                                <Link
                                    href="/shop"
                                    className="inline-flex items-center gap-2 font-dm-sans text-sm text-gray-400 hover:text-luxury-dark transition-colors group"
                                >
                                    <ArrowRight size={14} className="rotate-180 group-hover:-translate-x-1 transition-transform" />
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="h-fit"
                        >
                            <div className="bg-gray-50 rounded-3xl p-7 sticky top-28">
                                <h2 className="font-cormorant text-2xl text-luxury-dark mb-6">Order Summary</h2>

                                <div className="space-y-3 mb-6 text-sm font-dm-sans text-gray-600">
                                    <div className="flex justify-between">
                                        <span>Subtotal ({getTotalItems()} items)</span>
                                        <span className="font-semibold text-luxury-dark">${subtotal.toLocaleString()}</span>
                                    </div>
                                    {promoApplied && (
                                        <div className="flex justify-between text-green-600">
                                            <span>Promo code (10%)</span>
                                            <span>−${discount.toLocaleString()}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between">
                                        <span>Shipping</span>
                                        <span className={shipping === 0 ? 'text-green-600 font-semibold' : ''}>
                                            {shipping === 0 ? 'Complimentary' : `$${shipping}`}
                                        </span>
                                    </div>
                                    {subtotal < 5000 && (
                                        <p className="text-xs text-gray-400 bg-white rounded-lg px-3 py-2">
                                            Add ${(5000 - subtotal).toLocaleString()} more for free shipping
                                        </p>
                                    )}
                                </div>

                                {/* Promo code */}
                                {!promoApplied ? (
                                    <div className="flex gap-2 mb-6">
                                        <div className="flex-1 relative">
                                            <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                            <input
                                                type="text"
                                                placeholder="Promo code"
                                                value={promoCode}
                                                onChange={(e) => setPromoCode(e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && handlePromo()}
                                                className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm font-dm-sans focus:outline-none focus:border-luxury-pink transition-colors"
                                            />
                                        </div>
                                        <button
                                            onClick={handlePromo}
                                            className="px-4 py-2.5 bg-luxury-dark text-white text-sm font-dm-sans rounded-xl hover:bg-luxury-charcoal transition-colors"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                ) : (
                                    <div className="mb-6 px-3 py-2.5 bg-green-50 border border-green-200 rounded-xl flex items-center gap-2 text-sm text-green-700 font-dm-sans">
                                        <Tag size={13} />
                                        CHRONO10 applied — 10% off
                                    </div>
                                )}

                                <div className="border-t border-gray-200 pt-5 mb-6">
                                    <div className="flex justify-between items-baseline">
                                        <span className="font-cormorant text-xl text-luxury-dark">Total</span>
                                        <span className="font-cormorant text-2xl font-semibold text-luxury-dark">
                                            ${total.toLocaleString()}
                                        </span>
                                    </div>
                                    <p className="font-dm-sans text-xs text-gray-400 mt-1">Taxes calculated at checkout</p>
                                </div>

                                <Link
                                    href="/checkout"
                                    className="flex items-center justify-center gap-2.5 w-full bg-luxury-dark text-white py-4 rounded-full font-dm-sans text-sm tracking-widest uppercase hover:bg-luxury-charcoal transition-colors group"
                                >
                                    Proceed to Checkout
                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </Link>

                                <div className="mt-4 flex justify-center gap-3">
                                    {['visa', 'mc', 'amex'].map((c) => (
                                        <div key={c} className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-dm-sans text-gray-400 uppercase tracking-wider">
                                            {c}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
}
