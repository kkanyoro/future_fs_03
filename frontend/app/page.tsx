import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import ProductCard from "@/components/ProductCard";

async function getProducts() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  try {
    const res = await fetch(`${baseUrl}/products`, {
      next: { revalidate: 3600 }
    });
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col gap-16 pb-20">

      {/* HERO SECTION */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-edge-charcoal">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[70%] bg-edge-primary/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[70%] bg-edge-secondary/10 blur-[120px] rounded-full animate-pulse" />

        <div className="relative z-10 max-w-5xl text-center px-6">
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-white/10 px-5 py-2 rounded-full mb-8 shadow-2xl">
            <Star className="w-4 h-4 text-edge-primary fill-edge-primary" />
            <span className="text-white text-[10px] font-black uppercase tracking-[0.3em]">
              Premium Footwear for All Walks Of Life
            </span>
          </div>

          <h1 className="font-heading text-6xl md:text-8xl font-black text-white leading-[0.9] mb-8 italic">
            REDEFINE YOUR <span className="text-edge-primary">STYLE</span><br />
            OWN YOUR <span className="text-edge-secondary">WALK</span>
          </h1>

          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
            Bridge the gap between athletic performance and professional elegance.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link href="/catalog" className="btn-primary flex items-center gap-3 w-full sm:w-auto justify-center py-5 px-10 text-sm tracking-widest group">
              Shop Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/catalog?type=Formal" className="bg-transparent hover:bg-white/5 text-white font-bold py-5 px-10 rounded-edge border border-white/20 transition-all w-full sm:w-auto text-center text-sm tracking-widest uppercase">
              The Formal Edit
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Grid - Now 2 Columns on Mobile */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="font-heading text-3xl font-black text-edge-charcoal uppercase italic">Featured Drops</h2>
            <div className="h-1 w-20 bg-edge-primary mt-2" />
          </div>
          <Link href="/catalog" className="text-edge-secondary font-bold text-sm hover:underline flex items-center gap-1">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-8 sm:gap-y-12">
            {featuredProducts.map((shoe: any) => (
              <ProductCard key={shoe.id} product={shoe} />
            ))}
          </div>
        ) : (
          <div className="bg-edge-base rounded-edge py-20 text-center border-2 border-dashed border-edge-charcoal/10">
            <p className="font-bold text-edge-charcoal/40 uppercase tracking-widest">New arrivals coming soon...</p>
          </div>
        )}
      </section>
    </div>
  );
}