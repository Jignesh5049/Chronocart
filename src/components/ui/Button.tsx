'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    fullWidth?: boolean;
}

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
        'bg-luxury-gold text-luxury-navy hover:bg-luxury-gold/90 active:scale-[0.98] shadow-card',
    secondary:
        'bg-luxury-charcoal text-luxury-cream hover:bg-luxury-slate active:scale-[0.98]',
    outline:
        'border border-luxury-navy/30 text-luxury-navy hover:bg-luxury-navy hover:text-luxury-cream active:scale-[0.98]',
    ghost:
        'text-luxury-navy hover:bg-luxury-navy/5 active:scale-[0.98]',
    dark:
        'bg-luxury-navy text-luxury-cream hover:bg-luxury-charcoal active:scale-[0.98] shadow-card',
};

const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'text-[10px] px-5 py-2.5 gap-1.5',
    md: 'text-[11px] px-7 py-3.5 gap-2',
    lg: 'text-[11px] px-9 py-4 gap-2.5',
};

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
    ) => (
        <button
            ref={ref}
            disabled={disabled || loading}
            className={cn(
                'inline-flex items-center justify-center rounded-full font-sans font-medium tracking-[0.2em] uppercase transition-all duration-300 ease-luxury focus:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none',
                variants[variant],
                sizes[size],
                fullWidth && 'w-full',
                className
            )}
            {...props}
        >
            {loading ? (
                <>
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    <span className="opacity-70">Loading</span>
                </>
            ) : (
                children
            )}
        </button>
    )
);

Button.displayName = 'Button';

export default Button;
