'use client';

import { Star } from 'lucide-react';

const testimonials = [
    {
        id: 't1',
        author: 'Alexandre Dubois',
        role: 'Art Director, Paris',
        avatar: 'AD',
        content:
            'The Tourbillon Imperiale arrived in a walnut presentation box with full chronometer documentation. The dial depth and case beveling exceeded every expectation.',
        rating: 5,
        watch: 'Tourbillon Imperiale',
    },
    {
        id: 't2',
        author: 'Victoria Sterling',
        role: 'Private Banker, London',
        avatar: 'VS',
        content:
            'I rotate between classic Swiss pieces, and the Grand Héritage has quietly become my weekday staple. Thin enough for a tailored cuff and remarkably legible.',
        rating: 5,
        watch: 'Grand Héritage',
    },
    {
        id: 't3',
        author: 'Hiroshi Tanaka',
        role: 'Collector, Tokyo',
        avatar: 'HT',
        content:
            'When I asked about a shorter strap length, the atelier responded directly with leather swatches and sizing notes. Rare attention to detail.',
        rating: 5,
        watch: 'Skeleton Royale',
    },
    {
        id: 't4',
        author: 'Sophie Laurent',
        role: 'Creative Director, Monaco',
        avatar: 'SL',
        content:
            'The Rose Éternelle balances restrained gem setting with a genuine mechanical calibre. Easily the most versatile dress watch in my collection.',
        rating: 5,
        watch: 'Rose Éternelle',
    },
];

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
                <Star
                    key={i}
                    size={13}
                    className={i < rating ? 'fill-luxury-gold text-luxury-gold' : 'text-luxury-beige'}
                />
            ))}
        </div>
    );
}

export default function Testimonials() {
    return (
        <section className="py-24 lg:py-32 bg-white">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                <div className="text-center mb-16 space-y-4">
                    <div className="flex items-center justify-center gap-4">
                        <div className="w-10 h-px bg-luxury-gold-dark" />
                        <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold-dark font-medium">
                            Collector Voices
                        </span>
                        <div className="w-10 h-px bg-luxury-gold-dark" />
                    </div>
                    <h2 className="font-serif text-display-md lg:text-display-lg text-luxury-navy font-light">
                        Words from Our <span className="italic">Collectors</span>
                    </h2>
                    <p className="font-sans text-sm text-luxury-taupe max-w-lg mx-auto leading-relaxed">
                        Notes from owners wearing ChronoCart references around the world.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((testimonial) => (
                        <article
                            key={testimonial.id}
                            className="flex flex-col justify-between p-7 rounded-2xl border border-luxury-beige bg-luxury-cream/40 hover:border-luxury-gold transition-colors"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <div className="w-10 h-10 rounded-full bg-luxury-navy text-luxury-gold flex items-center justify-center font-sans text-xs font-medium tracking-wider">
                                        {testimonial.avatar}
                                    </div>
                                    <StarRating rating={testimonial.rating} />
                                </div>
                                <p className="font-sans text-sm text-luxury-navy/80 leading-relaxed mb-6">
                                    &ldquo;{testimonial.content}&rdquo;
                                </p>
                            </div>

                            <div className="border-t border-luxury-beige pt-4">
                                <p className="font-serif text-lg text-luxury-navy">{testimonial.author}</p>
                                <p className="font-sans text-[11px] text-luxury-taupe mt-0.5">{testimonial.role}</p>
                                <p className="font-sans text-[10px] text-luxury-gold-dark tracking-[0.18em] uppercase mt-2 font-medium">
                                    {testimonial.watch}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-16 pt-12 border-t border-luxury-beige grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
                    {[
                        { label: 'Verified Purchases', value: '500+' },
                        { label: 'Average Rating', value: '4.9 / 5.0' },
                        { label: 'Lifetime Warranty', value: 'Included' },
                        { label: 'Free Returns', value: '30 Days' },
                    ].map(({ label, value }) => (
                        <div key={label}>
                            <p className="font-serif text-2xl text-luxury-navy">{value}</p>
                            <p className="font-sans text-[10px] text-luxury-taupe tracking-[0.2em] uppercase mt-1">
                                {label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
