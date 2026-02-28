import ProductCard from "@/components/ProductCard";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import EmptyState from "@/components/EmptyState";

async function getAllProducts() {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    try {
        const res = await fetch(`${baseUrl}/products`, { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to fetch catalog');
        return res.json();
    } catch (error) {
        console.error("Catalog API Error:", error);
        return [];
    }
}

export default async function CatalogPage({
    searchParams,
}: {
    searchParams: { type?: string; search?: string };
}) {
    const allProducts = await getAllProducts();
    const params = await searchParams;
    const selectedType = params.type;
    const searchQuery = params.search?.toLowerCase() || '';

    const filteredProducts = allProducts.filter((p: any) => {
        const matchesType = selectedType ? p.type === selectedType : true;
        const matchesSearch = searchQuery
            ? p.name.toLowerCase().includes(searchQuery) ||
            p.description?.toLowerCase().includes(searchQuery)
            : true;
        return matchesType && matchesSearch;
    });

    return (
        <div key={`${selectedType}-${searchQuery}`} className="min-h-screen bg-white pb-20">
            {/* Header Area */}
            <div className="bg-edge-base/30 border-b border-edge-base py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-edge-charcoal/50 hover:text-edge-primary transition-colors mb-6">
                        <ArrowLeft size={14} /> Back to Home
                    </Link>
                    <h1 className="font-heading text-4xl md:text-5xl font-black text-edge-charcoal uppercase italic">
                        {selectedType ? `${selectedType}s` : "All Collections"}
                    </h1>
                </div>
            </div>

            {/* Filter Navigation */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
                {['All', 'Sneaker', 'Formal'].map((type) => (
                    <Link
                        key={type}
                        href={type === 'All' ? '/catalog' : `/catalog?type=${type}`}
                        className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${(type === 'All' && !selectedType) || selectedType === type
                                ? 'bg-edge-charcoal text-white border-edge-charcoal'
                                : 'bg-white text-edge-charcoal border-edge-base hover:border-edge-primary'
                            }`}
                    >
                        {type}
                    </Link>
                ))}
            </div>

            {/* Search Query Display */}
            {searchQuery && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
                    <p className="text-xs font-bold text-edge-charcoal/40 uppercase tracking-widest">
                        Results for: <span className="text-edge-charcoal">"{searchQuery}"</span>
                    </p>
                </div>
            )}

            {/* Product Grid - Fixed 2 Columns on Mobile */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-8 sm:gap-y-12">
                        {filteredProducts.map((shoe: any) => (
                            <ProductCard key={shoe.id} product={shoe} />
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        title="No styles matched"
                        subtitle="Try adjusting your filters."
                    />
                )}
            </div>
        </div>
    );
}