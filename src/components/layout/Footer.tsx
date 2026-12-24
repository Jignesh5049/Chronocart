'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone, Check } from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';

const footerCollections = [
    { label: 'All Watches', href: '/shop' },
    { label: "Men's Collection", href: '/shop?category=mens' },
    { label: "Women's Collection", href: '/shop?category=womens' },
    { label: 'Sport Collection', href: '/shop?category=sport' },
    { label: 'Classic Timepieces', href: '/shop?category=classic' },
    { label: 'Limited Editions', href: '/shop?category=limited' },
];

const footerPages = [
    { label: 'About ChronoCart', href: '/about' },
    { label: 'Craftsmanship', href: '/about#craftsmanship' },
    { label: 'Heritage', href: '/about#heritage' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'My Account', href: '/account' },
    { label: 'Wishlist', href: '/account?tab=wishlist' },
];

const footerSupport = [
    { label: 'Warranty & Service', href: '/contact' },
    { label: 'Shipping Policy', href: '/contact' },
    { label: 'Returns & Exchanges', href: '/contact' },
    { label: 'Authentication', href: '/contact' },
    { label: 'Watch Care Guide', href: '/about' },
    { label: 'FAQ', href: '/contact' },
];

export default function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail('');
    };

    return (
        <footer className="bg-luxury-navy text-luxury-cream border-t border-luxury-slate/60">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-20 lg:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    <div className="space-y-6">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <BrandMark handColor="#f7f5f0" />
                            <span className="font-serif text-lg tracking-[0.25em] uppercase">ChronoCart</span>
                        </Link>

                        <p className="font-sans text-sm text-luxury-cream/65 leading-relaxed max-w-xs">
                            Independent Swiss watchmaking crafted in small batches for collectors who value mechanical precision and enduring design.
                        </p>

                        <div className="space-y-3 pt-1">
                            <a
                                href="mailto:service@chronocart.com"
                                className="flex items-center gap-3 text-luxury-cream/65 hover:text-luxury-gold transition-colors"
                            >
                                <Mail size={14} />
                                <span className="font-sans text-xs">service@chronocart.com</span>
                            </a>
                            <div className="flex items-center gap-3 text-luxury-cream/65">
                                <Phone size={14} />
                                <span className="font-sans text-xs">+41 22 800 1200</span>
                            </div>
                            <div className="flex items-center gap-3 text-luxury-cream/65">
                                <MapPin size={14} />
                                <span className="font-sans text-xs">14 Rue de la Confédération, Genève</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-luxury-gold mb-6 font-medium">
                            Collections
                        </h4>
                        <ul className="space-y-3">
                            {footerCollections.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="font-sans text-sm text-luxury-cream/65 hover:text-luxury-gold transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-luxury-gold mb-6 font-medium">
                            Company
                        </h4>
                        <ul className="space-y-3">
                            {footerPages.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="font-sans text-sm text-luxury-cream/65 hover:text-luxury-gold transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-luxury-gold mb-6 font-medium">
                            Client Services
                        </h4>
                        <ul className="space-y-3">
                            {footerSupport.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="font-sans text-sm text-luxury-cream/65 hover:text-luxury-gold transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-10">
                            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-cream/60 mb-3">
                                Private Dispatches
                            </p>
                            {subscribed ? (
                                <p className="flex items-center gap-2 font-sans text-xs text-luxury-gold">
                                    <Check size={14} />
                                    Subscribed. Thank you for joining.
                                </p>
                            ) : (
                                <form onSubmit={handleSubscribe} className="flex gap-2">
                                    <label htmlFor="footer-email" className="sr-only">
                                        Email address
                                    </label>
                                    <input
                                        id="footer-email"
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Your email"
                                        className="flex-1 bg-luxury-cream/5 border border-luxury-cream/15 rounded-full px-4 py-2.5 font-sans text-xs text-luxury-cream placeholder:text-luxury-cream/40 focus:outline-none focus:border-luxury-gold transition-colors min-w-0"
                                    />
                                    <button
                                        type="submit"
                                        className="shrink-0 bg-luxury-gold text-luxury-navy font-sans text-[10px] tracking-[0.2em] uppercase px-4 py-2.5 rounded-full hover:bg-luxury-cream transition-colors font-medium"
                                    >
                                        Join
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-luxury-cream/10">
                <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="font-sans text-[11px] text-luxury-cream/50 tracking-wider">
                        © {new Date().getFullYear()} ChronoCart. All rights reserved.
                    </p>
                    <p className="font-sans text-[11px] text-luxury-cream/45 tracking-wider">
                        Geneva · Paris · New York
                    </p>
                </div>
            </div>
        </footer>
    );
}
