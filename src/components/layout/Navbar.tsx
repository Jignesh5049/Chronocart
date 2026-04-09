'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, User, Menu, X, Search, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { cn } from '@/lib/utils';

const navLinks = [
    {
        label: 'Collections', href: '/shop', children: [
            { label: 'All Watches', href: '/shop' },
            { label: "Men's Watches", href: '/shop?category=mens' },
            { label: "Women's Watches", href: '/shop?category=womens' },
            { label: 'Sport Collection', href: '/shop?category=sport' },
            { label: 'Classic Timepieces', href: '/shop?category=classic' },
            { label: 'Limited Editions', href: '/shop?category=limited' },
        ]
    },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const cartCount = useCartStore((s) => s.getTotalItems());
    const wishlistCount = useWishlistStore((s) => s.items.length);
    const openCart = useCartStore((s) => s.openCart);
    const searchRef = useRef<HTMLInputElement>(null);

    const isHome = pathname === '/';

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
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
    }, [pathname]);

    const navBg = scrolled || !isHome
        ? 'bg-luxury-cream/95 backdrop-blur-md shadow-luxury border-b border-luxury-beige'
        : 'bg-transparent';

    const textColor = scrolled || !isHome ? 'text-luxury-dark' : 'text-white';

    return (
        <>
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
                    navBg
                )}
            >
                <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="relative w-9 h-9">
                                <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
                                    <circle cx="18" cy="18" r="15" stroke={scrolled || !isHome ? '#d4af37' : '#d4af37'} strokeWidth="1.5" />
                                    <circle cx="18" cy="18" r="10" stroke={scrolled || !isHome ? '#d4af37' : '#d4af37'} strokeWidth="1" opacity="0.5" />
                                    <line x1="18" y1="18" x2="18" y2="9" stroke={scrolled || !isHome ? '#0f1419' : 'white'} strokeWidth="1.5" strokeLinecap="round" />
                                    <line x1="18" y1="18" x2="25" y2="18" stroke={scrolled || !isHome ? '#0f1419' : 'white'} strokeWidth="1" strokeLinecap="round" />
                                    <circle cx="18" cy="18" r="1.5" fill={scrolled || !isHome ? '#d4af37' : '#d4af37'} />
                                </svg>
                            </div>
                            <span className={cn('font-serif text-lg tracking-[0.25em] uppercase transition-colors font-light', textColor)}>
                                ChronoCart
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex items-center gap-12">
                            {navLinks.map((link) => (
                                <div
                                    key={link.label}
                                    className="relative"
                                    onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                                    onMouseLeave={() => setOpenDropdown(null)}
                                >
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            'flex items-center gap-2 font-sans text-[11px] tracking-[0.25em] uppercase transition-colors duration-300 border-b-2 border-transparent',
                                            textColor,
                                            'hover:border-luxury-gold/50',
                                            pathname === link.href && 'border-luxury-gold'
                                        )}
                                    >
                                        {link.label}
                                        {link.children && (
                                            <ChevronDown
                                                size={12}
                                                className={cn('transition-transform', openDropdown === link.label && 'rotate-180')}
                                            />
                                        )}
                                    </Link>

                                    {/* Dropdown */}
                                    {link.children && (
                                        <AnimatePresence>
                                            {openDropdown === link.label && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 12 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 12 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="absolute top-full left-0 mt-6 bg-luxury-cream shadow-luxury-lg rounded-lg overflow-hidden border border-luxury-beige/50 min-w-[220px]"
                                                >
                                                    <div className="py-4">
                                                        {link.children.map((child) => (
                                                            <Link
                                                                key={child.label}
                                                                href={child.href}
                                                                className="block px-6 py-2.5 font-sans text-[11px] tracking-[0.15em] uppercase text-luxury-dark/70 hover:text-luxury-gold hover:bg-luxury-taupe/10 transition-all"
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

                        {/* Right actions */}
                        <div className="flex items-center gap-2">
                            {/* Search */}
                            <button
                                onClick={() => setSearchOpen(true)}
                                className={cn(
                                    'w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300',
                                    scrolled || !isHome
                                        ? 'hover:bg-luxury-taupe/20 text-luxury-dark'
                                        : 'hover:bg-white/10 text-white'
                                )}
                                aria-label="Search"
                            >
                                <Search size={18} />
                            </button>

                            {/* Wishlist */}
                            <Link
                                href="/account?tab=wishlist"
                                className={cn(
                                    'relative w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300',
                                    scrolled || !isHome
                                        ? 'hover:bg-luxury-taupe/20 text-luxury-dark'
                                        : 'hover:bg-white/10 text-white'
                                )}
                                aria-label="Wishlist"
                            >
                                <Heart size={18} />
                                {wishlistCount > 0 && (
                                    <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-luxury-gold text-luxury-navy text-[9px] font-bold rounded-full flex items-center justify-center">
                                        {wishlistCount}
                                    </span>
                                )}
                            </Link>

                            {/* Account */}
                            <Link
                                href="/account"
                                className={cn(
                                    'hidden sm:flex w-10 h-10 rounded-full items-center justify-center transition-colors duration-300',
                                    scrolled || !isHome
                                        ? 'hover:bg-luxury-taupe/20 text-luxury-dark'
                                        : 'hover:bg-white/10 text-white'
                                )}
                                aria-label="Account"
                            >
                                <User size={18} />
                            </Link>

                            {/* Cart */}
                            <button
                                onClick={openCart}
                                className={cn(
                                    'relative w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300',
                                    scrolled || !isHome
                                        ? 'hover:bg-luxury-taupe/20 text-luxury-dark'
                                        : 'hover:bg-white/10 text-white'
                                )}
                                aria-label="Cart"
                            >
                                <ShoppingBag size={18} />
                                {cartCount > 0 && (
                                    <motion.span
                                        key={cartCount}
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute top-1.5 right-1.5 w-4 h-4 bg-luxury-gold text-luxury-navy text-[9px] font-bold rounded-full flex items-center justify-center"
                                    >
                                        {cartCount}
                                    </motion.span>
                                )}
                            </button>

                            {/* Mobile menu button */}
                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className={cn(
                                    'lg:hidden w-10 h-10 rounded-full flex items-center justify-center ml-1 transition-colors',
                                    scrolled || !isHome
                                        ? 'hover:bg-luxury-taupe/20 text-luxury-dark'
                                        : 'hover:bg-white/10 text-white'
                                )}
                                aria-label="Toggle menu"
                            >
                                <AnimatePresence mode="wait">
                                    {mobileOpen ? (
                                        <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
                                            <X size={20} />
                                        </motion.div>
                                    ) : (
                                        <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
                                            <Menu size={20} />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed inset-0 z-40 bg-luxury-charcoal flex flex-col lg:hidden"
                    >
                        <div className="h-20" />
                        <div className="flex-1 flex flex-col justify-center px-10 py-12 space-y-8">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.label}
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                                >
                                    <Link
                                        href={link.href}
                                        className="font-serif text-4xl text-luxury-cream hover:text-luxury-gold transition-colors"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                    {link.children && (
                                        <div className="mt-3 ml-4 space-y-2">
                                            {link.children.slice(1).map((child) => (
                                                <Link
                                                    key={child.label}
                                                    href={child.href}
                                                    className="block font-sans text-sm text-luxury-cream/50 hover:text-luxury-gold transition-colors tracking-widest uppercase"
                                                    onClick={() => setMobileOpen(false)}
                                                >
                                                    {child.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="flex items-center gap-6 pt-8 border-t border-luxury-cream/10"
                            >
                                <Link href="/account" onClick={() => setMobileOpen(false)}
                                    className="font-sans text-xs text-luxury-cream/50 hover:text-luxury-gold tracking-widest uppercase transition-colors">
                                    Account
                                </Link>
                                <button
                                    onClick={() => { openCart(); setMobileOpen(false); }}
                                    className="font-sans text-xs text-luxury-cream/50 hover:text-luxury-gold tracking-widest uppercase transition-colors"
                                >
                                    Cart {cartCount > 0 && `(${cartCount})`}
                                </button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Search overlay */}
            <AnimatePresence>
                {searchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-luxury-cream/95 backdrop-blur-xl flex flex-col items-center justify-center px-6"
                        onClick={(e) => e.target === e.currentTarget && setSearchOpen(false)}
                    >
                        <button
                            onClick={() => setSearchOpen(false)}
                            className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center hover:bg-luxury-taupe/20 text-luxury-dark transition-colors"
                        >
                            <X size={22} />
                        </button>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1, duration: 0.5 }}
                            className="w-full max-w-2xl"
                        >
                            <p className="font-serif text-sm text-luxury-dark/40 tracking-[0.3em] uppercase mb-8 text-center">
                                Search watches
                            </p>
                            <div className="relative">
                                <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-luxury-dark/40" />
                                <input
                                    ref={searchRef}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && searchQuery.trim()) {
                                            window.location.href = `/shop?search=${encodeURIComponent(searchQuery.trim())}`;
                                            setSearchOpen(false);
                                        }
                                    }}
                                    placeholder="Search collections, models…"
                                    className="w-full pl-14 pr-6 py-4 bg-luxury-white border border-luxury-beige/50 font-sans text-luxury-dark text-lg placeholder:text-luxury-dark/30 focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold/30 transition-all rounded-lg"
                                />
                            </div>
                            <p className="text-center mt-4 font-sans text-xs text-luxury-dark/30 tracking-widest">
                                Press Enter to search
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
