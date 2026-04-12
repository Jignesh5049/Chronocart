'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { Check, ChevronRight, Lock, CreditCard, Truck, Shield } from 'lucide-react';

type Step = 'shipping' | 'payment' | 'confirmation';

interface ShippingForm {
    firstName: string; lastName: string; email: string; phone: string;
    address: string; city: string; country: string; postalCode: string;
}

interface PaymentForm {
    cardNumber: string; cardName: string; expiry: string; cvv: string;
}

const STEPS: { key: Step; label: string }[] = [
    { key: 'shipping', label: 'Shipping' },
    { key: 'payment', label: 'Payment' },
    { key: 'confirmation', label: 'Confirmation' },
];

export default function CheckoutPage() {
    const { items, getTotalPrice, clearCart } = useCartStore();
    const [step, setStep] = useState<Step>('shipping');
    const [loading, setLoading] = useState(false);

    const [shipping, setShipping] = useState<ShippingForm>({
        firstName: '', lastName: '', email: '', phone: '',
        address: '', city: '', country: 'Switzerland', postalCode: '',
    });
    const [payment, setPayment] = useState<PaymentForm>({
        cardNumber: '', cardName: '', expiry: '', cvv: '',
    });

    const subtotal = getTotalPrice();
    const shippingCost = subtotal >= 5000 ? 0 : 45;
    const total = subtotal + shippingCost;

    const orderNumber = `CC-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    const handleShippingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('payment');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePaymentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await new Promise((r) => setTimeout(r, 2000));
        setLoading(false);
        clearCart();
        setStep('confirmation');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const stepIndex = STEPS.findIndex((s) => s.key === step);

    if (step === 'confirmation') {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center px-6 py-32">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-xl w-full text-center"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.2 }}
                        className="w-24 h-24 rounded-full bg-luxury-mint flex items-center justify-center mx-auto mb-8"
                    >
                        <Check size={36} className="text-green-600" />
                    </motion.div>
                    <h1 className="font-cormorant text-5xl text-luxury-dark font-light mb-3">Order Confirmed</h1>
                    <p className="font-dm-sans text-gray-500 mb-6 text-sm">
                        Thank you for your order. Your timepiece will be crafted and dispatched with the utmost care.
                    </p>
                    <div className="bg-luxury-rose/15 rounded-2xl px-8 py-5 mb-8 inline-block">
                        <p className="font-dm-sans text-xs text-gray-400 uppercase tracking-wider mb-1">Order Reference</p>
                        <p className="font-cormorant text-2xl text-luxury-dark">{orderNumber}</p>
                    </div>
                    <p className="font-dm-sans text-sm text-gray-400 mb-8">
                        A confirmation email has been sent to <strong>{shipping.email || 'your address'}</strong>.<br />
                        Expected delivery: 5–10 business days via DHL Express.
                    </p>
                    <div className="grid grid-cols-3 gap-4 mb-10">
                        {[
                            { icon: Truck, label: 'Express Delivery', sub: 'DHL / FedEx' },
                            { icon: Shield, label: 'Insured Package', sub: 'Full Value' },
                            { icon: Check, label: 'Lifetime Warranty', sub: 'Registered' },
                        ].map(({ icon: Icon, label, sub }) => (
                            <div key={label} className="p-4 rounded-xl bg-gray-50 text-center">
                                <Icon size={16} className="text-luxury-gold mx-auto mb-2" />
                                <p className="font-dm-sans text-xs text-luxury-dark font-semibold">{label}</p>
                                <p className="font-dm-sans text-xs text-gray-400">{sub}</p>
                            </div>
                        ))}
                    </div>
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 bg-luxury-dark text-white px-10 py-4 rounded-full font-dm-sans text-sm tracking-widest uppercase hover:bg-luxury-charcoal transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-100 py-5 px-6">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <Link href="/" className="font-cormorant text-2xl text-luxury-dark font-light tracking-wide">
                        ChronoCart
                    </Link>
                    <div className="flex items-center gap-6">
                        {STEPS.map(({ key, label }, i) => (
                            <div key={key} className="flex items-center gap-2">
                                <div
                                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-dm-sans transition-colors ${i < stepIndex ? 'bg-green-500 text-white' : i === stepIndex ? 'bg-luxury-dark text-white' : 'bg-gray-200 text-gray-400'
                                        }`}
                                >
                                    {i < stepIndex ? <Check size={12} /> : i + 1}
                                </div>
                                <span className={`font-dm-sans text-xs uppercase tracking-wider hidden sm:block ${i === stepIndex ? 'text-luxury-dark font-semibold' : 'text-gray-400'}`}>
                                    {label}
                                </span>
                                {i < STEPS.length - 1 && (
                                    <ChevronRight size={14} className="text-gray-200 ml-2 hidden sm:block" />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center gap-1.5 font-dm-sans text-xs text-gray-400">
                        <Lock size={12} />
                        Secure Checkout
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-12 grid lg:grid-cols-5 gap-10">
                {/* Main form */}
                <div className="lg:col-span-3">
                    <AnimatePresence mode="wait">
                        {step === 'shipping' && (
                            <motion.form
                                key="shipping"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                onSubmit={handleShippingSubmit}
                                className="space-y-5"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-8 h-8 rounded-full bg-luxury-pink/20 flex items-center justify-center">
                                        <Truck size={15} className="text-luxury-gold" />
                                    </div>
                                    <h2 className="font-cormorant text-2xl text-luxury-dark">Shipping Information</h2>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    {[
                                        { key: 'firstName', label: 'First Name', placeholder: 'Jean' },
                                        { key: 'lastName', label: 'Last Name', placeholder: 'Dupont' },
                                    ].map(({ key, label, placeholder }) => (
                                        <div key={key}>
                                            <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-1.5">{label}</label>
                                            <input
                                                required
                                                type="text"
                                                placeholder={placeholder}
                                                value={shipping[key as keyof ShippingForm]}
                                                onChange={(e) => setShipping({ ...shipping, [key]: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm font-dm-sans text-luxury-dark focus:outline-none focus:border-luxury-pink transition-colors"
                                            />
                                        </div>
                                    ))}
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    {[
                                        { key: 'email', label: 'Email', placeholder: 'jean@example.com', type: 'email' },
                                        { key: 'phone', label: 'Phone', placeholder: '+41 79 000 00 00', type: 'tel' },
                                    ].map(({ key, label, placeholder, type }) => (
                                        <div key={key}>
                                            <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-1.5">{label}</label>
                                            <input
                                                required
                                                type={type}
                                                placeholder={placeholder}
                                                value={shipping[key as keyof ShippingForm]}
                                                onChange={(e) => setShipping({ ...shipping, [key]: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm font-dm-sans text-luxury-dark focus:outline-none focus:border-luxury-pink transition-colors"
                                            />
                                        </div>
                                    ))}
                                </div>

                                <div>
                                    <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-1.5">Street Address</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="14 Rue de la Confédération"
                                        value={shipping.address}
                                        onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm font-dm-sans text-luxury-dark focus:outline-none focus:border-luxury-pink transition-colors"
                                    />
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    {[
                                        { key: 'city', label: 'City', placeholder: 'Genève' },
                                        { key: 'postalCode', label: 'Postal Code', placeholder: '1204' },
                                    ].map(({ key, label, placeholder }) => (
                                        <div key={key} className={key === 'city' ? 'col-span-2' : ''}>
                                            <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-1.5">{label}</label>
                                            <input
                                                required
                                                type="text"
                                                placeholder={placeholder}
                                                value={shipping[key as keyof ShippingForm]}
                                                onChange={(e) => setShipping({ ...shipping, [key]: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm font-dm-sans text-luxury-dark focus:outline-none focus:border-luxury-pink transition-colors"
                                            />
                                        </div>
                                    ))}
                                </div>

                                <button
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-2.5 bg-luxury-dark text-white py-4 rounded-full font-dm-sans text-sm tracking-widest uppercase hover:bg-luxury-charcoal transition-colors"
                                >
                                    Continue to Payment
                                    <ChevronRight size={15} />
                                </button>
                            </motion.form>
                        )}

                        {step === 'payment' && (
                            <motion.form
                                key="payment"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                onSubmit={handlePaymentSubmit}
                                className="space-y-5"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-8 h-8 rounded-full bg-luxury-pink/20 flex items-center justify-center">
                                        <CreditCard size={15} className="text-luxury-gold" />
                                    </div>
                                    <h2 className="font-cormorant text-2xl text-luxury-dark">Payment Details</h2>
                                </div>

                                <div className="p-4 bg-luxury-mint/20 border border-luxury-mint/40 rounded-xl flex items-center gap-2.5 text-sm font-dm-sans text-gray-600">
                                    <Lock size={14} className="text-green-600 flex-shrink-0" />
                                    Your payment information is encrypted with 256-bit SSL.
                                </div>

                                <div>
                                    <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-1.5">Card Number</label>
                                    <input
                                        required
                                        type="text"
                                        maxLength={19}
                                        placeholder="4242 4242 4242 4242"
                                        value={payment.cardNumber}
                                        onChange={(e) => {
                                            const v = e.target.value.replace(/\D/g, '').slice(0, 16);
                                            const formatted = v.replace(/(.{4})/g, '$1 ').trim();
                                            setPayment({ ...payment, cardNumber: formatted });
                                        }}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm font-dm-sans text-luxury-dark focus:outline-none focus:border-luxury-pink transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-1.5">Cardholder Name</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="Jean Dupont"
                                        value={payment.cardName}
                                        onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm font-dm-sans text-luxury-dark focus:outline-none focus:border-luxury-pink transition-colors"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-1.5">Expiry Date</label>
                                        <input
                                            required
                                            type="text"
                                            maxLength={5}
                                            placeholder="MM/YY"
                                            value={payment.expiry}
                                            onChange={(e) => {
                                                const v = e.target.value.replace(/\D/g, '').slice(0, 4);
                                                const formatted = v.length >= 3 ? `${v.slice(0, 2)}/${v.slice(2)}` : v;
                                                setPayment({ ...payment, expiry: formatted });
                                            }}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm font-dm-sans text-luxury-dark focus:outline-none focus:border-luxury-pink transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-1.5">CVV</label>
                                        <input
                                            required
                                            type="text"
                                            maxLength={3}
                                            placeholder="123"
                                            value={payment.cvv}
                                            onChange={(e) => setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm font-dm-sans text-luxury-dark focus:outline-none focus:border-luxury-pink transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setStep('shipping')}
                                        className="flex-shrink-0 px-6 py-4 rounded-full border border-gray-200 font-dm-sans text-sm text-gray-500 hover:border-gray-400 transition-colors"
                                    >
                                        Back
                                    </button>
                                    <motion.button
                                        type="submit"
                                        disabled={loading}
                                        whileTap={{ scale: 0.97 }}
                                        className="flex-1 flex items-center justify-center gap-2.5 bg-luxury-dark text-white py-4 rounded-full font-dm-sans text-sm tracking-widest uppercase hover:bg-luxury-charcoal transition-colors disabled:opacity-60"
                                    >
                                        {loading ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                                                Processing…
                                            </>
                                        ) : (
                                            <>
                                                <Lock size={14} />
                                                Place Order · ${total.toLocaleString()}
                                            </>
                                        )}
                                    </motion.button>
                                </div>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>

                {/* Order summary sidebar */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="lg:col-span-2"
                >
                    <div className="bg-white rounded-3xl p-6 border border-gray-100 sticky top-24">
                        <h3 className="font-cormorant text-xl text-luxury-dark mb-5">Order Summary</h3>
                        <div className="space-y-4 mb-5">
                            {items.map(({ product, quantity }) => (
                                <div key={product.id} className="flex gap-3">
                                    <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-luxury-rose/10 flex-shrink-0">
                                        <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-luxury-dark rounded-full text-white text-xs flex items-center justify-center font-dm-sans">
                                            {quantity}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-dm-sans text-xs text-gray-400 truncate">{product.collection}</p>
                                        <p className="font-cormorant text-base text-luxury-dark truncate">{product.name}</p>
                                    </div>
                                    <p className="font-cormorant text-base text-luxury-dark flex-shrink-0">
                                        ${(product.price * quantity).toLocaleString()}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-gray-100 pt-4 space-y-2 text-sm font-dm-sans text-gray-500">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>${subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span className={shippingCost === 0 ? 'text-green-600' : ''}>
                                    {shippingCost === 0 ? 'Free' : `$${shippingCost}`}
                                </span>
                            </div>
                        </div>
                        <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between">
                            <span className="font-cormorant text-lg text-luxury-dark">Total</span>
                            <span className="font-cormorant text-xl font-semibold text-luxury-dark">${total.toLocaleString()}</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
