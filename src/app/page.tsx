import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import FeaturedCollection from '@/components/home/FeaturedCollection';
import BrandStory from '@/components/home/BrandStory';
import ScrollShowcase from '@/components/home/ScrollShowcase';
import CraftsmanshipSection from '@/components/home/CraftsmanshipSection';
import Testimonials from '@/components/home/Testimonials';

export const metadata: Metadata = {
    title: 'ChronoCart — Haute Horlogerie',
    description:
        'Explore mechanical Swiss watches crafted in small batches—tourbillons, perpetual calendars, and classic dress timepieces.',
};

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <FeaturedCollection />
            <BrandStory />
            <ScrollShowcase />
            <CraftsmanshipSection />
            <Testimonials />
        </>
    );
}
