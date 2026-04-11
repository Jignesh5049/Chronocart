'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const steps = [
    {
        step: '01',
        title: 'Design & Conception',
        description:
            'Each new model begins with hand-drawn sketches. Our designers work for months refining every proportion, every curve, every transition between surfaces.',
        image:
            'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=600&q=80',
    },
    {
        step: '02',
        title: 'Movement Development',
        description:
            'Our in-house calibres are designed from first principles. Each component is modelled in CAD, then tested in simulation before a single piece of metal is cut.',
        image:
            'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600&q=80',
    },
    {
        step: '03',
        title: 'Case Manufacture',
        description:
            'Cases are CNC-machined from solid blocks of metal, then hand-finished: each surface either mirror-polished or satin-brushed to the thousandth of a millimetre.',
        image:
            'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80',
    },
    {
        step: '04',
        title: 'Assembly & Adjustment',
        description:
            'A single Master Watchmaker assembles your entire watch by hand. Regulation takes up to three weeks — adjusting the movement in six positions until it gains or loses less than two seconds per day.',
        image:
            'https://images.unsplash.com/photo-1548169874-53e85f753f1e?w=600&q=80',
    },
];

export default function CraftsmanshipSection() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section
            ref={ref}
            className="py-28 lg:py-40 relative overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #fff5f7 40%, #f3c7c7 100%)',
            }}
        >
            {/* Decorative */}
            <div className="absolute right-0 top-0 w-1/2 h-full bg-luxury-pink/5 pointer-events-none" />

            <div className="max-w-screen-xl mx-auto px-6 lg:px-12 relative">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20 space-y-4"
                >
                    <div className="flex items-center justify-center gap-4">
                        <div className="w-10 h-px bg-luxury-gold" />
                        <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-luxury-gold">
                            The Making
                        </span>
                        <div className="w-10 h-px bg-luxury-gold" />
                    </div>
                    <h2 className="font-serif text-display-md lg:text-display-lg text-luxury-dark">
                        The Art of
                        <br />
                        <span style={{ WebkitTextStroke: '1px #1a0f0f', color: 'transparent' }}>Creation</span>
                    </h2>
                    <p className="font-sans text-sm text-luxury-dark/50 max-w-lg mx-auto leading-relaxed">
                        From concept to collector — the uncompromising journey every ChronoCart timepiece takes.
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="space-y-20 lg:space-y-28">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={step.step}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.15 + idx * 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                            className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
                                } gap-12 lg:gap-16 items-center`}
                        >
                            {/* Image */}
                            <div className="flex-1 relative">
                                <div className="aspect-[4/3] rounded-4xl overflow-hidden shadow-luxury-lg relative">
                                    <Image
                                        src={step.image}
                                        alt={step.title}
                                        fill
                                        className="object-cover transition-transform duration-700 hover:scale-105"
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/20 to-transparent" />
                                </div>

                                {/* Step number floating */}
                                <div
                                    className={`absolute ${idx % 2 === 0 ? '-right-5 -bottom-5' : '-left-5 -bottom-5'
                                        } w-16 h-16 rounded-3xl bg-luxury-dark flex items-center justify-center shadow-luxury-lg`}
                                >
                                    <span className="font-serif text-xl text-luxury-pink">{step.step}</span>
                                </div>
                            </div>

                            {/* Text */}
                            <div className="flex-1 space-y-6">
                                <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold">
                                    Step {step.step}
                                </p>
                                <h3 className="font-serif text-display-sm text-luxury-dark">{step.title}</h3>
                                <p className="font-sans text-base text-luxury-dark/60 leading-relaxed max-w-md">
                                    {step.description}
                                </p>

                                {/* Decorative line */}
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-px bg-luxury-pink" />
                                    <div className="w-4 h-4 rounded-full border-2 border-luxury-pink" />
                                    <div className="w-8 h-px bg-luxury-pink/40" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
