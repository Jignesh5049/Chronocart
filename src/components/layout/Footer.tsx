import Link from 'next/link';
import { Instagram, Twitter, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const footerCollections = [
    { label: "All Watches", href: '/shop' },
    { label: "Men's Collection", href: '/shop?category=mens' },
    { label: "Women's Collection", href: '/shop?category=womens' },
    { label: "Sport Collection", href: '/shop?category=sport' },
    { label: "Classic Timepieces", href: '/shop?category=classic' },
    { label: "Limited Editions", href: '/shop?category=limited' },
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
    return (
        <footer className="bg-luxury-charcoal text-luxury-cream border-t border-luxury-taupe/30">
            {/* Main footer */}
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 lg:gap-8">
                    {/* Brand column */}
                    <div className="lg:col-span-1 space-y-6">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-9 h-9">
                                <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
                                    <circle cx="18" cy="18" r="15" stroke="#d4af37" strokeWidth="1.5" />
                                    <circle cx="18" cy="18" r="10" stroke="#d4af37" strokeWidth="1" opacity="0.5" />
                                    <line x1="18" y1="18" x2="18" y2="9" stroke="#f5f3f0" strokeWidth="1.5" strokeLinecap="round" />
                                    <line x1="18" y1="18" x2="25" y2="18" stroke="#f5f3f0" strokeWidth="1" strokeLinecap="round" />
                                    <circle cx="18" cy="18" r="1.5" fill="#d4af37" />
                                </svg>
                            </div>
                            <span className="font-serif text-lg tracking-[0.25em] uppercase">ChronoCart</span>
                        </Link>

                        <p className="font-sans text-sm text-luxury-cream/60 leading-relaxed max-w-xs">
                            Haute horlogerie for the discerning collector. Each timepiece is a testament to the art of precision and the beauty of mechanical excellence.
                        </p>

                        {/* Social links */}
                        <div className="flex items-center gap-4">
                            {[
                                { icon: Instagram, href: '#', label: 'Instagram' },
                                { icon: Twitter, href: '#', label: 'Twitter' },
                                { icon: Facebook, href: '#', label: 'Facebook' },
                                { icon: Youtube, href: '#', label: 'YouTube' },
                            ].map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-full border border-luxury-cream/15 flex items-center justify-center text-luxury-cream/50 hover:text-luxury-gold hover:border-luxury-gold transition-all duration-300"
                                >
                                    <Icon size={15} />
                                </a>
                            ))}
                        </div>

                        {/* Contact info */}
                        <div className="space-y-3 pt-2">
                            <a href="mailto:contact@chronocart.com" className="flex items-center gap-3 text-luxury-cream/40 hover:text-luxury-gold transition-colors">
                                <Mail size={14} />
                                <span className="font-sans text-xs">contact@chronocart.com</span>
                            </a>
                            <div className="flex items-center gap-3 text-luxury-cream/40">
                                <Phone size={14} />
                                <span className="font-sans text-xs">+1 (888) 247-6682</span>
                            </div>
                            <div className="flex items-center gap-3 text-luxury-cream/40">
                                <MapPin size={14} />
                                <span className="font-sans text-xs">Rue du Rhône 48, Genève</span>
                            </div>
                        </div>
                    </div>

                    {/* Collections */}
                    <div>
                        <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-luxury-gold mb-6 font-medium">
                            Collections
                        </h4>
                        <ul className="space-y-3">
                            {footerCollections.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="font-sans text-sm text-luxury-cream/60 hover:text-luxury-gold transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-luxury-gold mb-6 font-medium">
                            Company
                        </h4>
                        <ul className="space-y-3">
                            {footerPages.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="font-sans text-sm text-white/50 hover:text-white transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-luxury-gold mb-6 font-medium">
                            Client Services
                        </h4>
                        <ul className="space-y-3">
                            {footerSupport.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="font-sans text-sm text-luxury-cream/60 hover:text-luxury-gold transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Newsletter */}
                        <div className="mt-10">
                            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-cream/40 mb-3">
                                Newsletter
                            </p>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="flex-1 bg-luxury-cream/5 border border-luxury-cream/10 rounded-full px-4 py-2.5 font-sans text-xs text-luxury-cream placeholder:text-luxury-cream/30 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold/30 transition-all min-w-0"
                                />
                                <button className="shrink-0 bg-luxury-gold text-luxury-navy font-sans text-[10px] tracking-widest uppercase px-4 py-2.5 rounded-full hover:bg-luxury-cream transition-colors font-medium">
                                    Join
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-luxury-cream/10">
                <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="font-sans text-[11px] text-luxury-cream/40 tracking-widest">
                        © {new Date().getFullYear()} ChronoCart. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="font-sans text-[11px] text-luxury-cream/40 hover:text-luxury-gold transition-colors tracking-wider"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
