'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
    {
        id: 't1',
        author: 'Alexandre Dubois',
        role: 'Art Director, Paris',
        avatar: 'AD',
        content:
            'ChronoCart redefined my understanding of luxury. The Tourbillon Imperiale arrived in a handcrafted box and I spent an hour just admiring it before putting it on. This is what watches should feel like.',
        rating: 5,
        watch: 'Tourbillon Imperiale',
        color: 'bg-luxury-pink',
    },
    {
        id: 't2',
        author: 'Victoria Sterling',
        role: 'Private Banker, London',
        avatar: 'VS',
        content:
            'I have worn Rolex, Omega and Patek Philippe. ChronoCart stands alongside them all. The Grand Héritage has become my daily companion — elegance that never announces itself.',
        rating: 5,
        watch: 'Grand Héritage',
        color: 'bg-luxury-mint',
    },
    {
        id: 't3',
        author: 'Hiroshi Tanaka',
        role: 'Collector & Entrepreneur, Tokyo',
        avatar: 'HT',
        content:
            'When I enquired about a custom strap, ChronoCart\'s master craftsman called me personally to discuss options. That level of attention tells you everything about who they are.',
        rating: 5,
        watch: 'Skeleton Royale',
        color: 'bg-luxury-rose',
    },
    {
        id: 't4',
        author: 'Sophie Laurent',
        role: 'Creative Director, Monaco',
        avatar: 'SL',
        content:
            'The Rose Éternelle is more than a watch — it is a jewel. The diamond setting is impeccable and the blush strap matches my personal aesthetic perfectly. Absolutely magical.',
        rating: 5,
        watch: 'Rose Éternelle',
        color: 'bg-luxury-pink',
    },
];

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
                <Star
                    key={i}
                    size={14}
                    className={i < rating ? 'fill-luxury-gold text-luxury-gold' : 'text-luxury-dark/20'}
                />
            ))}
        </div>
    );
}

export default function Testimonials() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section ref={ref} className="py-28 lg:py-40 bg-white overflow-hidden">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16 lg:mb-20 space-y-4"
                >
                    <div className="flex items-center justify-center gap-4">
                        <div className="w-10 h-px bg-luxury-gold" />
                        <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-luxury-gold">
                            Collector Voices
                        </span>
                        <div className="w-10 h-px bg-luxury-gold" />
                    </div>
                    <h2 className="font-serif text-display-md lg:text-display-lg text-luxury-dark">
                        Words from Our
                        <br />
                        <span style={{ WebkitTextStroke: '1px #1a0f0f', color: 'transparent' }}>Collectors</span>
                    </h2>
                    <p className="font-sans text-sm text-luxury-dark/50 max-w-lg mx-auto leading-relaxed">
                        Our clients share the moments when a ChronoCart watch became part of their story.
                    </p>
                </motion.div>

                {/* Testimonials grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((testimonial, i) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.1 + i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className={`group p-7 rounded-3xl border border-luxury-rose/20 hover:border-luxury-pink/40 hover:shadow-card-hover transition-all duration-500 bg-white ${i === 0 ? 'lg:translate-y-6' : ''
                                } ${i === 2 ? 'lg:-translate-y-3' : ''}`}
                        >
                            {/* Avatar + stars */}
                            <div className="flex items-start justify-between mb-5">
                                <div
                                    className={`w-11 h-11 rounded-2xl ${testimonial.color} flex items-center justify-center font-sans text-xs font-bold text-luxury-dark`}
                                >
                                    {testimonial.avatar}
                                </div>
                                <StarRating rating={testimonial.rating} />
                            </div>

                            {/* Quote mark */}
                            <p className="font-serif text-5xl text-luxury-pink/30 leading-none mb-2">"</p>

                            {/* Content */}
                            <p className="font-sans text-sm text-luxury-dark/70 leading-relaxed mb-6 line-clamp-5">
                                {testimonial.content}
                            </p>

                            {/* Author */}
                            <div className="border-t border-luxury-rose/30 pt-5">
                                <p className="font-serif text-base text-luxury-dark">{testimonial.author}</p>
                                <p className="font-sans text-[11px] text-luxury-dark/40 tracking-wider mt-0.5">{testimonial.role}</p>
                                <p className="font-sans text-[10px] text-luxury-gold/70 tracking-widest uppercase mt-2">
                                    Owns: {testimonial.watch}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Trust badges */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="mt-20 flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
                >
                    {[
                        { label: 'Verified Purchases', value: '500+' },
                        { label: 'Average Rating', value: '4.9 / 5.0' },
                        { label: 'Lifetime Warranty', value: 'Included' },
                        { label: 'Free Returns', value: '30 Days' },
                    ].map(({ label, value }) => (
                        <div key={label} className="text-center">
                            <p className="font-serif text-2xl text-luxury-dark">{value}</p>
                            <p className="font-sans text-[10px] text-luxury-dark/40 tracking-widest uppercase mt-0.5">{label}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
