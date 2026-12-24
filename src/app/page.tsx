import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import CalibreLab from '@/components/home/CalibreLab';
import BespokeAtelier from '@/components/home/BespokeAtelier';
import FeaturedCollection from '@/components/home/FeaturedCollection';
import ScrollShowcase from '@/components/home/ScrollShowcase';
import Testimonials from '@/components/home/Testimonials';

export const metadata: Metadata = {
    title: 'ChronoCart — Interactive Haute Horlogerie',
    description:
        'An interactive luxury watch portfolio featuring a live-ticking flying tourbillon with Super-LumiNova mode, synthesized escapement audio, exploded-view calibre anatomy, and a bespoke configurator.',
};

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <CalibreLab />
            <BespokeAtelier />
            <FeaturedCollection />
            <ScrollShowcase />
            <Testimonials />
        </>
    );
}
