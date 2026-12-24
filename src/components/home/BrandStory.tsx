'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

const pillars = [
    {
        number: '01',
        title: 'Master Watchmakers',
        description:
            'Each watch is assembled start-to-finish by a single watchmaker who inspects, regulates, and signs their work.',
    },
    {
        number: '02',
        title: 'Noble Materials',
        description:
            'Grade 5 titanium, 18k gold, anti-reflective sapphire crystal, and responsibly sourced leather straps.',
    },
    {
        number: '03',
        title: 'In-House Calibres',
        description:
            'Every movement is designed, machined, and finished inside our Geneva workshop with strict chronometer tolerances.',
    },
    {
        number: '04',
        title: 'Lifetime Service',
        description:
            'Every registered timepiece carries a lifetime servicing pledge so it can be maintained across generations.',
    },
];

export default function BrandStory() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section ref={ref} className="py-24 lg:py-32 bg-luxury-cream border-y border-luxury-beige">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center mb-20 lg:mb-28">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-7"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-px bg-luxury-gold-dark" />
                            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold-dark font-medium">
                                Our Heritage
                            </span>
                        </div>

                        <h2 className="font-serif text-display-md lg:text-display-lg text-luxury-navy font-light leading-tight">
                            Built in Geneva,
                            <br />
                            <span className="italic">Meant to Outlast</span>
                        </h2>

                        <p className="font-sans text-base text-luxury-taupe leading-relaxed">
                            ChronoCart began in 2009 with a single bench and a refusal to cut corners. Today our Geneva manufacture is home to four master watchmakers and their apprentices.
                        </p>

                        <p className="font-sans text-base text-luxury-taupe leading-relaxed">
                            We produce fewer than 250 watches each year—not to manufacture scarcity, but because hand-finishing a movement properly cannot be rushed.
                        </p>

                        <div className="flex flex-wrap items-center gap-8 pt-4">
                            <div>
                                <p className="font-serif text-4xl text-luxury-navy">2009</p>
                                <p className="font-sans text-[10px] text-luxury-taupe tracking-[0.2em] uppercase mt-1">
                                    Established
                                </p>
                            </div>
                            <div className="w-px h-10 bg-luxury-beige" />
                            <div>
                                <p className="font-serif text-4xl text-luxury-navy">&lt; 250</p>
                                <p className="font-sans text-[10px] text-luxury-taupe tracking-[0.2em] uppercase mt-1">
                                    Pieces / Year
                                </p>
                            </div>
                            <div className="w-px h-10 bg-luxury-beige" />
                            <div>
                                <p className="font-serif text-4xl text-luxury-navy">4</p>
                                <p className="font-sans text-[10px] text-luxury-taupe tracking-[0.2em] uppercase mt-1">
                                    Master Watchmakers
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-luxury-beige shadow-luxury-lg"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80"
                            alt="Mechanical watch detail"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                    </motion.div>
                </div>

                <div>
                    <div className="text-center mb-12">
                        <h3 className="font-serif text-display-sm text-luxury-navy font-light">Our Four Pillars</h3>
                        <p className="font-sans text-xs text-luxury-taupe mt-2 tracking-[0.25em] uppercase">
                            The standards behind every calibre
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {pillars.map((pillar) => (
                            <div
                                key={pillar.number}
                                className="p-7 rounded-2xl bg-white border border-luxury-beige hover:border-luxury-gold transition-colors"
                            >
                                <p className="font-serif text-3xl text-luxury-gold-dark mb-4">
                                    {pillar.number}
                                </p>
                                <h4 className="font-serif text-xl text-luxury-navy mb-2.5">{pillar.title}</h4>
                                <p className="font-sans text-sm text-luxury-taupe leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
