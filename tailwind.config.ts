import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                luxury: {
                    // NEW DARK PALETTE - Premium Watch Aesthetic
                    navy: '#0f1419',
                    charcoal: '#1a1f2b',
                    slate: '#2a3142',
                    taupe: '#3d444f',
                    white: '#ffffff',
                    cream: '#f5f3f0',
                    beige: '#e8e3de',
                    gold: '#d4af37',
                    'gold-muted': '#b8956a',
                    // Legacy accent colors (reduced saturation)
                    pink: '#b8a4a3',
                    rose: '#a89894',
                    dark: '#0f1419',
                },
            },
            fontFamily: {
                serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
                sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
            },
            fontSize: {
                'display-2xl': ['7rem', { lineHeight: '1.0', letterSpacing: '-0.04em' }],
                'display-xl': ['5rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
                'display-lg': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
                'display-md': ['3rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
                'display-sm': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
            },
            spacing: {
                '18': '4.5rem',
                '22': '5.5rem',
                '26': '6.5rem',
                '30': '7.5rem',
                '34': '8.5rem',
                '38': '9.5rem',
                '42': '10.5rem',
                '46': '11.5rem',
                '50': '12.5rem',
                '54': '13.5rem',
                '58': '14.5rem',
                '62': '15.5rem',
                '66': '16.5rem',
                '70': '17.5rem',
                '128': '32rem',
                '144': '36rem',
            },
            animation: {
                'spin-slow': 'spin 12s linear infinite',
                'spin-medium': 'spin 6s linear infinite',
                float: 'float 7s ease-in-out infinite',
                'float-delay': 'float 7s ease-in-out 3.5s infinite',
                shimmer: 'shimmer 2.5s linear infinite',
                'fade-up': 'fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'fade-in': 'fadeIn 0.8s ease-out forwards',
                'scale-in': 'scaleIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'slide-in-right': 'slideInRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'slide-in-left': 'slideInLeft 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
                'rotate-slow': 'rotateSlow 20s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
                    '33%': { transform: 'translateY(-18px) rotate(1deg)' },
                    '66%': { transform: 'translateY(-8px) rotate(-0.5deg)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-500% 0' },
                    '100%': { backgroundPosition: '500% 0' },
                },
                fadeUp: {
                    from: { opacity: '0', transform: 'translateY(40px)' },
                    to: { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    from: { opacity: '0' },
                    to: { opacity: '1' },
                },
                scaleIn: {
                    from: { opacity: '0', transform: 'scale(0.92)' },
                    to: { opacity: '1', transform: 'scale(1)' },
                },
                slideInRight: {
                    from: { opacity: '0', transform: 'translateX(30px)' },
                    to: { opacity: '1', transform: 'translateX(0)' },
                },
                slideInLeft: {
                    from: { opacity: '0', transform: 'translateX(-30px)' },
                    to: { opacity: '1', transform: 'translateX(0)' },
                },
                pulseSoft: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.6' },
                },
                rotateSlow: {
                    from: { transform: 'rotate(0deg)' },
                    to: { transform: 'rotate(360deg)' },
                },
            },
            backgroundImage: {
                'gradient-luxury': 'linear-gradient(135deg, #ffffff 0%, #fff5f7 50%, #f3c7c7 100%)',
                'gradient-luxury-dark': 'linear-gradient(135deg, #1a0f0f 0%, #2d1515 100%)',
                'gradient-gold': 'linear-gradient(135deg, #f5e4aa 0%, #c9a96e 50%, #9b7540 100%)',
                'gradient-pink': 'linear-gradient(135deg, #ffb7c5 0%, #f3c7c7 100%)',
                'gradient-mint': 'linear-gradient(135deg, #d5f3d8 0%, #b8e8bd 100%)',
                'shimmer-gradient':
                    'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.6) 50%, transparent 100%)',
            },
            boxShadow: {
                luxury: '0 8px 60px rgba(26, 15, 15, 0.08)',
                'luxury-lg': '0 20px 80px rgba(26, 15, 15, 0.12)',
                'luxury-pink': '0 8px 40px rgba(255, 183, 197, 0.4)',
                'luxury-gold': '0 8px 40px rgba(201, 169, 110, 0.35)',
                glass: '0 8px 32px rgba(26, 15, 15, 0.06), inset 0 1px 0 rgba(255,255,255,0.8)',
                card: '0 4px 30px rgba(26, 15, 15, 0.06)',
                'card-hover': '0 12px 50px rgba(26, 15, 15, 0.12)',
            },
            transitionTimingFunction: {
                luxury: 'cubic-bezier(0.16, 1, 0.3, 1)',
                'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '2.5rem',
            },
        },
    },
    plugins: [],
};

export default config;
