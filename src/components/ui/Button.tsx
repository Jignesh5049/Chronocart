'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold' | 'dark';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    loading?: boolean;
    fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            variant = 'primary',
            size = 'md',
            loading = false,
            fullWidth = false,
            children,
            disabled,
            ...props
        },
        ref
    ) => {
        const base =
            'relative inline-flex items-center justify-center font-sans font-medium tracking-widest uppercase transition-all duration-300 ease-luxury focus:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden select-none';

        const variants = {
            primary:
                'bg-luxury-gold text-luxury-navy hover:bg-luxury-gold/90 active:scale-[0.98] shadow-luxury font-medium',
            secondary:
                'bg-luxury-taupe text-luxury-cream hover:bg-luxury-taupe/90 active:scale-[0.98]',
            outline:
                'border border-luxury-dark text-luxury-dark hover:bg-luxury-navy hover:text-luxury-cream active:scale-[0.98] border-2',
            ghost:
                'text-luxury-dark hover:bg-luxury-navy/5 active:scale-[0.98]',
            gold:
                'bg-luxury-gold text-luxury-navy hover:bg-luxury-gold/90 active:scale-[0.98] shadow-luxury font-medium',
            dark:
                'bg-luxury-navy text-luxury-gold hover:bg-luxury-charcoal active:scale-[0.98] shadow-luxury',
        };

        const sizes = {
            sm: 'text-[10px] px-5 py-2.5 rounded-full gap-1.5',
            md: 'text-[11px] px-7 py-3.5 rounded-full gap-2',
            lg: 'text-[11px] px-9 py-4 rounded-full gap-2.5',
            xl: 'text-xs px-12 py-5 rounded-full gap-3',
        };

        return (
            <button
                ref={ref}
                disabled={disabled || loading}
                className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
                {...props}
            >
                {loading ? (
                    <>
                        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        <span className="opacity-70">Loading</span>
                    </>
                ) : (
                    <>
                        <span className="relative z-10">{children}</span>
                        <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-full" />
                    </>
                )}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
