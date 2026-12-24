'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useWishlistStore } from '@/store/wishlistStore';
import { useHasMounted } from '@/hooks/useHasMounted';
import { formatPrice } from '@/lib/utils';
import { products } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import {
    User,
    Package,
    Heart,
    Settings,
    LogIn,
    LogOut,
    ChevronRight,
    Calendar,
    CreditCard,
    ShieldCheck,
    Check,
    type LucideIcon,
} from 'lucide-react';

type Tab = 'signin' | 'orders' | 'wishlist' | 'profile';

const VALID_TABS: Tab[] = ['signin', 'orders', 'wishlist', 'profile'];

const tabs: { id: Tab; label: string; icon: LucideIcon }[] = [
    { id: 'signin', label: 'Sign In', icon: LogIn },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'profile', label: 'Profile', icon: Settings },
];

const mockOrders = [
    {
        id: 'CC-9F2A11',
        date: '2026-01-14',
        status: 'Delivered',
        total: 12400,
        item: 'Grand Héritage',
        image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&q=80',
    },
    {
        id: 'CC-8KD772',
        date: '2025-11-28',
        status: 'In Transit',
        total: 8975,
        item: 'Solar Meridian Chronograph',
        image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=400&q=80',
    },
];

function AccountContent() {
    const searchParams = useSearchParams();
    const tabParam = searchParams.get('tab') as Tab | null;
    const mounted = useHasMounted();

    const [activeTab, setActiveTab] = useState<Tab>(
        tabParam && VALID_TABS.includes(tabParam) ? tabParam : 'signin'
    );
    const [isSignedIn, setIsSignedIn] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [profileSaved, setProfileSaved] = useState(false);

    useEffect(() => {
        if (tabParam && VALID_TABS.includes(tabParam)) {
            setActiveTab(tabParam);
        }
    }, [tabParam]);

    const wishlistIds = useWishlistStore((s) => s.items);
    const wishlistProducts = useMemo(
        () => (mounted ? products.filter((p) => wishlistIds.includes(p.id)) : []),
        [mounted, wishlistIds]
    );

    const handleSignIn = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) return;
        setIsSignedIn(true);
        setActiveTab('orders');
    };

    const handleSignOut = () => {
        setIsSignedIn(false);
        setEmail('');
        setPassword('');
        setActiveTab('signin');
    };

    const handleProfileSave = (e: React.FormEvent) => {
        e.preventDefault();
        setProfileSaved(true);
        setTimeout(() => setProfileSaved(false), 2500);
    };

    return (
        <div className="min-h-screen bg-white">
            <div className="bg-luxury-cream border-b border-luxury-beige pt-32 pb-12 px-6 lg:px-12">
                <div className="max-w-screen-xl mx-auto">
                    <h1 className="font-serif text-5xl text-luxury-navy font-light mb-2">My Account</h1>
                    <p className="font-sans text-sm text-luxury-taupe">
                        Manage your saved pieces, demo orders, and profile preferences.
                    </p>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-14 grid lg:grid-cols-12 gap-10">
                <aside className="lg:col-span-3">
                    <div className="bg-luxury-cream rounded-2xl border border-luxury-beige p-4 sticky top-28">
                        <div className="p-4 rounded-xl bg-white mb-4 border border-luxury-beige">
                            <div className="w-11 h-11 rounded-full bg-luxury-navy flex items-center justify-center mb-3">
                                <User size={18} className="text-luxury-gold" />
                            </div>
                            <p className="font-serif text-xl text-luxury-navy">
                                {isSignedIn ? 'Jean Dupont' : 'Guest'}
                            </p>
                            <p className="font-sans text-xs text-luxury-taupe mt-0.5 truncate">
                                {isSignedIn ? email : 'Sign in for demo order history'}
                            </p>
                        </div>

                        <nav aria-label="Account sections" className="space-y-1">
                            {tabs.map(({ id, label, icon: Icon }) => (
                                <button
                                    key={id}
                                    type="button"
                                    onClick={() => setActiveTab(id)}
                                    className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl text-left transition-colors ${
                                        activeTab === id
                                            ? 'bg-luxury-navy text-luxury-cream'
                                            : 'text-luxury-taupe hover:bg-white hover:text-luxury-navy'
                                    }`}
                                >
                                    <Icon size={15} />
                                    <span className="font-sans text-sm">{label}</span>
                                </button>
                            ))}
                        </nav>

                        {isSignedIn && (
                            <button
                                type="button"
                                onClick={handleSignOut}
                                className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-luxury-taupe hover:text-luxury-navy hover:bg-white transition-colors"
                            >
                                <LogOut size={15} />
                                <span className="font-sans text-sm">Sign Out</span>
                            </button>
                        )}
                    </div>
                </aside>

                <div className="lg:col-span-9">
                    <AnimatePresence mode="wait">
                        {activeTab === 'signin' && (
                            <motion.div
                                key="signin"
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.2 }}
                                className="max-w-xl"
                            >
                                <h2 className="font-serif text-3xl text-luxury-navy mb-6">
                                    {isSignedIn ? 'Account Access' : 'Sign In'}
                                </h2>

                                {isSignedIn ? (
                                    <div className="p-6 rounded-2xl bg-luxury-cream border border-luxury-beige">
                                        <p className="font-sans text-sm text-luxury-navy/80 mb-4">
                                            Signed in (demo session) as <strong>{email}</strong>.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setActiveTab('orders')}
                                            className="inline-flex items-center gap-2 bg-luxury-navy text-luxury-cream px-6 py-3 rounded-full font-sans text-xs tracking-[0.2em] uppercase hover:bg-luxury-charcoal transition-colors"
                                        >
                                            View Orders
                                            <ChevronRight size={14} />
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSignIn} className="space-y-5">
                                        <p className="text-xs font-sans text-luxury-taupe bg-luxury-cream border border-luxury-beige rounded-xl px-4 py-3">
                                            Frontend demo — enter any email and password to preview orders and profile tabs.
                                        </p>
                                        <div>
                                            <label htmlFor="acct-email" className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-2">
                                                Email
                                            </label>
                                            <input
                                                id="acct-email"
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="you@example.com"
                                                className="w-full px-4 py-3 rounded-xl border border-luxury-beige text-sm font-sans text-luxury-navy focus:outline-none focus:border-luxury-gold-dark transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="acct-password" className="block font-sans text-[11px] uppercase tracking-[0.15em] text-luxury-taupe mb-2">
                                                Password
                                            </label>
                                            <input
                                                id="acct-password"
                                                type="password"
                                                required
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="••••••••"
                                                className="w-full px-4 py-3 rounded-xl border border-luxury-beige text-sm font-sans text-luxury-navy focus:outline-none focus:border-luxury-gold-dark transition-colors"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="inline-flex items-center gap-2.5 bg-luxury-navy text-luxury-cream px-10 py-4 rounded-full font-sans text-xs tracking-[0.22em] uppercase hover:bg-luxury-charcoal transition-colors"
                                        >
                                            Sign In
                                            <ChevronRight size={15} />
                                        </button>
                                    </form>
                                )}
                            </motion.div>
                        )}

                        {activeTab === 'orders' && (
                            <motion.div
                                key="orders"
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.2 }}
                            >
                                <h2 className="font-serif text-3xl text-luxury-navy mb-8">Order History</h2>
                                {!isSignedIn ? (
                                    <div className="p-6 rounded-2xl bg-luxury-cream border border-luxury-beige">
                                        <p className="font-sans text-sm text-luxury-taupe mb-4">
                                            Sign in to preview your sample order history.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setActiveTab('signin')}
                                            className="font-sans text-xs tracking-[0.18em] uppercase text-luxury-gold-dark underline underline-offset-4 hover:text-luxury-navy"
                                        >
                                            Go to Sign In
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {mockOrders.map((order) => (
                                            <div
                                                key={order.id}
                                                className="p-5 rounded-2xl border border-luxury-beige hover:border-luxury-gold transition-colors bg-white flex flex-wrap items-center gap-4 justify-between"
                                            >
                                                <div className="flex gap-4 items-center">
                                                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-luxury-cream shrink-0">
                                                        <Image src={order.image} alt={order.item} fill className="object-cover" sizes="64px" />
                                                    </div>
                                                    <div>
                                                        <p className="font-serif text-xl text-luxury-navy">{order.item}</p>
                                                        <div className="flex items-center gap-3 mt-1 text-xs font-sans text-luxury-taupe">
                                                            <span className="inline-flex items-center gap-1">
                                                                <Calendar size={12} /> {order.date}
                                                            </span>
                                                            <span>#{order.id}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-serif text-xl text-luxury-navy">
                                                        {formatPrice(order.total)}
                                                    </p>
                                                    <span
                                                        className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-sans ${
                                                            order.status === 'Delivered'
                                                                ? 'bg-luxury-navy text-luxury-gold'
                                                                : 'bg-luxury-cream border border-luxury-beige text-luxury-navy'
                                                        }`}
                                                    >
                                                        {order.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {activeTab === 'wishlist' && (
                            <motion.div
                                key="wishlist"
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="font-serif text-3xl text-luxury-navy">Saved Timepieces</h2>
                                    <p className="font-sans text-xs uppercase tracking-[0.2em] text-luxury-taupe">
                                        {wishlistProducts.length} item{wishlistProducts.length === 1 ? '' : 's'}
                                    </p>
                                </div>

                                {wishlistProducts.length === 0 ? (
                                    <div className="text-center py-20 bg-luxury-cream border border-luxury-beige rounded-2xl">
                                        <Heart size={28} className="mx-auto text-luxury-gold-dark mb-4" />
                                        <p className="font-serif text-2xl text-luxury-navy mb-2">No saved pieces yet</p>
                                        <p className="font-sans text-sm text-luxury-taupe mb-6">
                                            Tap the heart icon on any watch to save it here.
                                        </p>
                                        <Link
                                            href="/shop"
                                            className="inline-flex items-center gap-2 bg-luxury-navy text-luxury-cream px-8 py-3.5 rounded-full font-sans text-xs uppercase tracking-[0.2em] hover:bg-luxury-charcoal transition-colors"
                                        >
                                            Explore Shop
                                            <ChevronRight size={14} />
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {wishlistProducts.map((p) => (
                                            <ProductCard key={p.id} product={p} />
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {activeTab === 'profile' && (
                            <motion.div
                                key="profile"
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.2 }}
                                className="max-w-3xl"
                            >
                                <h2 className="font-serif text-3xl text-luxury-navy mb-8">Profile & Preferences</h2>
                                {!isSignedIn ? (
                                    <div className="p-6 rounded-2xl bg-luxury-cream border border-luxury-beige">
                                        <p className="font-sans text-sm text-luxury-taupe mb-4">
                                            Sign in to edit your profile and preferences.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setActiveTab('signin')}
                                            className="font-sans text-xs tracking-[0.18em] uppercase text-luxury-gold-dark underline underline-offset-4 hover:text-luxury-navy"
                                        >
                                            Go to Sign In
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleProfileSave} className="space-y-6">
                                        <div className="p-6 rounded-2xl border border-luxury-beige bg-white">
                                            <h3 className="font-serif text-xl text-luxury-navy mb-4">Personal Information</h3>
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <input
                                                    defaultValue="Jean"
                                                    aria-label="First name"
                                                    className="px-4 py-3 rounded-xl border border-luxury-beige text-sm font-sans text-luxury-navy focus:outline-none focus:border-luxury-gold-dark"
                                                />
                                                <input
                                                    defaultValue="Dupont"
                                                    aria-label="Last name"
                                                    className="px-4 py-3 rounded-xl border border-luxury-beige text-sm font-sans text-luxury-navy focus:outline-none focus:border-luxury-gold-dark"
                                                />
                                                <input
                                                    defaultValue={email}
                                                    aria-label="Email"
                                                    className="sm:col-span-2 px-4 py-3 rounded-xl border border-luxury-beige text-sm font-sans text-luxury-navy focus:outline-none focus:border-luxury-gold-dark"
                                                />
                                            </div>
                                        </div>

                                        <div className="p-6 rounded-2xl border border-luxury-beige bg-white">
                                            <h3 className="font-serif text-xl text-luxury-navy mb-4">Payment & Security</h3>
                                            <div className="space-y-3 text-sm font-sans text-luxury-navy/80">
                                                <div className="flex items-center justify-between p-3 bg-luxury-cream rounded-xl">
                                                    <span className="inline-flex items-center gap-2">
                                                        <CreditCard size={14} className="text-luxury-gold-dark" /> Primary Card
                                                    </span>
                                                    <span className="text-luxury-taupe">•••• 4242</span>
                                                </div>
                                                <div className="flex items-center justify-between p-3 bg-luxury-cream rounded-xl">
                                                    <span className="inline-flex items-center gap-2">
                                                        <ShieldCheck size={14} className="text-luxury-gold-dark" /> Two-Factor Auth
                                                    </span>
                                                    <span className="text-luxury-navy font-medium">Demo Enabled</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <button
                                                type="submit"
                                                className="bg-luxury-navy text-luxury-cream px-10 py-4 rounded-full font-sans text-xs tracking-[0.22em] uppercase hover:bg-luxury-charcoal transition-colors"
                                            >
                                                Save Changes
                                            </button>
                                            {profileSaved && (
                                                <span className="inline-flex items-center gap-1.5 font-sans text-xs text-luxury-gold-dark font-medium">
                                                    <Check size={14} /> Saved (demo)
                                                </span>
                                            )}
                                        </div>
                                    </form>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

export default function AccountPage() {
    return (
        <Suspense>
            <AccountContent />
        </Suspense>
    );
}
