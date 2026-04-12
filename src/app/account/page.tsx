'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useWishlistStore } from '@/store/wishlistStore';
import { products } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import { User, Package, Heart, Settings, LogIn, LogOut, ChevronRight, Calendar, CreditCard, ShieldCheck, type LucideIcon } from 'lucide-react';

type Tab = 'signin' | 'orders' | 'wishlist' | 'profile';

const tabs: { id: Tab; label: string; icon: LucideIcon }[] = [
    { id: 'signin', label: 'Sign In', icon: LogIn },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'profile', label: 'Profile', icon: Settings },
];

export default function AccountPage() {
    const [activeTab, setActiveTab] = useState<Tab>('signin');
    const [isSignedIn, setIsSignedIn] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { items: wishlistIds } = useWishlistStore();
    const wishlistProducts = useMemo(() => products.filter((p) => wishlistIds.includes(p.id)), [wishlistIds]);

    const mockOrders = [
        {
            id: 'CC-9F2A11',
            date: '2026-01-14',
            status: 'Delivered',
            total: 12400,
            item: 'Grand Heritage',
            image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&q=80',
        },
        {
            id: 'CC-8KD772',
            date: '2025-11-28',
            status: 'In Transit',
            total: 8975,
            item: 'Solar Meridian',
            image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&q=80',
        },
    ];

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

    return (
        <div className="min-h-screen bg-white">
            <div className="bg-gradient-to-br from-white via-luxury-rose/20 to-luxury-pink/10 pt-32 pb-14 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-cormorant text-5xl text-luxury-dark font-light mb-2"
                    >
                        My Account
                    </motion.h1>
                    <p className="font-dm-sans text-sm text-gray-400">
                        Manage your orders, profile, and collection preferences.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-14 grid lg:grid-cols-12 gap-10">
                <aside className="lg:col-span-3">
                    <div className="bg-gray-50 rounded-3xl p-4 sticky top-24">
                        <div className="p-4 rounded-2xl bg-white mb-4 border border-gray-100">
                            <div className="w-12 h-12 rounded-full bg-luxury-pink/20 flex items-center justify-center mb-3">
                                <User size={20} className="text-luxury-gold" />
                            </div>
                            <p className="font-cormorant text-xl text-luxury-dark">
                                {isSignedIn ? 'Jean Dupont' : 'Guest'}
                            </p>
                            <p className="font-dm-sans text-xs text-gray-400 mt-0.5">
                                {isSignedIn ? email : 'Sign in to access all features'}
                            </p>
                        </div>

                        <nav className="space-y-1.5">
                            {tabs.map(({ id, label, icon: Icon }) => (
                                <button
                                    key={id}
                                    onClick={() => setActiveTab(id)}
                                    className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl text-left transition-all ${activeTab === id
                                        ? 'bg-luxury-dark text-white'
                                        : 'text-gray-500 hover:bg-white hover:text-luxury-dark'
                                        }`}
                                >
                                    <Icon size={15} />
                                    <span className="font-dm-sans text-sm">{label}</span>
                                </button>
                            ))}
                        </nav>

                        {isSignedIn && (
                            <button
                                onClick={handleSignOut}
                                className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-gray-500 hover:text-red-500 hover:bg-white transition-colors"
                            >
                                <LogOut size={15} />
                                <span className="font-dm-sans text-sm">Sign Out</span>
                            </button>
                        )}
                    </div>
                </aside>

                <main className="lg:col-span-9">
                    <AnimatePresence mode="wait">
                        {activeTab === 'signin' && (
                            <motion.div
                                key="signin"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="max-w-xl"
                            >
                                <h2 className="font-cormorant text-3xl text-luxury-dark mb-6">
                                    {isSignedIn ? 'Account Access' : 'Sign In'}
                                </h2>

                                {isSignedIn ? (
                                    <div className="p-6 rounded-2xl bg-luxury-mint/20 border border-luxury-mint/30">
                                        <p className="font-dm-sans text-sm text-gray-600 mb-4">
                                            You are signed in as <strong>{email}</strong>.
                                        </p>
                                        <button
                                            onClick={() => setActiveTab('orders')}
                                            className="inline-flex items-center gap-2 bg-luxury-dark text-white px-6 py-3 rounded-full font-dm-sans text-xs tracking-widest uppercase"
                                        >
                                            View Orders
                                            <ChevronRight size={14} />
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSignIn} className="space-y-5">
                                        <div>
                                            <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-2">Email</label>
                                            <input
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="you@example.com"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-dm-sans text-luxury-dark focus:outline-none focus:border-luxury-pink transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block font-dm-sans text-xs uppercase tracking-wider text-gray-500 mb-2">Password</label>
                                            <input
                                                type="password"
                                                required
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="********"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-dm-sans text-luxury-dark focus:outline-none focus:border-luxury-pink transition-colors"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="inline-flex items-center gap-2.5 bg-luxury-dark text-white px-10 py-4 rounded-full font-dm-sans text-sm tracking-widest uppercase hover:bg-luxury-charcoal transition-colors"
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
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                            >
                                <h2 className="font-cormorant text-3xl text-luxury-dark mb-8">Order History</h2>
                                {!isSignedIn ? (
                                    <div className="p-6 rounded-2xl bg-luxury-rose/15 border border-luxury-rose/25">
                                        <p className="font-dm-sans text-sm text-gray-600 mb-4">Please sign in to view your order history.</p>
                                        <button
                                            onClick={() => setActiveTab('signin')}
                                            className="font-dm-sans text-sm text-luxury-gold underline underline-offset-4"
                                        >
                                            Go to Sign In
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {mockOrders.map((order) => (
                                            <div key={order.id} className="p-5 rounded-2xl border border-gray-100 hover:border-luxury-rose/40 transition-colors bg-white">
                                                <div className="flex flex-wrap items-start gap-4 justify-between">
                                                    <div className="flex gap-4">
                                                        <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-luxury-rose/10">
                                                            <Image src={order.image} alt={order.item} fill className="object-cover" />
                                                        </div>
                                                        <div>
                                                            <p className="font-cormorant text-xl text-luxury-dark">{order.item}</p>
                                                            <div className="flex items-center gap-3 mt-1 text-xs font-dm-sans text-gray-400">
                                                                <span className="inline-flex items-center gap-1"><Calendar size={12} /> {order.date}</span>
                                                                <span>#{order.id}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-cormorant text-xl text-luxury-dark">${order.total.toLocaleString()}</p>
                                                        <span className={`inline-block mt-1 px-2.5 py-1 rounded-full text-xs font-dm-sans ${order.status === 'Delivered'
                                                            ? 'bg-luxury-mint text-green-700'
                                                            : 'bg-luxury-pink/40 text-luxury-dark'
                                                            }`}>
                                                            {order.status}
                                                        </span>
                                                    </div>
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
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                            >
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="font-cormorant text-3xl text-luxury-dark">Saved Timepieces</h2>
                                    <p className="font-dm-sans text-xs uppercase tracking-wider text-gray-400">
                                        {wishlistProducts.length} item{wishlistProducts.length === 1 ? '' : 's'}
                                    </p>
                                </div>

                                {wishlistProducts.length === 0 ? (
                                    <div className="text-center py-20 bg-gray-50 rounded-3xl">
                                        <Heart size={30} className="mx-auto text-luxury-pink mb-4" />
                                        <p className="font-cormorant text-2xl text-luxury-dark mb-2">No saved pieces yet</p>
                                        <p className="font-dm-sans text-sm text-gray-400 mb-6">Add watches to your wishlist while browsing the collection.</p>
                                        <Link
                                            href="/shop"
                                            className="inline-flex items-center gap-2 bg-luxury-dark text-white px-8 py-3 rounded-full font-dm-sans text-xs uppercase tracking-widest"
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
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="max-w-3xl"
                            >
                                <h2 className="font-cormorant text-3xl text-luxury-dark mb-8">Profile & Preferences</h2>
                                {!isSignedIn ? (
                                    <div className="p-6 rounded-2xl bg-luxury-rose/15 border border-luxury-rose/25">
                                        <p className="font-dm-sans text-sm text-gray-600 mb-4">Sign in to edit your profile and communication preferences.</p>
                                        <button
                                            onClick={() => setActiveTab('signin')}
                                            className="font-dm-sans text-sm text-luxury-gold underline underline-offset-4"
                                        >
                                            Go to Sign In
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        <div className="p-6 rounded-2xl border border-gray-100 bg-white">
                                            <h3 className="font-cormorant text-xl text-luxury-dark mb-4">Personal Information</h3>
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <input defaultValue="Jean" className="px-4 py-3 rounded-xl border border-gray-200 text-sm font-dm-sans" />
                                                <input defaultValue="Dupont" className="px-4 py-3 rounded-xl border border-gray-200 text-sm font-dm-sans" />
                                                <input defaultValue={email} className="sm:col-span-2 px-4 py-3 rounded-xl border border-gray-200 text-sm font-dm-sans" />
                                            </div>
                                        </div>

                                        <div className="p-6 rounded-2xl border border-gray-100 bg-white">
                                            <h3 className="font-cormorant text-xl text-luxury-dark mb-4">Payment & Security</h3>
                                            <div className="space-y-3 text-sm font-dm-sans text-gray-600">
                                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                                    <span className="inline-flex items-center gap-2"><CreditCard size={14} /> Primary Card</span>
                                                    <span className="text-gray-400">**** 4242</span>
                                                </div>
                                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                                    <span className="inline-flex items-center gap-2"><ShieldCheck size={14} /> Two-Factor Auth</span>
                                                    <span className="text-green-600">Enabled</span>
                                                </div>
                                            </div>
                                        </div>

                                        <button className="bg-luxury-dark text-white px-10 py-4 rounded-full font-dm-sans text-sm tracking-widest uppercase hover:bg-luxury-charcoal transition-colors">
                                            Save Changes
                                        </button>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
}
