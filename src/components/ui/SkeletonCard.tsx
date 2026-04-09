export function SkeletonCard() {
    return (
        <div className="group rounded-3xl overflow-hidden bg-white shadow-card animate-pulse">
            {/* Image skeleton */}
            <div className="aspect-[4/5] bg-gradient-to-br from-luxury-rose/40 via-luxury-pink/20 to-luxury-rose/40 relative overflow-hidden">
                <div className="absolute inset-0 bg-shimmer-gradient bg-[length:200%_100%] animate-shimmer" />
            </div>

            {/* Content skeleton */}
            <div className="p-6 space-y-3">
                <div className="h-3 w-16 bg-luxury-pink/30 rounded-full" />
                <div className="h-5 w-3/4 bg-luxury-rose/50 rounded-full" />
                <div className="h-4 w-1/2 bg-luxury-rose/30 rounded-full" />

                <div className="flex items-center justify-between pt-2">
                    <div className="h-6 w-24 bg-luxury-pink/40 rounded-full" />
                    <div className="h-8 w-8 bg-luxury-rose/30 rounded-full" />
                </div>
            </div>
        </div>
    );
}

export function SkeletonProductPage() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 animate-pulse">
            {/* Gallery skeleton */}
            <div className="space-y-4">
                <div className="aspect-square bg-gradient-to-br from-luxury-rose/40 to-luxury-pink/20 rounded-3xl overflow-hidden">
                    <div className="absolute inset-0 bg-shimmer-gradient bg-[length:200%_100%] animate-shimmer" />
                </div>
                <div className="grid grid-cols-4 gap-3">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="aspect-square bg-luxury-rose/30 rounded-2xl" />
                    ))}
                </div>
            </div>

            {/* Info skeleton */}
            <div className="space-y-6 py-8">
                <div className="h-3 w-20 bg-luxury-pink/30 rounded-full" />
                <div className="h-10 w-4/5 bg-luxury-rose/50 rounded-full" />
                <div className="h-5 w-2/3 bg-luxury-rose/30 rounded-full" />
                <div className="h-8 w-32 bg-luxury-pink/40 rounded-full" />
                <div className="space-y-2 pt-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-4 bg-luxury-rose/20 rounded-full" style={{ width: `${70 + Math.random() * 20}%` }} />
                    ))}
                </div>
                <div className="flex gap-4 pt-6">
                    <div className="h-14 flex-1 bg-luxury-pink/30 rounded-full" />
                    <div className="h-14 w-14 bg-luxury-rose/30 rounded-full" />
                </div>
            </div>
        </div>
    );
}

export default SkeletonCard;
