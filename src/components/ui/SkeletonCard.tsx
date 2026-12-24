export function SkeletonCard() {
    return (
        <div className="rounded-xl overflow-hidden bg-luxury-cream border border-luxury-beige/60 animate-pulse">
            <div className="relative aspect-[3/4] bg-luxury-beige/60 overflow-hidden">
                <div className="absolute inset-0 bg-shimmer-gradient bg-[length:200%_100%] animate-shimmer" />
            </div>
            <div className="p-5 space-y-3">
                <div className="h-2.5 w-16 bg-luxury-beige rounded-full" />
                <div className="h-4 w-3/4 bg-luxury-beige rounded-full" />
                <div className="h-4 w-1/3 bg-luxury-beige/80 rounded-full" />
            </div>
        </div>
    );
}

export default SkeletonCard;
