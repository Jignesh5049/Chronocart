'use client';

import Image from 'next/image';

const steps = [
    {
        step: '01',
        title: 'Design & Conception',
        description:
            'Every reference starts as hand-drawn elevations to refine case proportion, lug curvature, and dial balance before CAD modelling begins.',
        image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=600&q=80',
    },
    {
        step: '02',
        title: 'Movement Development',
        description:
            'In-house calibres are engineered from first principles, simulated for torque and isochronism, and prototyped in brass and steel.',
        image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600&q=80',
    },
    {
        step: '03',
        title: 'Case Manufacture',
        description:
            'Cases are CNC-machined from solid metal billets, then hand-finished with alternating satin brushing and mirror bevels.',
        image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80',
    },
    {
        step: '04',
        title: 'Assembly & Regulation',
        description:
            'A single watchmaker assembles and regulates each timepiece across six positions for up to three weeks prior to final inspection.',
        image: 'https://images.unsplash.com/photo-1548169874-53e85f753f1e?w=600&q=80',
    },
];

export default function CraftsmanshipSection() {
    return (
        <section className="py-24 lg:py-32 bg-luxury-cream border-b border-luxury-beige">
            <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
                <div className="text-center mb-16 lg:mb-24 space-y-4">
                    <div className="flex items-center justify-center gap-4">
                        <div className="w-10 h-px bg-luxury-gold-dark" />
                        <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold-dark font-medium">
                            The Making
                        </span>
                        <div className="w-10 h-px bg-luxury-gold-dark" />
                    </div>
                    <h2 className="font-serif text-display-md lg:text-display-lg text-luxury-navy font-light">
                        The Art of <span className="italic">Creation</span>
                    </h2>
                    <p className="font-sans text-sm text-luxury-taupe max-w-lg mx-auto leading-relaxed">
                        From initial sketch to six-position regulation—every stage inside our atelier.
                    </p>
                </div>

                <div className="space-y-20 lg:space-y-24">
                    {steps.map((step, idx) => (
                        <div
                            key={step.step}
                            className={`flex flex-col ${
                                idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
                            } gap-10 lg:gap-16 items-center`}
                        >
                            <div className="flex-1 w-full relative">
                                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-luxury border border-luxury-beige relative">
                                    <Image
                                        src={step.image}
                                        alt={step.title}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                    />
                                </div>
                                <div
                                    className={`absolute ${
                                        idx % 2 === 0 ? '-right-3 -bottom-3' : '-left-3 -bottom-3'
                                    } w-14 h-14 rounded-xl bg-luxury-navy flex items-center justify-center shadow-luxury`}
                                >
                                    <span className="font-serif text-lg text-luxury-gold">{step.step}</span>
                                </div>
                            </div>

                            <div className="flex-1 space-y-4">
                                <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-luxury-gold-dark font-medium">
                                    Step {step.step}
                                </p>
                                <h3 className="font-serif text-display-sm text-luxury-navy font-light">
                                    {step.title}
                                </h3>
                                <p className="font-sans text-base text-luxury-taupe leading-relaxed max-w-md">
                                    {step.description}
                                </p>
                                <div className="w-16 h-px bg-luxury-gold-dark/50 pt-1" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
