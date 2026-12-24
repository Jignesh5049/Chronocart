import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency = 'USD'): string {
    const hasCents = Math.abs(price % 1) > 1e-6;
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: hasCents ? 2 : 0,
        maximumFractionDigits: hasCents ? 2 : 0,
    }).format(price);
}

export function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

export function calculateDiscount(original: number, current: number): number {
    return Math.round(((original - current) / original) * 100);
}

export function isBespokeProduct(product: { id: string }): boolean {
    return product.id.startsWith('bespoke-');
}

export function getProductHref(product: { id: string }): string {
    return isBespokeProduct(product) ? '/#atelier' : `/product/${product.id}`;
}

export function getBespokeConfigSummary(product: {
    id: string;
    features: string[];
    tagline: string;
}): string | null {
    if (!isBespokeProduct(product)) return null;
    return product.features.length > 0 ? product.features.join(' · ') : product.tagline;
}

export const ANIMATION_VARIANTS = {
    fadeUp: {
        hidden: { opacity: 0, y: 28 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
    },
    container: {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.05,
            },
        },
    },
};
