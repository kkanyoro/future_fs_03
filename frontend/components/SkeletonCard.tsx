export default function SkeletonCard() {
    return (
        <div className="bg-white rounded-edge border border-edge-base overflow-hidden">
            {/* Image Placeholder */}
            <div className="aspect-square bg-edge-base animate-pulse relative overflow-hidden">
                {/* Shimmer Effect overlay */}
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
            </div>

            {/* Info Placeholder */}
            <div className="p-5 space-y-4">
                <div className="flex justify-between items-start">
                    {/* Title bar */}
                    <div className="h-4 w-2/3 bg-edge-base animate-pulse rounded" />
                    {/* Price bar */}
                    <div className="h-4 w-1/4 bg-edge-base animate-pulse rounded" />
                </div>

                {/* Description bars */}
                <div className="space-y-2">
                    <div className="h-2 w-full bg-edge-base animate-pulse rounded" />
                    <div className="h-2 w-4/5 bg-edge-base animate-pulse rounded" />
                </div>

                {/* Button placeholder */}
                <div className="h-10 w-full bg-edge-base animate-pulse rounded-edge mt-4" />
            </div>
        </div>
    );
}