import type { Metadata } from 'next';
import LoadingScreen from '@/components/ui/LoadingScreen';
import HeroSection from '@/components/home/HeroSection';
import FeaturedCollection from '@/components/home/FeaturedCollection';
import BrandStory from '@/components/home/BrandStory';
import ScrollShowcase from '@/components/home/ScrollShowcase';
import CraftsmanshipSection from '@/components/home/CraftsmanshipSection';
import Testimonials from '@/components/home/Testimonials';

export const metadata: Metadata = {
    title: 'ChronoCart — Haute Horlogerie',
    description:
        'Discover ChronoCart\'s exceptional collection of luxury Swiss watches. Tourbillons, perpetual calendars, and masterpiece timepieces for discerning collectors.',
};

export default function HomePage() {
    return (
        <>
            <LoadingScreen />
            <HeroSection />
            <FeaturedCollection />
            <BrandStory />
            <ScrollShowcase />
            <CraftsmanshipSection />
            <Testimonials />
        </>
    );
}
