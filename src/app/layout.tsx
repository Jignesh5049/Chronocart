import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';

const cormorant = Cormorant_Garamond({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700'],
    style: ['normal', 'italic'],
    variable: '--font-cormorant',
    display: 'swap',
});

const dmSans = DM_Sans({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600'],
    variable: '--font-dm-sans',
    display: 'swap',
});

export const metadata: Metadata = {
    title: {
        default: 'ChronoCart — Haute Horlogerie',
        template: '%s | ChronoCart',
    },
    description:
        'ChronoCart: Luxury Swiss watches crafted by master watchmakers for discerning collectors. Tourbillons, perpetual calendars, and exquisite timepieces.',
    keywords: [
        'luxury watches',
        'Swiss watches',
        'haute horlogerie',
        'tourbillon',
        'perpetual calendar',
        'fine watches',
        'watch collection',
    ],
    authors: [{ name: 'ChronoCart', url: 'https://chronocart.vercel.app' }],
    creator: 'ChronoCart',
    publisher: 'ChronoCart',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://chronocart.vercel.app',
        siteName: 'ChronoCart',
        title: 'ChronoCart — Haute Horlogerie',
        description: 'Luxury Swiss watches for discerning collectors. Experience the pinnacle of watchmaking.',
        images: [
            {
                url: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1200&q=80',
                width: 1200,
                height: 630,
                alt: 'ChronoCart Luxury Watches',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'ChronoCart — Haute Horlogerie',
        description: 'Luxury Swiss watches for discerning collectors.',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
            <body className="font-sans antialiased">
                <Navbar />
                <main>{children}</main>
                <Footer />
                <CartDrawer />
            </body>
        </html>
    );
}
