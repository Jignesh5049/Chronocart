import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                luxury: {
                    navy: '#0d131a',
                    charcoal: '#161e27',
                    slate: '#27323f',
                    taupe: '#55606e',
                    dark: '#0d131a',
                    white: '#ffffff',
                    cream: '#f7f5f0',
                    beige: '#e6e1d8',
                    gold: '#c9a55c',
                    'gold-dark': '#8c6d2c',
                },
            },
            fontFamily: {
                serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
                sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
            },
            fontSize: {
                'display-lg': ['3.75rem', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
                'display-md': ['3rem', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
                'display-sm': ['2.25rem', { lineHeight: '1.18', letterSpacing: '-0.015em' }],
            },
            animation: {
                shimmer: 'shimmer 2.2s linear infinite',
            },
            keyframes: {
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
            },
            backgroundImage: {
                'shimmer-gradient':
                    'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.55) 50%, transparent 100%)',
            },
            boxShadow: {
                luxury: '0 8px 28px rgba(13, 19, 26, 0.08)',
                'luxury-lg': '0 20px 56px rgba(13, 19, 26, 0.14)',
                card: '0 2px 14px rgba(13, 19, 26, 0.05)',
                'card-hover': '0 14px 36px rgba(13, 19, 26, 0.1)',
            },
            transitionTimingFunction: {
                luxury: 'cubic-bezier(0.16, 1, 0.3, 1)',
            },
            borderRadius: {
                '4xl': '2rem',
            },
        },
    },
    plugins: [],
};

export default config;
