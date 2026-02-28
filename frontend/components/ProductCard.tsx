"use client";
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface Product {
  id: number;
  name: string;
  price: number;
  image_url: string;
  type: string;
  description?: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white rounded-edge border border-edge-base overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">

      {/* 1. Image Container */}
      <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-edge-base">
        <Image
          src={product.image_url || '/placeholder-shoe.png'} // Fallback if image is missing
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Type Badge */}
        <div className="absolute top-3 left-3">
          <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-sm text-white shadow-sm ${product.type === 'Sneaker' ? 'bg-edge-primary' : 'bg-edge-secondary'
            }`}>
            {product.type}
          </span>
        </div>
      </Link>

      {/* 2. Product Info */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <Link href={`/product/${product.id}`}>
            <h3 className="font-heading font-bold text-edge-charcoal hover:text-edge-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="font-black text-edge-charcoal">
            <span className="text-xs mr-0.5">KES</span>
            {Number(product.price).toLocaleString()}
          </p>
        </div>

        <p className="text-xs text-edge-charcoal/50 font-medium mb-5 line-clamp-2 uppercase tracking-tighter">
          {product.description || "Premium quality footwear for the modern pace."}
        </p>

        {/* Action Button */}
        <button
          onClick={() => addToCart(product)}
          className="w-full flex items-center justify-center gap-2 py-3 bg-edge-charcoal text-white font-bold text-xs uppercase tracking-widest rounded-edge hover:bg-edge-primary transition-all active:scale-95 group/btn"
        >
          <Plus size={16} className="group-hover/btn:rotate-90 transition-transform" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}