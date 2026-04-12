'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Gem, Clock, Users, ChevronRight } from 'lucide-react';

const PILLARS = [
    {
        icon: Clock,
        title: 'Master Movements',
        desc: 'Every movement is assembled by hand over weeks, with tolerances measured in microns. Our master watchmakers train for fifteen years before touching a ChronoCart calibre.',
    },
    {
        icon: Gem,
        title: 'Noble Materials',
        desc: '18-karat gold, ethically sourced diamonds, and sapphire crystals cut to optical perfection. We source only from suppliers who share our commitment to excellence.',
    },
    {
        icon: Award,
        title: 'Certified Excellence',
        desc: 'Every timepiece passes the COSC chronometer test and our own 2,000-hour endurance protocol before it earns the right to bear our name.',
    },
    {
        icon: Users,
        title: 'Intimate Atelier',
        desc: 'We produce fewer than 250 watches each year. This is not scarcity for its own sake — it is the natural limit of what four master watchmakers can create with true care.',
    },
];

const ARTISANS = [
    {
        name: 'Pierre Dubois',
        title: 'Maître Horloger · 32 years',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        quote: 'A watch is not an object. It is a conversation between the maker and time itself.',
    },
    {
        name: 'Isabelle Laurent',
        title: 'Ébauche Designer · 20 years',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
        quote: 'I draw each component by hand first. The pencil understands things the computer cannot.',
    },
    {
        name: 'Klaus Weber',
        title: 'Finishing Specialist · 25 years',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
        quote: 'The côtes de Genève on a movement are purely decorative. That is exactly why they matter.',
    },
    {
        name: 'Mei Tanaka',
        title: 'Dial Artist · 14 years',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
        quote: 'The dial is what the world sees. It must be worth a lifetime of looking.',
    },
];

const TIMELINE = [
    { year: '2009', title: 'The Workshop Opens', desc: 'Pierre Dubois founds a small atelier in the Vallée de Joux with a single bench and a dream of a different kind of watchmaking.' },
    { year: '2012', title: 'First Calibre', desc: 'ChronoCart Calibre 01 — a bespoke tourbillon movement — earns its COSC certificate and immediately attracts the attention of serious collectors.' },
    { year: '2016', title: 'Rue de la Paix', desc: 'The brand opens its first boutique on Paris\'s Rue de la Paix. The rose-and-mint interior becomes a landmark in the luxury quarter.' },
    { year: '2019', title: 'Haute Horlogerie Award', desc: 'Awarded the Prix de l\'Excellence by the Foundation de la Haute Horlogerie for the Tourbillon Imperiale collection.' },
    { year: '2024', title: 'Digital Atelier', desc: 'ChronoCart launches its digital boutique, bringing the Genève atelier experience to collectors worldwide — the beginning of a new chapter.' },
];

