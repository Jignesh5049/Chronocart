'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ThumbsUp, Check } from 'lucide-react';
import { Review } from '@/types';
import { formatDate } from '@/lib/utils';

interface ProductReviewsProps {
    reviews: Review[];
    rating: number;
    reviewCount: number;
}

const ratingBreakdown = [
    { stars: 5, percent: 82 },
    { stars: 4, percent: 12 },
    { stars: 3, percent: 4 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 1 },
];

function StarDisplay({ rating, size = 14 }: { rating: number; size?: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
                <Star
                    key={i}
                    size={size}
                    className={
                        i < Math.floor(rating)
                            ? 'fill-luxury-gold text-luxury-gold'
                            : i < rating
                                ? 'fill-luxury-gold/50 text-luxury-gold/50'
                                : 'text-luxury-dark/15 fill-luxury-dark/5'
                    }
                />
            ))}
        </div>
    );
}

export default function ProductReviews({ reviews, rating, reviewCount }: ProductReviewsProps) {
    const [helpful, setHelpful] = useState<Record<string, boolean>>({});

    return (
        <div className="space-y-12">
            {/* Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8 bg-luxury-cream rounded-3xl border border-luxury-rose/20">
                {/* Average rating */}
                <div className="flex flex-col items-center justify-center space-y-3">
                    <p className="font-serif text-7xl text-luxury-dark">{rating.toFixed(1)}</p>
                    <StarDisplay rating={rating} size={20} />
                    <p className="font-sans text-sm text-luxury-dark/50">
                        Based on {reviewCount} verified reviews
                    </p>
                </div>

                {/* Breakdown */}
                <div className="space-y-2.5 flex flex-col justify-center">
                    {ratingBreakdown.map(({ stars, percent }) => (
                        <div key={stars} className="flex items-center gap-3">
                            <div className="flex items-center gap-1 w-12">
                                <span className="font-sans text-xs text-luxury-dark/60">{stars}</span>
                                <Star size={11} className="fill-luxury-gold text-luxury-gold" />
                            </div>
                            <div className="flex-1 h-2 bg-luxury-rose/30 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${percent}%` }}
                                    transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    className="h-full bg-luxury-gold rounded-full"
                                />
                            </div>
                            <span className="font-sans text-xs text-luxury-dark/40 w-10 text-right">
                                {percent}%
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Individual reviews */}
            <div className="space-y-6">
                <AnimatePresence>
                    {reviews.map((review, idx) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.08, duration: 0.6 }}
                            className="p-7 bg-white rounded-3xl border border-luxury-rose/20 hover:border-luxury-pink/30 transition-colors"
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-11 h-11 rounded-2xl bg-luxury-pink/20 flex items-center justify-center font-sans text-sm text-luxury-dark font-medium">
                                        {review.author.split(' ').map((n) => n[0]).join('')}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-serif text-base text-luxury-dark">{review.author}</p>
                                            {review.verified && (
                                                <span className="flex items-center gap-1 bg-luxury-mint text-luxury-dark font-sans text-[9px] tracking-wider uppercase px-2 py-0.5 rounded-full">
                                                    <Check size={9} />
                                                    Verified
                                                </span>
                                            )}
                                        </div>
                                        <p className="font-sans text-xs text-luxury-dark/40 mt-0.5">
                                            {formatDate(review.date)}
                                        </p>
                                    </div>
                                </div>
                                <StarDisplay rating={review.rating} />
                            </div>

                            {/* Content */}
                            <h4 className="font-serif text-lg text-luxury-dark mb-2">{review.title}</h4>
                            <p className="font-sans text-sm text-luxury-dark/65 leading-relaxed">{review.content}</p>

                            {/* Helpful */}
                            <div className="flex items-center gap-3 mt-5 pt-5 border-t border-luxury-rose/20">
                                <span className="font-sans text-xs text-luxury-dark/40">Helpful?</span>
                                <button
                                    onClick={() => setHelpful((prev) => ({ ...prev, [review.id]: !prev[review.id] }))}
                                    className={`flex items-center gap-1.5 font-sans text-xs px-3 py-1.5 rounded-full border transition-all duration-300 ${helpful[review.id]
                                            ? 'bg-luxury-pink border-luxury-pink text-luxury-dark'
                                            : 'border-luxury-rose/30 text-luxury-dark/40 hover:border-luxury-pink hover:text-luxury-dark'
                                        }`}
                                >
                                    <ThumbsUp size={11} />
                                    Yes
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
