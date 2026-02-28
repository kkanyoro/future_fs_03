"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Plus, Minus, Check } from "lucide-react";

interface Product {
    id: number;
    name: string;
    price: number;
    image_url: string;
    type: string;
    stock_count: number;
}

export default function ProductDetail({ product }: { product: Product }) {
    const { addToCart, setIsCartOpen } = useCart();
    const [selectedSize, setSelectedSize] = useState<string>("");
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    // Standard shoe sizes for Edgewalk (You can also fetch these from DB)
    const sizes = ["38", "39", "40", "41", "42", "43", "44", "45"];

    const handleAddToCart = () => {
        if (!selectedSize) return;

        // Add to global cart context
        addToCart({
            ...product,
            size: selectedSize,
            quantity: quantity,
        });

        // Visual feedback
        setAdded(true);
        setTimeout(() => {
            setAdded(false);
            setIsCartOpen(true); // Automatically open cart drawer after adding
        }, 1000);
    };

    return (
        <div className="space-y-8">
            {/* 1. Size Selector */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/50">
                        Select Size (EU)
                    </h4>
                    <span className="text-[10px] font-bold text-edge-primary underline cursor-pointer">
                        Size Guide
                    </span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                    {sizes.map((size) => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`py-3 text-xs font-bold rounded-edge border transition-all ${selectedSize === size
                                ? "bg-edge-charcoal text-white border-edge-charcoal shadow-lg"
                                : "bg-white text-edge-charcoal border-edge-base hover:border-edge-primary"
                                }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
                {!selectedSize && (
                    <p className="text-[10px] font-bold text-edge-accent uppercase tracking-tight animate-pulse">
                        * Please select a size to proceed
                    </p>
                )}
            </div>

            {/* Quantity Selector */}
            <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/50">
                    Quantity
                </h4>
                <div className="flex items-center w-fit border border-edge-base rounded-edge bg-edge-base/20">
                    <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-3 hover:text-edge-primary transition-colors"
                    >
                        <Minus size={16} />
                    </button>
                    <span className="w-12 text-center font-black text-sm">{quantity}</span>
                    <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-3 hover:text-edge-primary transition-colors"
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            {/* 3. Add to Cart Button */}
            <div className="pt-4">
                <button
                    onClick={handleAddToCart}
                    disabled={!selectedSize || product.stock_count === 0}
                    className={`w-full py-5 rounded-edge font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl ${added
                        ? "bg-edge-secondary text-white"
                        : "bg-edge-charcoal text-white hover:bg-edge-primary"
                        } disabled:opacity-30 disabled:grayscale`}
                >
                    {product.stock_count === 0 ? (
                        "Out of Stock"
                    ) : added ? (
                        <>
                            <Check size={18} /> Added to Cart
                        </>
                    ) : (
                        <>
                            <ShoppingCart size={18} /> Add to Cart
                        </>
                    )}
                </button>

                <p className="text-center mt-4 text-[10px] font-bold text-edge-charcoal/30 uppercase tracking-widest">
                    {product.stock_count < 5 && product.stock_count > 0
                        ? `Only ${product.stock_count} pairs left in stock!`
                        : "Secure checkout via WhatsApp"}
                </p>
            </div>
        </div>
    );
}