'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Search, ChevronDown, X, Grid3X3, List } from 'lucide-react';
import { products } from '@/data/products';
import { FilterState } from '@/types';
import ProductCard from '@/components/product/ProductCard';
import { formatPrice } from '@/lib/utils';

const categories = [
    { value: 'all', label: 'All Collections' },
    { value: 'mens', label: "Men's Watches" },
    { value: 'womens', label: "Women's Watches" },
    { value: 'sport', label: 'Sport Collection' },
    { value: 'classic', label: 'Classic Timepieces' },
    { value: 'limited', label: 'Limited Editions' },
];

const sortOptions: { value: FilterState['sortBy']; label: string }[] = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest First' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Best Rated' },
];

function ShopContent() {
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');

    const [filtersOpen, setFiltersOpen] = useState(false);
    const [gridView, setGridView] = useState<'grid' | 'list'>('grid');
    const [filter, setFilter] = useState<FilterState>({
        category: categoryParam ? [categoryParam] : [],
        priceRange: [0, 60000],
        sortBy: 'featured',
        search: searchParam || '',
    });

    useEffect(() => {
        setFilter((prev) => ({
            ...prev,
            category: categoryParam ? [categoryParam] : [],
            search: searchParam || '',
        }));
    }, [categoryParam, searchParam]);

    useEffect(() => {
        const onGlobalSearch = (e: Event) => {
            const query = (e as CustomEvent<string>).detail;
            setFilter((prev) => ({
                ...prev,
                category: [],
                search: query,
            }));
        };
        window.addEventListener('chronocart:search', onGlobalSearch);
        return () => window.removeEventListener('chronocart:search', onGlobalSearch);
    }, []);

    const filtered = products
        .filter((p) => {
            if (filter.category.length > 0 && !filter.category.includes(p.category)) return false;
            if (p.price < filter.priceRange[0] || p.price > filter.priceRange[1]) return false;
            const query = filter.search.trim().toLowerCase();
            if (
                query &&
                !p.name.toLowerCase().includes(query) &&
                !p.collection.toLowerCase().includes(query)
            ) {
                return false;
            }
            return true;
        })
        .sort((a, b) => {
            switch (filter.sortBy) {
                case 'price-asc':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                case 'rating':
                    return b.rating - a.rating;
                case 'newest':
                    return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
                default:
                    return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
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

    const clearFilters = () =>
        setFilter({ category: [], priceRange: [0, 60000], sortBy: 'featured', search: '' });

    return (
        <div className="min-h-screen bg-white">
            <div className="pt-32 pb-14 lg:pb-16 bg-luxury-cream border-b border-luxury-beige">
                <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-px bg-luxury-gold-dark" />
                        <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold-dark font-medium">
                            Curated Timepieces
                        </span>
                    </div>
                    <h1 className="font-serif text-display-md lg:text-display-lg text-luxury-navy font-light leading-tight mb-3">
                        The Collection
                    </h1>
                    <p className="font-sans text-base text-luxury-taupe max-w-xl leading-relaxed">
                        Browse every reference—from dress classics and travel GMTs to hand-finished tourbillons.
                    </p>
                </div>
            </div>

            <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-luxury-beige">
                <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setFiltersOpen((prev) => !prev)}
                                aria-expanded={filtersOpen}
                                className={`flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] uppercase px-4 py-2.5 rounded-full border transition-colors ${
                                    filtersOpen
                                        ? 'bg-luxury-navy text-luxury-cream border-luxury-navy'
                                        : 'border-luxury-beige text-luxury-navy hover:border-luxury-gold-dark'
                                }`}
                            >
                                <SlidersHorizontal size={13} />
                                Filters
                            </button>

                            <div className="relative">
                                <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-taupe" />
                                <label htmlFor="shop-search" className="sr-only">
                                    Search watches
                                </label>
                                <input
                                    id="shop-search"
                                    type="text"
                                    value={filter.search}
                                    onChange={(e) => setFilter((f) => ({ ...f, search: e.target.value }))}
                                    placeholder="Search…"
                                    className="pl-9 pr-8 py-2.5 bg-luxury-cream border border-luxury-beige rounded-full font-sans text-xs text-luxury-navy placeholder:text-luxury-taupe/60 focus:outline-none focus:border-luxury-gold-dark transition-colors w-44 sm:w-56"
                                />
                                {filter.search && (
                                    <button
                                        type="button"
                                        onClick={() => setFilter((f) => ({ ...f, search: '' }))}
                                        aria-label="Clear search"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-taupe hover:text-luxury-navy"
                                    >
                                        <X size={12} />
                                    </button>
                                )}
                            </div>

                            {filter.category.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => toggleCategory(cat)}
                                    className="inline-flex items-center gap-1.5 bg-luxury-cream text-luxury-navy px-3 py-1.5 rounded-full border border-luxury-beige hover:border-luxury-navy transition-colors"
                                >
                                    <span className="font-sans text-[10px] tracking-[0.15em] uppercase">{cat}</span>
                                    <X size={10} />
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-3">
                            <p className="font-sans text-xs text-luxury-taupe hidden sm:block">
                                {filtered.length} {filtered.length === 1 ? 'watch' : 'watches'}
                            </p>
                            <div className="relative">
                                <label htmlFor="shop-sort" className="sr-only">
                                    Sort watches
                                </label>
                                <select
                                    id="shop-sort"
                                    value={filter.sortBy}
                                    onChange={(e) =>
                                        setFilter((f) => ({ ...f, sortBy: e.target.value as FilterState['sortBy'] }))
                                    }
                                    className="appearance-none bg-luxury-cream border border-luxury-beige rounded-full font-sans text-[11px] text-luxury-navy px-4 py-2.5 pr-8 focus:outline-none focus:border-luxury-gold-dark cursor-pointer tracking-wider"
                                >
                                    {sortOptions.map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-taupe pointer-events-none" />
                            </div>

                            <div className="flex items-center gap-1">
                                <button
                                    type="button"
                                    onClick={() => setGridView('grid')}
                                    aria-label="Grid view"
                                    aria-pressed={gridView === 'grid'}
                                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                                        gridView === 'grid'
                                            ? 'bg-luxury-navy text-luxury-cream'
                                            : 'text-luxury-taupe hover:bg-luxury-cream'
                                    }`}
                                >
                                    <Grid3X3 size={14} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setGridView('list')}
                                    aria-label="Wide card view"
                                    aria-pressed={gridView === 'list'}
                                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                                        gridView === 'list'
                                            ? 'bg-luxury-navy text-luxury-cream'
                                            : 'text-luxury-taupe hover:bg-luxury-cream'
                                    }`}
                                >
                                    <List size={14} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <AnimatePresence>
                        {filtersOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                            >
                                <div className="pt-5 pb-2 border-t border-luxury-beige mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
                                    <div>
                                        <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-luxury-taupe mb-3">
                                            Collection
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {categories.map((cat) => {
                                                const active =
                                                    (cat.value === 'all' && filter.category.length === 0) ||
                                                    filter.category.includes(cat.value);
                                                return (
                                                    <button
                                                        key={cat.value}
                                                        type="button"
                                                        onClick={() => toggleCategory(cat.value)}
                                                        className={`font-sans text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full border transition-colors ${
                                                            active
                                                                ? 'bg-luxury-navy text-luxury-cream border-luxury-navy'
                                                                : 'border-luxury-beige text-luxury-taupe hover:border-luxury-gold-dark hover:text-luxury-navy'
                                                        }`}
                                                    >
                                                        {cat.label}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="price-range"
                                            className="block font-sans text-[10px] tracking-[0.25em] uppercase text-luxury-taupe mb-3"
                                        >
                                            Max Price: {formatPrice(filter.priceRange[1])}
                                        </label>
                                        <input
                                            id="price-range"
                                            type="range"
                                            min={0}
                                            max={60000}
                                            step={1000}
                                            value={filter.priceRange[1]}
                                            onChange={(e) =>
                                                setFilter((f) => ({
                                                    ...f,
                                                    priceRange: [0, parseInt(e.target.value, 10)],
                                                }))
                                            }
                                            className="w-full accent-[#8c6d2c]"
                                        />
                                        <div className="flex justify-between mt-1 font-sans text-[10px] text-luxury-taupe">
                                            <span>$0</span>
                                            <span>$60,000+</span>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-luxury-taupe mb-3">
                                            Quick Filters
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {[
                                                { label: 'New Arrivals', action: () => setFilter((f) => ({ ...f, sortBy: 'newest' })) },
                                                { label: 'Best Rated', action: () => setFilter((f) => ({ ...f, sortBy: 'rating' })) },
                                                { label: 'Under $15,000', action: () => setFilter((f) => ({ ...f, priceRange: [0, 15000] })) },
                                                { label: 'Reset', action: clearFilters },
                                            ].map(({ label, action }) => (
                                                <button
                                                    key={label}
                                                    type="button"
                                                    onClick={action}
                                                    className="font-sans text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full border border-luxury-beige text-luxury-taupe hover:border-luxury-gold-dark hover:text-luxury-navy transition-colors"
                                                >
                                                    {label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
                {filtered.length === 0 ? (
                    <div className="text-center py-24">
                        <div className="w-16 h-16 rounded-full bg-luxury-cream border border-luxury-beige flex items-center justify-center mx-auto mb-6">
                            <Search size={24} className="text-luxury-gold-dark" />
                        </div>
                        <p className="font-serif text-2xl text-luxury-navy">No watches found</p>
                        <p className="font-sans text-sm text-luxury-taupe mt-2 mb-6">
                            Try adjusting your filters or search query.
                        </p>
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="font-sans text-xs tracking-[0.2em] uppercase text-luxury-gold-dark underline underline-offset-4 hover:text-luxury-navy transition-colors"
                        >
                            Clear all filters
                        </button>
                    </div>
                ) : (
                    <div
                        className={`grid gap-6 lg:gap-8 ${
                            gridView === 'grid'
                                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                                : 'grid-cols-1 sm:grid-cols-2'
                        }`}
                    >
                        {filtered.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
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
