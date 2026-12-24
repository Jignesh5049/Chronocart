import Link from 'next/link';
import BrandMark from '@/components/ui/BrandMark';

const footerCollections = [
    { label: 'All Watches', href: '/shop' },
    { label: "Men's Collection", href: '/shop?category=mens' },
    { label: "Women's Collection", href: '/shop?category=womens' },
    { label: 'Sport Collection', href: '/shop?category=sport' },
    { label: 'Classic Timepieces', href: '/shop?category=classic' },
    { label: 'Limited Editions', href: '/shop?category=limited' },
];

const footerExperiences = [
    { label: 'Live Tourbillon Dial', href: '/' },
    { label: 'Calibre Lab (Exploded View)', href: '/#calibre' },
    { label: 'Bespoke Atelier Configurator', href: '/#atelier' },
    { label: 'Shopping Cart', href: '/cart' },
    { label: 'Wishlist', href: '/account?tab=wishlist' },
    { label: 'Demo Account', href: '/account' },
];

export default function Footer() {
    return (
        <footer className="bg-luxury-navy text-luxury-cream border-t border-luxury-slate/60">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div className="md:col-span-5 space-y-5">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <BrandMark handColor="#f7f5f0" />
                            <span className="font-serif text-lg tracking-[0.25em] uppercase">ChronoCart</span>
                        </Link>

                        <p className="font-sans text-sm text-luxury-cream/65 leading-relaxed max-w-sm">
                            An interactive concept portfolio storefront exploring mechanical watchmaking UI—live escapement timing, Web Audio sound synthesis, exploded-view engineering, and bespoke customization.
                        </p>

                        <p className="inline-block font-mono text-[10px] tracking-[0.22em] uppercase text-luxury-gold border border-luxury-gold/30 px-3 py-1.5 rounded-full">
                            Portfolio Concept · Not a Live Store
                        </p>
                    </div>

                    <div className="md:col-span-3 md:col-start-7">
                        <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-luxury-gold mb-5 font-medium">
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

                    <div className="md:col-span-3">
                        <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-luxury-gold mb-5 font-medium">
                            Interactive Lab
                        </h4>
                        <ul className="space-y-3">
                            {footerExperiences.map((item) => (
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
                </div>
            </div>

            <div className="border-t border-luxury-cream/10">
                <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="font-sans text-[11px] text-luxury-cream/50 tracking-wider">
                        © {new Date().getFullYear()} ChronoCart — Portfolio Project
                    </p>
                    <p className="font-mono text-[10px] text-luxury-cream/45 tracking-[0.2em] uppercase">
                        Next.js · TypeScript · Web Audio · Three.js
                    </p>
                </div>
            </div>
        </footer>
    );
}
