interface BrandMarkProps {
    handColor?: string;
    className?: string;
}

export default function BrandMark({ handColor = '#0d131a', className = 'w-9 h-9' }: BrandMarkProps) {
    return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
            <circle cx="18" cy="18" r="15" stroke="#c9a55c" strokeWidth="1.5" />
            <circle cx="18" cy="18" r="10" stroke="#c9a55c" strokeWidth="1" opacity="0.5" />
            <line x1="18" y1="18" x2="18" y2="9" stroke={handColor} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="18" y1="18" x2="25" y2="18" stroke={handColor} strokeWidth="1" strokeLinecap="round" />
            <circle cx="18" cy="18" r="1.5" fill="#c9a55c" />
        </svg>
    );
}
