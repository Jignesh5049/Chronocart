'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Award, Gem, Clock, Users, ChevronRight } from 'lucide-react';

const PILLARS = [
    {
        icon: Clock,
        title: 'Master Movements',
        desc: 'Every movement is assembled by hand over weeks, with tight tolerances regulated across six positions.',
    },
    {
        icon: Gem,
        title: 'Noble Materials',
        desc: '18-karat gold, Grade 5 titanium, sapphire crystals, and responsibly sourced leather straps.',
    },
    {
        icon: Award,
        title: 'Certified Accuracy',
        desc: 'Every timepiece clears chronometer testing and an internal endurance protocol prior to dispatch.',
    },
    {
        icon: Users,
        title: 'Intimate Atelier',
        desc: 'Fewer than 250 watches leave our workshop each year—the natural pace of four master watchmakers.',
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
    {
        year: '2009',
        title: 'The Workshop Opens',
        desc: 'Pierre Dubois opens a small atelier in the Vallée de Joux with a single bench and a focus on traditional hand-finishing.',
    },
    {
        year: '2012',
        title: 'First Calibre',
        desc: 'ChronoCart Calibre CC-T01—a bespoke flying tourbillon movement—earns chronometer certification.',
    },
    {
        year: '2016',
        title: 'Rue de la Paix',
        desc: 'The first salon opens on Paris’s Rue de la Paix, designed in warm stone, walnut, and brushed brass.',
    },
    {
        year: '2019',
        title: 'Haute Horlogerie Recognition',
        desc: 'The Tourbillon Imperiale collection is honored for independent mechanical craftsmanship.',
    },
    {
        year: '2024',
        title: 'Digital Atelier',
        desc: 'ChronoCart launches its online boutique to connect collectors directly with the Geneva manufacture.',
    },
];

export default function AboutPage() {
    return (
        <div className="bg-white">
            <section className="relative h-[80vh] min-h-[540px] flex items-center justify-center overflow-hidden bg-luxury-navy">
                <Image
                    src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1600&q=80"
                    alt="ChronoCart watchmaking"
                    fill
                    className="object-cover opacity-45"
                    priority
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-luxury-navy/70 via-luxury-navy/45 to-luxury-navy/85" />
                <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
                    <p className="text-luxury-gold text-xs font-sans tracking-[0.35em] uppercase mb-4">
                        Haute Horlogerie · Genève
                    </p>
                    <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl text-luxury-cream font-light leading-tight mb-6">
                        The Art of <em className="italic">Making</em> Time
                    </h1>
                    <p className="font-sans text-luxury-cream/80 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
                        Since 2009, we have built fewer than 250 mechanical timepieces each year from our Geneva atelier.
                    </p>
                </div>
            </section>

            <section className="py-24 px-6 max-w-4xl mx-auto text-center">
                <h2 className="font-serif text-4xl md:text-5xl text-luxury-navy font-light leading-snug mb-6">
                    We believe a watch should outlast its owner—and carry their story forward.
                </h2>
                <p className="font-sans text-luxury-taupe text-base sm:text-lg leading-relaxed">
                    Each ChronoCart reference is registered to its first owner and backed by a lifetime servicing commitment. We measure progress not by volume, but by how reliably our calibres run decades later.
                </p>
            </section>

            <section className="bg-luxury-cream border-y border-luxury-beige py-14">
                <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {[
                        { value: '15+', label: 'Years of Heritage' },
                        { value: '< 250', label: 'Watches Per Year' },
                        { value: '4', label: 'Master Watchmakers' },
                        { value: '2,000h', label: 'Testing Protocol' },
                    ].map(({ value, label }) => (
                        <div key={label}>
                            <p className="font-serif text-5xl text-luxury-navy mb-2">{value}</p>
                            <p className="font-sans text-xs text-luxury-taupe uppercase tracking-[0.18em]">{label}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section id="craftsmanship" className="py-24 px-6 lg:px-12 max-w-6xl mx-auto scroll-mt-24">
                <h2 className="font-serif text-5xl text-luxury-navy text-center mb-14 font-light">
                    Our Philosophy
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    {PILLARS.map(({ icon: Icon, title, desc }) => (
                        <div
                            key={title}
                            className="p-8 rounded-2xl border border-luxury-beige bg-white hover:border-luxury-gold transition-colors"
                        >
                            <div className="w-11 h-11 rounded-xl bg-luxury-cream border border-luxury-beige flex items-center justify-center mb-5">
                                <Icon size={20} className="text-luxury-gold-dark" />
                            </div>
                            <h3 className="font-serif text-2xl text-luxury-navy mb-2.5">{title}</h3>
                            <p className="font-sans text-sm text-luxury-taupe leading-relaxed">{desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section id="heritage" className="bg-luxury-navy py-24 px-6 lg:px-12 scroll-mt-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className="font-serif text-5xl text-luxury-cream text-center mb-16 font-light">
                        Our Story
                    </h2>
                    <div className="relative">
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-luxury-gold/35 md:-translate-x-1/2" />
                        <div className="space-y-12">
                            {TIMELINE.map(({ year, title, desc }, i) => (
                                <div
                                    key={year}
                                    className={`relative flex items-start md:w-1/2 ${
                                        i % 2 === 0 ? 'md:pr-14' : 'md:ml-auto md:pl-14'
                                    }`}
                                >
                                    <div
                                        className={`absolute left-4 md:left-auto ${
                                            i % 2 === 0 ? 'md:right-0 md:translate-x-1/2' : 'md:left-0 md:-translate-x-1/2'
                                        } top-1.5 w-3 h-3 rounded-full bg-luxury-gold -translate-x-1/2 md:translate-x-0`}
                                    />
                                    <div className="pl-12 md:pl-0">
                                        <span className="font-sans text-xs text-luxury-gold tracking-[0.25em] uppercase">
                                            {year}
                                        </span>
                                        <h3 className="font-serif text-2xl text-luxury-cream mt-1 mb-2">{title}</h3>
                                        <p className="font-sans text-sm text-luxury-cream/70 leading-relaxed">{desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 px-6 lg:px-12 max-w-6xl mx-auto">
                <h2 className="font-serif text-5xl text-luxury-navy text-center mb-14 font-light">
                    The Makers
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {ARTISANS.map(({ name, title, image, quote }) => (
                        <div key={name} className="group text-center">
                            <div className="relative w-36 h-36 mx-auto rounded-full overflow-hidden mb-5 ring-2 ring-luxury-beige group-hover:ring-luxury-gold transition-all duration-300">
                                <Image
                                    src={image}
                                    alt={name}
                                    fill
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    sizes="144px"
                                />
                            </div>
                            <h3 className="font-serif text-xl text-luxury-navy mb-1">{name}</h3>
                            <p className="font-sans text-[11px] text-luxury-taupe uppercase tracking-[0.15em] mb-3">
                                {title}
                            </p>
                            <p className="font-sans text-sm text-luxury-taupe italic leading-relaxed">
                                &ldquo;{quote}&rdquo;
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-luxury-cream border-t border-luxury-beige py-24 px-6 text-center">
                <h2 className="font-serif text-5xl text-luxury-navy mb-4 font-light">Begin Your Story</h2>
                <p className="font-sans text-luxury-taupe mb-8 max-w-xl mx-auto text-sm sm:text-base">
                    Browse the current collection and inspect each calibre in detail.
                </p>
                <Link
                    href="/shop"
                    className="inline-flex items-center gap-2.5 bg-luxury-navy text-luxury-cream px-10 py-4 rounded-full font-sans text-xs tracking-[0.22em] uppercase hover:bg-luxury-charcoal transition-colors"
                >
                    Explore the Collection
                    <ChevronRight size={15} />
                </Link>
            </section>
        </div>
    );
}
