import SkeletonCard from "@/components/SkeletonCard";

export default function CatalogLoading() {
    return (
        <div className="min-h-screen bg-white pb-20">
            {/*  Header Area */}
            <div className="bg-edge-base/30 border-b border-edge-base py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="h-3 w-24 bg-edge-base animate-pulse rounded mb-6" />
                    <div className="h-12 w-64 bg-edge-base animate-pulse rounded mb-2" />
                    <div className="h-4 w-48 bg-edge-base animate-pulse rounded mt-2" />
                </div>
            </div>

            {/* Filter Navigation */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-8 w-24 bg-edge-base animate-pulse rounded-full" />
                ))}
            </div>

            {/* The Skeleton Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {[...Array(8)].map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            </div>
        </div>
    );
}