export default function AboutPage() {
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
    const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <div className="bg-white">
            {/* ── Hero ── */}
            <div ref={heroRef} className="relative h-screen overflow-hidden flex items-center justify-center">
                <motion.div style={{ y: heroY }} className="absolute inset-0">
                    <Image
                        src="https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=1600&q=80"
                        alt="Watchmaking atelier"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-luxury-dark/60 via-luxury-dark/40 to-white" />
                </motion.div>
                <motion.div style={{ opacity: heroOpacity }} className="relative z-10 text-center px-6 max-w-3xl mx-auto">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-luxury-pink text-sm font-dm-sans tracking-[0.3em] uppercase mb-4"
                    >
                        Haute Horlogerie · Genève
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.9 }}
                        className="font-cormorant text-6xl md:text-7xl text-white font-light leading-tight mb-6"
                    >
                        The Art of <em>Making</em> Time
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="font-dm-sans text-white/75 text-lg"
                    >
                        Since 2009, we have been making fewer than 250 timepieces each year from our atelier in the Vallée de Joux.
                    </motion.p>
                </motion.div>
            </div>

            {/* ── Manifesto ── */}
            <section className="py-28 px-6 max-w-4xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="font-cormorant text-4xl md:text-5xl text-luxury-dark font-light leading-snug mb-8"
                >
                    We believe a watch should outlast its owner — and carry their story forward.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="font-dm-sans text-gray-500 text-lg leading-relaxed"
                >
                    A ChronoCart timepiece is not sold. It is entrusted. Each one is registered to its first owner and comes
                    with a pledge: we will service it at cost, for life. We measure success not by volume, but by the number of
                    grandchildren who will one day wind their grandfather's watch.
                </motion.p>
            </section>

            {/* ── Stats ── */}
            <section className="bg-luxury-rose/20 py-16">
                <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {[
                        { value: '15+', label: 'Years of Heritage' },
                        { value: '< 250', label: 'Watches Per Year' },
                        { value: '4', label: 'Master Watchmakers' },
                        { value: '2,000h', label: 'Quality Testing Protocol' },
                    ].map(({ value, label }, i) => (
                        <motion.div
                            key={label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                        >
                            <p className="font-cormorant text-5xl text-luxury-dark mb-2">{value}</p>
                            <p className="font-dm-sans text-sm text-gray-500 uppercase tracking-wider">{label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ── Four Pillars ── */}
            <section className="py-28 px-6 max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-cormorant text-5xl text-luxury-dark text-center mb-16 font-light"
                >
                    Our Philosophy
                </motion.h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {PILLARS.map(({ icon: Icon, title, desc }, i) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-3xl border border-luxury-rose/30 bg-white hover:bg-luxury-rose/5 transition-colors"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-luxury-pink/20 flex items-center justify-center mb-5">
                                <Icon size={20} className="text-luxury-gold" />
                            </div>
                            <h3 className="font-cormorant text-2xl text-luxury-dark mb-3">{title}</h3>
                            <p className="font-dm-sans text-sm text-gray-500 leading-relaxed">{desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ── Heritage Timeline ── */}
            <section className="bg-luxury-dark py-28 px-6">
                <div className="max-w-5xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-cormorant text-5xl text-white text-center mb-16 font-light"
                    >
                        Our Story
                    </motion.h2>
                    <div className="relative">
                        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-luxury-gold/30 -translate-x-1/2" />
                        <div className="space-y-12">
                            {TIMELINE.map(({ year, title, desc }, i) => (
                                <motion.div
                                    key={year}
                                    initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className={`relative flex items-start gap-8 md:w-1/2 ${i % 2 === 0 ? 'md:ml-0 md:pr-16' : 'md:ml-auto md:pl-16'}`}
                                >
                                    <div className={`hidden md:flex absolute ${i % 2 === 0 ? 'right-0' : 'left-0'} top-1.5 w-3 h-3 rounded-full bg-luxury-gold ${i % 2 === 0 ? 'translate-x-1/2' : '-translate-x-1/2'}`} />
                                    <div className="pl-10 md:pl-0">
                                        <span className="font-dm-sans text-sm text-luxury-gold tracking-widest uppercase">{year}</span>
                                        <h3 className="font-cormorant text-xl text-white mt-1 mb-2">{title}</h3>
                                        <p className="font-dm-sans text-sm text-white/60 leading-relaxed">{desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Artisans ── */}
            <section className="py-28 px-6 max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-cormorant text-5xl text-luxury-dark text-center mb-16 font-light"
                >
                    The Makers
                </motion.h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {ARTISANS.map(({ name, title, image, quote }, i) => (
                        <motion.div
                            key={name}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group text-center"
                        >
                            <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden mb-5 ring-2 ring-luxury-rose/40 group-hover:ring-luxury-pink transition-all duration-500">
                                <Image src={image} alt={name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                            </div>
                            <h3 className="font-cormorant text-xl text-luxury-dark mb-1">{name}</h3>
                            <p className="font-dm-sans text-xs text-gray-400 uppercase tracking-wider mb-4">{title}</p>
                            <p className="font-dm-sans text-sm text-gray-500 italic leading-relaxed">"{quote}"</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="bg-gradient-to-br from-luxury-rose/30 to-luxury-pink/20 py-24 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="font-cormorant text-5xl text-luxury-dark mb-5 font-light">Begin Your Story</h2>
                    <p className="font-dm-sans text-gray-600 mb-10 max-w-xl mx-auto">
                        Browse the current collection — fewer than 50 pieces remain available this season.
                    </p>
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2.5 bg-luxury-dark text-white px-10 py-4 rounded-full font-dm-sans text-sm tracking-widest uppercase hover:bg-luxury-charcoal transition-colors"
                    >
                        Explore the Collection
                        <ChevronRight size={15} />
                    </Link>
                </motion.div>
            </section>
        </div>
    );
}
