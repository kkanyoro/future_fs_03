import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import ProductDetail from "@/components/ProductDetail";

async function getProduct(id: string) {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    try {
        const res = await fetch(`${baseUrl}/products/${id}`, {
            cache: "no-store",
        });
        if (!res.ok) return null;
        return res.json();
    } catch (error) {
        return null;
    }
}

export default async function ProductPage({ params }: { params: { id: string } }) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6">
                <h1 className="text-2xl font-black uppercase italic">Item Not Found</h1>
                <Link href="/catalog" className="btn-primary mt-4">Back to Catalog</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                {/* Navigation */}
                <Link href="/catalog" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-edge-charcoal/50 hover:text-edge-primary transition-colors mb-10">
                    <ArrowLeft size={14} /> Back to Collection
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Image Gallery Section */}
                    <div className="space-y-4">
                        <div className="relative aspect-square bg-edge-base rounded-edge overflow-hidden border border-edge-base shadow-inner">
                            <Image
                                src={product.image_url || "/edgewalk.png"}
                                alt={product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="aspect-square bg-edge-base rounded-edge border border-edge-base opacity-50 cursor-not-allowed" />
                            ))}
                        </div>
                    </div>

                    {/* Product Info Section */}
                    <div className="flex flex-col">
                        <span className={`w-fit px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-white mb-4 ${product.type === "Sneaker" ? "bg-edge-primary" : "bg-edge-secondary"
                            }`}>
                            {product.type}
                        </span>

                        <h1 className="font-heading text-4xl md:text-5xl font-black text-edge-charcoal leading-tight mb-2">
                            {product.name}
                        </h1>

                        <p className="text-2xl font-black text-edge-primary mb-8">
                            KES {Number(product.price).toLocaleString()}
                        </p>

                        <div className="prose prose-sm text-edge-charcoal/70 mb-10">
                            <p>{product.description || "Designed for the modern pace. This pair blends high-performance materials with a refined aesthetic, perfect for transitioning from campus to the boardroom."}</p>
                        </div>

                        {/* Size Selector & Add to Cart */}
                        <ProductDetail product={product} />

                        {/* Trust Badges */}
                        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-edge-base">
                            <div className="flex items-center gap-3">
                                <Truck className="text-edge-secondary" size={20} />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-edge-charcoal/60">Fast Delivery</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <RotateCcw className="text-edge-secondary" size={20} />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-edge-charcoal/60">Easy Returns</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <ShieldCheck className="text-edge-secondary" size={20} />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-edge-charcoal/60">Authentic</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}