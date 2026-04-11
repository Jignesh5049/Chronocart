'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const pillars = [
    {
        number: '01',
        title: 'Master Craftsmen',
        description:
            'Each watch passes through the hands of a single Master Watchmaker — a craftsman with 20+ years of experience who signs their work.',
    },
    {
        number: '02',
        title: 'Noble Materials',
        description:
            'Only Grade 5 titanium, 18k gold, sapphire crystal, and ethically-sourced alligator leather enter our workshops.',
    },
    {
        number: '03',
        title: 'In-House Movements',
        description:
            'Every calibre is developed and produced entirely within our Geneva manufacture — no compromises, no shortcuts.',
    },
    {
        number: '04',
        title: 'Timeless Guarantee',
        description:
            'A lifetime service commitment. Your ChronoCart watch will be serviced, maintained, and treasured for generations.',
    },
];

export default function BrandStory() {
    const ref = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] });
    const imageY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

    return (
        <section ref={ref} className="py-28 lg:py-40 bg-gradient-to-b from-white to-luxury-cream overflow-hidden">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                {/* Top section: text + image */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24 lg:mb-36">
                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-8"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-px bg-luxury-gold" />
                            <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-luxury-gold">
                                Our Heritage
                            </span>
                        </div>

                        <h2 className="font-serif text-display-md lg:text-display-lg text-luxury-dark leading-tight">
                            Born in
                            <br />
                            Geneva's
                            <br />
                            <span className="text-luxury-gold">Finest Ateliers</span>
                        </h2>

                        <p className="font-sans text-base text-luxury-dark/60 leading-relaxed">
                            ChronoCart was founded on a singular belief: that every person who truly values precision
                            and beauty deserves access to a timepiece that endures. Our Geneva workshop is home to
                            four Master Watchmakers and their apprentices — a living tradition that refuses to be rushed.
                        </p>

                        <p className="font-sans text-base text-luxury-dark/60 leading-relaxed">
                            We produce fewer than 200 watches per year. Not by constraint, but by design. Because at
                            ChronoCart, we will never sacrifice the quality of one watch to produce more of them.
                        </p>

                        <div className="flex items-center gap-6 pt-4">
                            <div>
                                <p className="font-serif text-4xl text-luxury-dark">200</p>
                                <p className="font-sans text-[10px] text-luxury-dark/40 tracking-widest uppercase mt-0.5">Watches per year</p>
                            </div>
                            <div className="w-px h-12 bg-luxury-rose" />
                            <div>
                                <p className="font-serif text-4xl text-luxury-dark">2024</p>
                                <p className="font-sans text-[10px] text-luxury-dark/40 tracking-widest uppercase mt-0.5">Established</p>
                            </div>
                            <div className="w-px h-12 bg-luxury-rose" />
                            <div>
                                <p className="font-serif text-4xl text-luxury-dark">4</p>
                                <p className="font-sans text-[10px] text-luxury-dark/40 tracking-widest uppercase mt-0.5">Master Watchmakers</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Image with parallax */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        ref={imageRef}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] rounded-4xl overflow-hidden shadow-luxury-lg">
                            <motion.div style={{ y: imageY }} className="absolute inset-[-10%] w-[120%] h-[120%]">
                                <Image
                                    src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80"
                                    alt="Master watchmaker at work"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </motion.div>
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/30 via-transparent to-transparent" />
                        </div>

                        {/* Floating accent */}
                        <motion.div
                            animate={{ y: [0, -12, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute -bottom-6 -left-6 bg-luxury-pink rounded-3xl p-6 shadow-luxury-pink"
                        >
                            <p className="font-serif text-5xl text-luxury-dark leading-none">∞</p>
                            <p className="font-sans text-[9px] text-luxury-dark/70 tracking-[0.3em] uppercase mt-1">Lifetime Service</p>
                        </motion.div>

                        {/* Small accent square */}
                        <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-luxury-mint/60 backdrop-blur-sm flex items-center justify-center border border-luxury-mint">
                            <p className="font-serif text-2xl text-luxury-dark/80">★</p>
                        </div>
                    </motion.div>
                </div>

                {/* Pillars of craft */}
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-center mb-14"
                    >
                        <h3 className="font-serif text-display-sm text-luxury-dark">Our Four Pillars</h3>
                        <p className="font-sans text-sm text-luxury-dark/40 mt-2 tracking-widest uppercase">The values that guide every timepiece</p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {pillars.map((pillar, i) => (
                            <motion.div
                                key={pillar.number}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.5 + i * 0.1, duration: 0.7 }}
                                className="group"
                            >
                                <div className="p-8 rounded-3xl bg-white border border-luxury-rose/30 hover:border-luxury-pink/50 hover:shadow-card-hover transition-all duration-500 h-full">
                                    <p className="font-serif text-4xl text-luxury-pink/60 mb-4 group-hover:text-luxury-pink transition-colors">
                                        {pillar.number}
                                    </p>
                                    <h4 className="font-serif text-xl text-luxury-dark mb-3">{pillar.title}</h4>
                                    <p className="font-sans text-sm text-luxury-dark/55 leading-relaxed">{pillar.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
