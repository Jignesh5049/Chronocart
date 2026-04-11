'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Search, ChevronDown, X, Grid3X3, List } from 'lucide-react';
import { products } from '@/data/products';
import { Product, FilterState } from '@/types';
import ProductCard from '@/components/product/ProductCard';
import { SkeletonCard } from '@/components/ui/SkeletonCard';
import { formatPrice } from '@/lib/utils';

const categories = [
    { value: 'all', label: 'All Collections' },
    { value: 'mens', label: "Men's Watches" },
    { value: 'womens', label: "Women's Watches" },
    { value: 'sport', label: 'Sport Collection' },
    { value: 'classic', label: 'Classic Timepieces' },
    { value: 'limited', label: 'Limited Editions' },
];

const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest First' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Best Rated' },
];

function ShopContent() {
    const searchParams = useSearchParams();
    const [loading, setLoading] = useState(true);
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [gridView, setGridView] = useState<'grid' | 'list'>('grid');
    const [filter, setFilter] = useState<FilterState>({
        category: searchParams.get('category') ? [searchParams.get('category')!] : [],
        priceRange: [0, 60000],
        sortBy: 'featured',
        search: searchParams.get('search') || '',
    });

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    // Apply filters
    const filtered = products
        .filter((p) => {
            if (filter.category.length > 0 && !filter.category.includes(p.category)) return false;
            if (p.price < filter.priceRange[0] || p.price > filter.priceRange[1]) return false;
            if (
                filter.search &&
                !p.name.toLowerCase().includes(filter.search.toLowerCase()) &&
                !p.collection.toLowerCase().includes(filter.search.toLowerCase())
            )
                return false;
            return true;
        })
        .sort((a, b) => {
            switch (filter.sortBy) {
                case 'price-asc': return a.price - b.price;
                case 'price-desc': return b.price - a.price;
                case 'rating': return b.rating - a.rating;
                case 'newest': return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
                default: return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
            }
        });

    const toggleCategory = (cat: string) => {
        if (cat === 'all') {
            setFilter((f) => ({ ...f, category: [] }));
        } else {
            setFilter((f) => ({
                ...f,
                category: f.category.includes(cat)
                    ? f.category.filter((c) => c !== cat)
                    : [...f.category, cat],
            }));
        }
    };

    const activeCategory =
        filter.category.length === 0
            ? 'All Collections'
            : categories.find((c) => filter.category.includes(c.value))?.label || 'Mixed';

    return (
        <div className="min-h-screen bg-white">
            {/* Hero banner */}
            <div
                className="pt-32 pb-16 lg:pb-20 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #ffffff 0%, #fff5f7 60%, #f3c7c7 100%)' }}
            >
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-pink/10 rounded-full blur-[80px]" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-luxury-mint/15 rounded-full blur-[60px]" />
                </div>
                <div className="max-w-screen-xl mx-auto px-6 lg:px-12 relative">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-px bg-luxury-gold" />
                        <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-luxury-gold">
                            Curated Timepieces
                        </span>
                    </div>
                    <h1 className="font-serif text-display-lg lg:text-display-xl text-luxury-dark leading-tight mb-4">
                        The Collection
                    </h1>
                    <p className="font-sans text-base text-luxury-dark/55 max-w-xl leading-relaxed">
                        Discover every watch we make — from entry heirloom to grand complication. Each one
                        represents the entirety of our art.
                    </p>
                </div>
            </div>

            {/* Controls */}
            <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-luxury-rose/20 shadow-sm">
                <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        {/* Left: filter toggle + search */}
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setFiltersOpen(!filtersOpen)}
                                className={`flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] uppercase px-4 py-2.5 rounded-full border transition-all duration-300 ${filtersOpen
                                        ? 'bg-luxury-dark text-white border-luxury-dark'
                                        : 'border-luxury-rose/40 text-luxury-dark hover:border-luxury-pink'
                                    }`}
                            >
                                <SlidersHorizontal size={13} />
                                Filters
                            </button>

                            {/* Search */}
                            <div className="relative">
                                <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-dark/40" />
                                <input
                                    type="text"
                                    value={filter.search}
                                    onChange={(e) => setFilter((f) => ({ ...f, search: e.target.value }))}
                                    placeholder="Search..."
                                    className="pl-9 pr-4 py-2.5 bg-luxury-cream/50 border border-luxury-rose/30 rounded-full font-sans text-xs text-luxury-dark placeholder:text-luxury-dark/30 focus:outline-none focus:border-luxury-pink transition-all w-40 sm:w-52"
                                />
                                {filter.search && (
                                    <button
                                        onClick={() => setFilter((f) => ({ ...f, search: '' }))}
                                        className="absolute right-3 top-1/2 -translate-y-1/2"
                                    >
                                        <X size={12} className="text-luxury-dark/40" />
                                    </button>
                                )}
                            </div>

                            {/* Active category tag */}
                            {filter.category.length > 0 && (
                                <div className="flex items-center gap-1.5 bg-luxury-pink/20 text-luxury-dark px-3 py-1.5 rounded-full border border-luxury-pink/30">
                                    <span className="font-sans text-[10px] tracking-wider">
                                        {filter.category[0]}
                                    </span>
                                    <button onClick={() => setFilter((f) => ({ ...f, category: [] }))}>
                                        <X size={10} />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Right: sort + view */}
                        <div className="flex items-center gap-3">
                            <p className="font-sans text-xs text-luxury-dark/40 hidden sm:block">
                                {filtered.length} {filtered.length === 1 ? 'watch' : 'watches'}
                            </p>
                            <div className="relative">
                                <select
                                    value={filter.sortBy}
                                    onChange={(e) => setFilter((f) => ({ ...f, sortBy: e.target.value as FilterState['sortBy'] }))}
                                    className="appearance-none bg-luxury-cream/50 border border-luxury-rose/30 rounded-full font-sans text-[11px] text-luxury-dark px-4 py-2.5 pr-8 focus:outline-none focus:border-luxury-pink cursor-pointer tracking-wider"
                                >
                                    {sortOptions.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-dark/40 pointer-events-none" />
                            </div>

                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => setGridView('grid')}
                                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${gridView === 'grid'
                                            ? 'bg-luxury-dark text-white'
                                            : 'text-luxury-dark/40 hover:bg-luxury-rose/30'
                                        }`}
                                >
                                    <Grid3X3 size={14} />
                                </button>
                                <button
                                    onClick={() => setGridView('list')}
                                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${gridView === 'list'
                                            ? 'bg-luxury-dark text-white'
                                            : 'text-luxury-dark/40 hover:bg-luxury-rose/30'
                                        }`}
                                >
                                    <List size={14} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Filter panel */}
                    <AnimatePresence>
                        {filtersOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden"
                            >
                                <div className="pt-5 pb-2 border-t border-luxury-rose/20 mt-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                        {/* Categories */}
                                        <div>
                                            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-dark/40 mb-3">
                                                Collection
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {categories.map((cat) => (
                                                    <button
                                                        key={cat.value}
                                                        onClick={() => toggleCategory(cat.value)}
                                                        className={`font-sans text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full border transition-all duration-200 ${(cat.value === 'all' && filter.category.length === 0) ||
                                                                filter.category.includes(cat.value)
                                                                ? 'bg-luxury-dark text-white border-luxury-dark'
                                                                : 'border-luxury-rose/40 text-luxury-dark/60 hover:border-luxury-pink'
                                                            }`}
                                                    >
                                                        {cat.label}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Price range */}
                                        <div>
                                            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-dark/40 mb-3">
                                                Price Range: up to{' '}
                                                {formatPrice(filter.priceRange[1])}
                                            </p>
                                            <input
                                                type="range"
                                                min={0}
                                                max={60000}
                                                step={1000}
                                                value={filter.priceRange[1]}
                                                onChange={(e) =>
                                                    setFilter((f) => ({ ...f, priceRange: [0, parseInt(e.target.value)] }))
                                                }
                                                className="w-full accent-luxury-pink"
                                            />
                                            <div className="flex justify-between mt-1">
                                                <span className="font-sans text-[10px] text-luxury-dark/30">$0</span>
                                                <span className="font-sans text-[10px] text-luxury-dark/30">$60,000+</span>
                                            </div>
                                        </div>

                                        {/* Quick filters */}
                                        <div>
                                            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-dark/40 mb-3">
                                                Quick Filters
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {[
                                                    { label: 'New Arrivals', filter: () => setFilter((f) => ({ ...f, sortBy: 'newest' })) },
                                                    { label: 'Best Rated', filter: () => setFilter((f) => ({ ...f, sortBy: 'rating' })) },
                                                    { label: 'Under $15,000', filter: () => setFilter((f) => ({ ...f, priceRange: [0, 15000] })) },
                                                ].map(({ label, filter: applyFilter }) => (
                                                    <button
                                                        key={label}
                                                        onClick={applyFilter}
                                                        className="font-sans text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full border border-luxury-rose/40 text-luxury-dark/60 hover:border-luxury-pink hover:bg-luxury-pink/10 transition-all"
                                                    >
                                                        {label}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Products */}
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                        {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-24">
                        <div className="w-20 h-20 rounded-full bg-luxury-rose/20 flex items-center justify-center mx-auto mb-6">
                            <Search size={28} className="text-luxury-rose-deep" />
                        </div>
                        <p className="font-serif text-2xl text-luxury-dark">No watches found</p>
                        <p className="font-sans text-sm text-luxury-dark/50 mt-2 mb-6">
                            Try adjusting your filters or search term
                        </p>
                        <button
                            onClick={() => setFilter({ category: [], priceRange: [0, 60000], sortBy: 'featured', search: '' })}
                            className="font-sans text-sm text-luxury-pink underline"
                        >
                            Clear all filters
                        </button>
                    </div>
                ) : (
                    <motion.div
                        layout
                        className={`grid gap-6 lg:gap-8 ${gridView === 'grid'
                                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                                : 'grid-cols-1 sm:grid-cols-2'
                            }`}
                    >
                        <AnimatePresence>
                            {filtered.map((product, idx) => (
                                <motion.div
                                    key={product.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ delay: idx * 0.04, duration: 0.5 }}
                                >
                                    <ProductCard product={product} index={idx} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

export default function ShopPage() {
    return (
        <Suspense>
            <ShopContent />
        </Suspense>
    );
}
