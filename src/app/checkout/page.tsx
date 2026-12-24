'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { formatPrice, getBespokeConfigSummary } from '@/lib/utils';
import { Check, ChevronRight, Lock, CreditCard, Truck, Shield } from 'lucide-react';

type Step = 'shipping' | 'payment' | 'confirmation';

interface ShippingForm {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
    postalCode: string;
}

interface PaymentForm {
    cardNumber: string;
    cardName: string;
    expiry: string;
    cvv: string;
}

const STEPS: { key: Step; label: string }[] = [
    { key: 'shipping', label: 'Shipping' },
    { key: 'payment', label: 'Payment' },
    { key: 'confirmation', label: 'Confirmation' },
];

const inputClass =
    'w-full px-4 py-3 rounded-xl border border-luxury-beige bg-white text-sm font-sans text-luxury-navy focus:outline-none focus:border-luxury-gold-dark transition-colors';

export default function CheckoutPage() {
    const mounted = useHasMounted();
    const { items, getTotalPrice } = useCartStore();
    const [step, setStep] = useState<Step>('shipping');
    const [loading, setLoading] = useState(false);
    const [orderNumber, setOrderNumber] = useState('');

    const [shipping, setShipping] = useState<ShippingForm>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        country: 'Switzerland',
        postalCode: '',
    });
    const [payment, setPayment] = useState<PaymentForm>({
        cardNumber: '',
        cardName: '',
        expiry: '',
        cvv: '',
    });

    const visibleItems = mounted ? items : [];
    const total = mounted ? getTotalPrice() : 0;

    const handleShippingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('payment');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePaymentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const submittedItems = items.map((item) => ({
            id: item.product.id,
            quantity: item.quantity,
        }));
        setLoading(true);
        await new Promise((r) => setTimeout(r, 900));
        const latestItems = useCartStore.getState().items;
        const removeItem = useCartStore.getState().removeItem;
        const updateQuantity = useCartStore.getState().updateQuantity;
        for (const submitted of submittedItems) {
            const current = latestItems.find((item) => item.product.id === submitted.id);
            if (!current) continue;
            const remaining = current.quantity - submitted.quantity;
            if (remaining <= 0) {
                removeItem(submitted.id);
            } else {
                updateQuantity(submitted.id, remaining);
            }
        }
        setOrderNumber(`CC-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
        setLoading(false);
        setStep('confirmation');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const stepIndex = STEPS.findIndex((s) => s.key === step);

    if (step === 'confirmation') {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center px-6 py-32">
                <div className="max-w-xl w-full text-center">
                    <div className="w-20 h-20 rounded-full bg-luxury-navy flex items-center justify-center mx-auto mb-8">
                        <Check size={32} className="text-luxury-gold" />
                    </div>
                    <h1 className="font-serif text-5xl text-luxury-navy font-light mb-3">Order Confirmed</h1>
                    <p className="font-sans text-luxury-taupe mb-6 text-sm">
                        Thank you for your demo order. No real payment was processed.
                    </p>
                    <div className="bg-luxury-cream border border-luxury-beige rounded-2xl px-8 py-5 mb-8 inline-block">
                        <p className="font-sans text-[10px] text-luxury-taupe uppercase tracking-[0.2em] mb-1">
                            Order Reference
                        </p>
                        <p className="font-serif text-2xl text-luxury-navy">{orderNumber}</p>
                    </div>
                    <p className="font-sans text-sm text-luxury-taupe mb-8">
                        Confirmation target: <strong className="text-luxury-navy">{shipping.email || 'your address'}</strong>
                        <br />
                        Estimated insured dispatch: 5–10 business days via DHL Express.
                    </p>
                    <div className="grid grid-cols-3 gap-4 mb-10">
                        {[
                            { icon: Truck, label: 'Express Delivery', sub: 'DHL / FedEx' },
                            { icon: Shield, label: 'Insured Package', sub: 'Full Value' },
                            { icon: Check, label: 'Lifetime Warranty', sub: 'Registered' },
                        ].map(({ icon: Icon, label, sub }) => (
                            <div key={label} className="p-4 rounded-xl bg-luxury-cream border border-luxury-beige text-center">
                                <Icon size={16} className="text-luxury-gold-dark mx-auto mb-2" />
                                <p className="font-sans text-xs text-luxury-navy font-medium">{label}</p>
                                <p className="font-sans text-[11px] text-luxury-taupe">{sub}</p>
                            </div>
                        ))}
                    </div>
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 bg-luxury-navy text-luxury-cream px-10 py-4 rounded-full font-sans text-xs tracking-[0.22em] uppercase hover:bg-luxury-charcoal transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    if (mounted && visibleItems.length === 0) {
        return (
            <div className="min-h-screen bg-luxury-cream flex items-center justify-center px-6 pt-28 pb-20">
                <div className="text-center max-w-md space-y-5">
                    <h1 className="font-serif text-4xl text-luxury-navy font-light">Your cart is empty</h1>
                    <p className="font-sans text-sm text-luxury-taupe">
                        Add a timepiece before proceeding to checkout.
                    </p>
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 bg-luxury-navy text-luxury-cream px-8 py-3.5 rounded-full font-sans text-xs tracking-[0.2em] uppercase hover:bg-luxury-charcoal transition-colors"
                    >
                        Browse Watches
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-luxury-cream pt-20">
            <div className="bg-white border-b border-luxury-beige py-5 px-6">
                <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-5">
                        {STEPS.map(({ key, label }, i) => (
                            <div key={key} className="flex items-center gap-2">
                                <div
                                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-sans ${
                                        i < stepIndex
                                            ? 'bg-luxury-gold text-luxury-navy font-medium'
                                            : i === stepIndex
                                                ? 'bg-luxury-navy text-luxury-cream'
                                                : 'bg-luxury-beige text-luxury-taupe'
                                    }`}
                                >
                                    {i < stepIndex ? <Check size={12} /> : i + 1}
                                </div>
                                <span
                                    className={`font-sans text-xs uppercase tracking-[0.15em] hidden sm:block ${
                                        i === stepIndex ? 'text-luxury-navy font-medium' : 'text-luxury-taupe'
                                    }`}
                                >
                                    {label}
                                </span>
                                {i < STEPS.length - 1 && (
                                    <ChevronRight size={14} className="text-luxury-beige ml-1 hidden sm:block" />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center gap-1.5 font-sans text-xs text-luxury-taupe">
                        <Lock size={12} />
                        Demo Checkout
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-12 grid lg:grid-cols-5 gap-10">
                <div className="lg:col-span-3">
                    <AnimatePresence mode="wait">
                        {step === 'shipping' && (
                            <motion.form
                                key="shipping"
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 12 }}
                                onSubmit={handleShippingSubmit}
                                className="space-y-5"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-9 h-9 rounded-full bg-white border border-luxury-beige flex items-center justify-center">
                                        <Truck size={15} className="text-luxury-gold-dark" />
                                    </div>
                                    <h1 className="font-serif text-3xl text-luxury-navy font-light">
                                        Shipping Information
                                    </h1>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    {[
                                        { key: 'firstName', label: 'First Name', placeholder: 'Jean' },
                                        { key: 'lastName', label: 'Last Name', placeholder: 'Dupont' },
                                    ].map(({ key, label, placeholder }) => (
                                        <div key={key}>
                                            <label className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-1.5">
                                                {label}
                                            </label>
                                            <input
                                                required
                                                type="text"
                                                placeholder={placeholder}
                                                value={shipping[key as keyof ShippingForm]}
                                                onChange={(e) => setShipping({ ...shipping, [key]: e.target.value })}
                                                className={inputClass}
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
                                            <label className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-1.5">
                                                {label}
                                            </label>
                                            <input
                                                required
                                                type={type}
                                                placeholder={placeholder}
                                                value={shipping[key as keyof ShippingForm]}
                                                onChange={(e) => setShipping({ ...shipping, [key]: e.target.value })}
                                                className={inputClass}
                                            />
                                        </div>
                                    ))}
                                </div>

                                <div>
                                    <label className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-1.5">
                                        Street Address
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="14 Rue de la Confédération"
                                        value={shipping.address}
                                        onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                                        className={inputClass}
                                    />
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div className="col-span-2">
                                        <label className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-1.5">
                                            City
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="Genève"
                                            value={shipping.city}
                                            onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                                            className={inputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-1.5">
                                            Postal Code
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="1204"
                                            value={shipping.postalCode}
                                            onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-2.5 bg-luxury-navy text-luxury-cream py-4 rounded-full font-sans text-xs tracking-[0.22em] uppercase hover:bg-luxury-charcoal transition-colors"
                                >
                                    Continue to Payment
                                    <ChevronRight size={15} />
                                </button>
                            </motion.form>
                        )}

                        {step === 'payment' && (
                            <motion.form
                                key="payment"
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 12 }}
                                onSubmit={handlePaymentSubmit}
                                className="space-y-5"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-9 h-9 rounded-full bg-white border border-luxury-beige flex items-center justify-center">
                                        <CreditCard size={15} className="text-luxury-gold-dark" />
                                    </div>
                                    <h1 className="font-serif text-3xl text-luxury-navy font-light">Payment Details</h1>
                                </div>

                                <div className="p-4 bg-white border border-luxury-beige rounded-xl flex items-center gap-2.5 text-xs font-sans text-luxury-taupe">
                                    <Lock size={14} className="text-luxury-gold-dark flex-shrink-0" />
                                    Simulated checkout — do not enter real card details.
                                </div>

                                <div>
                                    <label className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-1.5">
                                        Card Number
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        maxLength={19}
                                        placeholder="4242 4242 4242 4242"
                                        value={payment.cardNumber}
                                        onChange={(e) => {
                                            const v = e.target.value.replace(/\D/g, '').slice(0, 16);
                                            setPayment({ ...payment, cardNumber: v.replace(/(.{4})/g, '$1 ').trim() });
                                        }}
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-1.5">
                                        Cardholder Name
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="Jean Dupont"
                                        value={payment.cardName}
                                        onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                                        className={inputClass}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-1.5">
                                            Expiry Date
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            maxLength={5}
                                            placeholder="MM/YY"
                                            value={payment.expiry}
                                            onChange={(e) => {
                                                const v = e.target.value.replace(/\D/g, '').slice(0, 4);
                                                setPayment({
                                                    ...payment,
                                                    expiry: v.length >= 3 ? `${v.slice(0, 2)}/${v.slice(2)}` : v,
                                                });
                                            }}
                                            className={inputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-1.5">
                                            CVV
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            maxLength={3}
                                            placeholder="123"
                                            value={payment.cvv}
                                            onChange={(e) =>
                                                setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })
                                            }
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setStep('shipping')}
                                        className="flex-shrink-0 px-6 py-4 rounded-full border border-luxury-beige bg-white font-sans text-xs uppercase tracking-[0.18em] text-luxury-taupe hover:border-luxury-navy hover:text-luxury-navy transition-colors"
                                    >
                                        Back
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="flex-1 flex items-center justify-center gap-2.5 bg-luxury-navy text-luxury-cream py-4 rounded-full font-sans text-xs tracking-[0.22em] uppercase hover:bg-luxury-charcoal transition-colors disabled:opacity-60"
                                    >
                                        {loading ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-luxury-cream/30 border-t-luxury-cream rounded-full animate-spin" />
                                                Processing…
                                            </>
                                        ) : (
                                            <>
                                                <Lock size={14} />
                                                Place Order · {formatPrice(total)}
                                            </>
                                        )}
                                    </button>
                                </div>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>

                <aside className="lg:col-span-2">
                    <div className="bg-white rounded-2xl p-6 border border-luxury-beige sticky top-28">
                        <h2 className="font-serif text-xl text-luxury-navy mb-5">Order Summary</h2>
                        <div className="space-y-4 mb-5">
                            {visibleItems.map(({ product, quantity }) => {
                                const configSummary = getBespokeConfigSummary(product);
                                return (
                                <div key={product.id} className="flex gap-3 items-center">
                                    <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-luxury-cream flex-shrink-0">
                                        <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="56px" />
                                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-luxury-navy rounded-full text-luxury-cream text-[10px] flex items-center justify-center font-sans">
                                            {quantity}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-sans text-[10px] uppercase tracking-wider text-luxury-taupe truncate">
                                            {product.collection}
                                        </p>
                                        <p className="font-serif text-base text-luxury-navy truncate">{product.name}</p>
                                        {configSummary && (
                                            <p className="font-sans text-[11px] text-luxury-taupe line-clamp-2">
                                                {configSummary}
                                            </p>
                                        )}
                                    </div>
                                    <p className="font-serif text-base text-luxury-navy flex-shrink-0">
                                        {formatPrice(product.price * quantity)}
                                    </p>
                                </div>
                                );
                            })}
                        </div>
                        <div className="border-t border-luxury-beige pt-4 space-y-2 text-sm font-sans text-luxury-taupe">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Insured Shipping</span>
                                <span className="text-luxury-navy font-medium">Complimentary</span>
                            </div>
                        </div>
                        <div className="border-t border-luxury-beige mt-4 pt-4 flex justify-between">
                            <span className="font-serif text-lg text-luxury-navy">Total</span>
                            <span className="font-serif text-xl font-medium text-luxury-navy">{formatPrice(total)}</span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
