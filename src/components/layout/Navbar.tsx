'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, User, Menu, X, Search, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { cn } from '@/lib/utils';
import BrandMark from '@/components/ui/BrandMark';

const navLinks = [
    {
        label: 'Collections',
        href: '/shop',
        children: [
            { label: 'All Watches', href: '/shop' },
            { label: "Men's Watches", href: '/shop?category=mens' },
            { label: "Women's Watches", href: '/shop?category=womens' },
            { label: 'Sport Collection', href: '/shop?category=sport' },
            { label: 'Classic Timepieces', href: '/shop?category=classic' },
            { label: 'Limited Editions', href: '/shop?category=limited' },
        ],
    },
    { label: 'Calibre Lab', href: '/#calibre' },
    { label: 'Atelier', href: '/#atelier' },
];

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const mounted = useHasMounted();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const cartCount = useCartStore((s) => s.getTotalItems());
    const wishlistCount = useWishlistStore((s) => s.items.length);
    const openCart = useCartStore((s) => s.openCart);
    const searchRef = useRef<HTMLInputElement>(null);

    const visibleCartCount = mounted ? cartCount : 0;
    const visibleWishlistCount = mounted ? wishlistCount : 0;

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (searchOpen && searchRef.current) {
            searchRef.current.focus();
        }
    }, [searchOpen]);

    useEffect(() => {
        setMobileOpen(false);
        setOpenDropdown(null);
    }, [pathname]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setSearchOpen(false);
                setMobileOpen(false);
                setOpenDropdown(null);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const query = searchQuery.trim();
        if (!query) return;
        router.push(`/shop?search=${encodeURIComponent(query)}`);
        window.dispatchEvent(new CustomEvent('chronocart:search', { detail: query }));
        setSearchOpen(false);
        setSearchQuery('');
    };

    const isDarkHeader = pathname === '/' && !scrolled;
    const textColor = isDarkHeader ? 'text-luxury-cream' : 'text-luxury-navy';
    const iconHover = isDarkHeader
        ? 'hover:bg-white/10 text-luxury-cream'
        : 'hover:bg-luxury-navy/5 text-luxury-navy';

    return (
        <>
            <header
                className={cn(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                    isDarkHeader
                        ? 'bg-transparent border-b border-white/5'
                        : 'bg-luxury-cream/95 backdrop-blur-md border-b border-luxury-beige/80 shadow-luxury'
                )}
            >
                <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                    <div className="flex items-center justify-between h-20">
                        <Link href="/" className="flex items-center gap-3 group">
                            <BrandMark handColor={isDarkHeader ? '#f7f5f0' : '#0d131a'} />
                            <span className={cn('font-serif text-lg tracking-[0.25em] uppercase transition-colors', textColor)}>
                                ChronoCart
                            </span>
                        </Link>

                        <nav aria-label="Primary" className="hidden lg:flex items-center gap-12">
                            {navLinks.map((link) => (
                                <div
                                    key={link.label}
                                    className="relative py-2"
                                    onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                                    onMouseLeave={() => setOpenDropdown(null)}
                                >
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            'flex items-center gap-1.5 font-sans text-[11px] tracking-[0.22em] uppercase transition-colors duration-200 border-b border-transparent pb-0.5',
                                            textColor,
                                            'hover:border-luxury-gold',
                                            pathname === link.href && 'border-luxury-gold'
                                        )}
                                    >
                                        {link.label}
                                        {link.children && (
                                            <ChevronDown
                                                size={12}
                                                className={cn('transition-transform duration-200', openDropdown === link.label && 'rotate-180')}
                                            />
                                        )}
                                    </Link>

                                    {link.children && (
                                        <AnimatePresence>
                                            {openDropdown === link.label && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 8 }}
                                                    transition={{ duration: 0.18 }}
                                                    className="absolute top-full left-0 pt-2 min-w-[220px]"
                                                >
                                                    <div className="bg-luxury-cream shadow-luxury-lg rounded-lg overflow-hidden border border-luxury-beige py-2">
                                                        {link.children.map((child) => (
                                                            <Link
                                                                key={child.label}
                                                                href={child.href}
                                                                onClick={() => setOpenDropdown(null)}
                                                                className="block px-5 py-2.5 font-sans text-[11px] tracking-[0.15em] uppercase text-luxury-navy/75 hover:text-luxury-gold-dark hover:bg-luxury-beige/40 transition-colors"
                                                            >
                                                                {child.label}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    )}
                                </div>
                            ))}
                        </nav>

                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => setSearchOpen(true)}
                                className={cn('w-10 h-10 rounded-full flex items-center justify-center transition-colors', iconHover)}
                                aria-label="Open search"
                            >
                                <Search size={18} />
                            </button>

                            <Link
                                href="/account?tab=wishlist"
                                className={cn('relative w-10 h-10 rounded-full flex items-center justify-center transition-colors', iconHover)}
                                aria-label="Wishlist"
                            >
                                <Heart size={18} />
                                {visibleWishlistCount > 0 && (
                                    <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-luxury-gold text-luxury-navy text-[9px] font-bold rounded-full flex items-center justify-center">
                                        {visibleWishlistCount}
                                    </span>
                                )}
                            </Link>

                            <Link
                                href="/account"
                                className={cn('hidden sm:flex w-10 h-10 rounded-full items-center justify-center transition-colors', iconHover)}
                                aria-label="Account"
                            >
                                <User size={18} />
                            </Link>

                            <button
                                type="button"
                                onClick={openCart}
                                className={cn('relative w-10 h-10 rounded-full flex items-center justify-center transition-colors', iconHover)}
                                aria-label={`Open cart (${visibleCartCount} items)`}
                            >
                                <ShoppingBag size={18} />
                                {visibleCartCount > 0 && (
                                    <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-luxury-gold text-luxury-navy text-[9px] font-bold rounded-full flex items-center justify-center">
                                        {visibleCartCount}
                                    </span>
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() => setMobileOpen((prev) => !prev)}
                                className={cn('lg:hidden w-10 h-10 rounded-full flex items-center justify-center ml-1 transition-colors', iconHover)}
                                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                                aria-expanded={mobileOpen}
                            >
                                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed inset-0 z-40 bg-luxury-navy flex flex-col lg:hidden"
                    >
                        <div className="h-20" />
                        <nav aria-label="Mobile" className="flex-1 flex flex-col justify-center px-10 py-12 space-y-8">
                            {navLinks.map((link) => (
                                <div key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="font-serif text-4xl text-luxury-cream hover:text-luxury-gold transition-colors"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                    {link.children && (
                                        <div className="mt-3 ml-1 space-y-2.5">
                                            {link.children.slice(1).map((child) => (
                                                <Link
                                                    key={child.label}
                                                    href={child.href}
                                                    className="block font-sans text-xs text-luxury-cream/65 hover:text-luxury-gold transition-colors tracking-[0.2em] uppercase"
                                                    onClick={() => setMobileOpen(false)}
                                                >
                                                    {child.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}

                            <div className="flex items-center gap-6 pt-8 border-t border-luxury-cream/15">
                                <Link
                                    href="/account"
                                    onClick={() => setMobileOpen(false)}
                                    className="font-sans text-xs text-luxury-cream/70 hover:text-luxury-gold tracking-[0.2em] uppercase transition-colors"
                                >
                                    Account
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => {
                                        openCart();
                                        setMobileOpen(false);
                                    }}
                                    className="font-sans text-xs text-luxury-cream/70 hover:text-luxury-gold tracking-[0.2em] uppercase transition-colors"
                                >
                                    Cart {visibleCartCount > 0 && `(${visibleCartCount})`}
                                </button>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {searchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-luxury-cream/95 backdrop-blur-lg flex flex-col items-center justify-center px-6"
                        onClick={(e) => e.target === e.currentTarget && setSearchOpen(false)}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Search watches"
                    >
                        <button
                            type="button"
                            onClick={() => setSearchOpen(false)}
                            aria-label="Close search"
                            className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center hover:bg-luxury-navy/5 text-luxury-navy transition-colors"
                        >
                            <X size={22} />
                        </button>

                        <form onSubmit={handleSearchSubmit} className="w-full max-w-2xl">
                            <p className="font-sans text-[11px] text-luxury-taupe tracking-[0.3em] uppercase mb-6 text-center">
                                Search Timepieces
                            </p>
                            <div className="relative">
                                <Search size={19} className="absolute left-5 top-1/2 -translate-y-1/2 text-luxury-taupe" />
                                <input
                                    ref={searchRef}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search collections or models…"
                                    className="w-full pl-14 pr-6 py-4 bg-white border border-luxury-beige font-sans text-luxury-navy text-lg placeholder:text-luxury-taupe/60 focus:outline-none focus:border-luxury-gold-dark focus:ring-1 focus:ring-luxury-gold/30 transition-all rounded-lg"
                                />
                            </div>
                            <p className="text-center mt-4 font-sans text-xs text-luxury-taupe">
                                Press Enter to search or Esc to close
                            </p>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
