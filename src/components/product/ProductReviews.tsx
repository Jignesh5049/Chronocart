'use client';

import { useMemo, useState } from 'react';
import { Star, ThumbsUp, Check } from 'lucide-react';
import { Review } from '@/types';
import { formatDate } from '@/lib/utils';

interface ProductReviewsProps {
    reviews: Review[];
    rating: number;
    reviewCount: number;
}

function StarDisplay({ rating, size = 14 }: { rating: number; size?: number }) {
    return (
        <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
                <Star
                    key={i}
                    size={size}
                    className={
                        i < Math.floor(rating)
                            ? 'fill-luxury-gold text-luxury-gold'
                            : i < rating
                                ? 'fill-luxury-gold/50 text-luxury-gold/50'
                                : 'text-luxury-beige'
                    }
                />
            ))}
        </div>
    );
}

export default function ProductReviews({ reviews, rating, reviewCount }: ProductReviewsProps) {
    const [helpful, setHelpful] = useState<Record<string, boolean>>({});

    const ratingBreakdown = useMemo(() => {
        const total = reviews.length || 1;
        return [5, 4, 3, 2, 1].map((stars) => {
            const count = reviews.filter((r) => Math.round(r.rating) === stars).length;
            return { stars, percent: Math.round((count / total) * 100) };
        });
    }, [reviews]);

    return (
        <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8 bg-luxury-cream rounded-2xl border border-luxury-beige">
                <div className="flex flex-col items-center justify-center space-y-3">
                    <p className="font-serif text-6xl text-luxury-navy">{rating.toFixed(1)}</p>
                    <StarDisplay rating={rating} size={20} />
                    <p className="font-sans text-sm text-luxury-taupe">
                        Based on {reviewCount} verified reviews
                    </p>
                </div>

                <div className="space-y-2.5 flex flex-col justify-center">
                    {ratingBreakdown.map(({ stars, percent }) => (
                        <div key={stars} className="flex items-center gap-3">
                            <div className="flex items-center gap-1 w-10">
                                <span className="font-sans text-xs text-luxury-navy/75">{stars}</span>
                                <Star size={11} className="fill-luxury-gold text-luxury-gold" />
                            </div>
                            <div className="flex-1 h-2 bg-luxury-beige rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-luxury-gold rounded-full transition-all duration-500"
                                    style={{ width: `${percent}%` }}
                                />
                            </div>
                            <span className="font-sans text-xs text-luxury-taupe w-10 text-right">
                                {percent}%
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-5">
                {reviews.map((review) => (
                    <article
                        key={review.id}
                        className="p-7 bg-white rounded-2xl border border-luxury-beige hover:border-luxury-gold/60 transition-colors"
                    >
                        <div className="flex items-start justify-between gap-4 mb-4">
                            <div className="flex items-center gap-4">
                                <div className="w-11 h-11 rounded-full bg-luxury-navy text-luxury-gold flex items-center justify-center font-sans text-xs tracking-wider font-medium shrink-0">
                                    {review.author
                                        .split(' ')
                                        .map((n) => n[0])
                                        .join('')}
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="font-serif text-lg text-luxury-navy">{review.author}</p>
                                        {review.verified && (
                                            <span className="inline-flex items-center gap-1 bg-luxury-cream border border-luxury-beige text-luxury-navy font-sans text-[9px] tracking-[0.15em] uppercase px-2 py-0.5 rounded-full">
                                                <Check size={9} className="text-luxury-gold-dark" />
                                                Verified
                                            </span>
                                        )}
                                    </div>
                                    <p className="font-sans text-xs text-luxury-taupe mt-0.5">
                                        {formatDate(review.date)}
                                    </p>
                                </div>
                            </div>
                            <StarDisplay rating={review.rating} />
                        </div>

                        <h4 className="font-serif text-xl text-luxury-navy mb-2">{review.title}</h4>
                        <p className="font-sans text-sm text-luxury-navy/75 leading-relaxed">{review.content}</p>

                        <div className="flex items-center gap-3 mt-5 pt-4 border-t border-luxury-beige/70">
                            <span className="font-sans text-xs text-luxury-taupe">Helpful?</span>
                            <button
                                type="button"
                                onClick={() => setHelpful((prev) => ({ ...prev, [review.id]: !prev[review.id] }))}
                                className={`flex items-center gap-1.5 font-sans text-xs px-3 py-1.5 rounded-full border transition-colors ${
                                    helpful[review.id]
                                        ? 'bg-luxury-navy border-luxury-navy text-luxury-cream'
                                        : 'border-luxury-beige text-luxury-taupe hover:border-luxury-navy hover:text-luxury-navy'
                                }`}
                            >
                                <ThumbsUp size={11} />
                                {helpful[review.id] ? 'Marked helpful' : 'Yes'}
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
