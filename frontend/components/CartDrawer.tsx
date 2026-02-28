"use client";
import { useCart } from "@/context/CartContext";
import { SiWhatsapp } from "react-icons/si";
import { X, Trash2, ShoppingCart, User, MapPin, Phone, AlertCircle } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function CartDrawer() {
    const { cart, totalPrice, isCartOpen, setIsCartOpen, removeFromCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        location: "",
    });

    const isFormValid = formData.name.trim() !== "" &&
        formData.phone.trim() !== "" &&
        formData.location.trim() !== "";

    const handleCheckout = async () => {
        if (!isFormValid || cart.length === 0) return;

        setLoading(true);
        setError(null); // Clear any previous errors before starting

        const orderData = {
            customerName: formData.name,
            phoneNumber: formData.phone,
            location: formData.location,
            totalAmount: totalPrice,
            items: cart.map(item => ({
                id: item.id,
                quantity: item.quantity,
                size: item.size || "N/A",
                color: "Original"
            }))
        };

        const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
        try {
            const response = await fetch(`${baseUrl}/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData),
            });

            // Handle specific status codes
            if (!response.ok) {
                if (response.status === 400) {
                    throw new Error("We're temporarily out of stock for your size.");
                } else if (response.status === 500) {
                    throw new Error("System Error. Please try again in a moment.");
                } else {
                    throw new Error("Something went wrong with your request. Let's try that again.");
                }
            }

            const businessNumber = "254728066915";
            let message = `NEW ORDER - EDGE WALK%0A%0A`;
            message += `Customer: ${formData.name}%0A`;
            message += `Phone: ${formData.phone}%0A`;
            message += `Delivery: ${formData.location}%0A%0A`;
            message += `Items: %0A`;

            cart.forEach((item) => {
                message += `${item.quantity}x ${item.name} (Size: ${item.size}) (KES ${item.price.toLocaleString()})%0A`;
            });

            message += `%0ATotal: KES ${totalPrice.toLocaleString()}%0A%0A`;
            message += `Redefine your style, own your walk.`;

            window.open(`https://wa.me/${businessNumber}?text=${message}`, "_blank");
            setIsCartOpen(false);
        } catch (err: any) {
            setError(err.message || "Unable to connect to the store. Please check your internet.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div
                className={`fixed inset-0 bg-black/50 z-[60] transition-opacity ${isCartOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                onClick={() => setIsCartOpen(false)}
            />

            <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-300 transform ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}>
                <div className="flex flex-col h-full">

                    {/* 1. Static Header */}
                    <div className="flex justify-between items-center p-6 border-b border-edge-base bg-white z-10">
                        <h2 className="font-heading text-xl font-black uppercase italic">Your Cart</h2>
                        <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-edge-base rounded-full transition-colors">
                            <X size={24} />
                        </button>
                    </div>

                    {/* Scrollable Container */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-10 scrollbar-thin scrollbar-thumb-edge-base">

                        {/* Cart Items List */}
                        <div className="space-y-6">
                            {cart.length === 0 ? (
                                <div className="text-center py-20">
                                    <ShoppingCart size={48} className="mx-auto text-edge-charcoal/20 mb-4" />
                                    <p className="font-bold text-edge-charcoal/40 uppercase tracking-widest text-[10px]">Your cart is empty</p>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={`${item.id}-${item.size}`} className="flex gap-4 group">
                                        <Link
                                            href={`/product/${item.id}`}
                                            onClick={() => setIsCartOpen(false)}
                                            className="relative w-20 h-20 bg-edge-base rounded-edge overflow-hidden flex-shrink-0 border border-edge-base hover:border-edge-primary transition-colors"
                                        >
                                            <Image
                                                src={item.image_url || '/edgewalk.jpeg'}
                                                alt={item.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        </Link>

                                        <div className="flex-1">
                                            <Link
                                                href={`/product/${item.id}`}
                                                onClick={() => setIsCartOpen(false)}
                                                className="font-bold text-sm text-edge-charcoal hover:text-edge-primary transition-colors block leading-tight"
                                            >
                                                {item.name}
                                            </Link>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/40">Size:</span>
                                                <span className="text-[10px] font-black text-edge-primary">{item.size}</span>
                                            </div>
                                            <p className="text-[10px] font-bold text-edge-charcoal/50 mt-0.5">Qty: {item.quantity}</p>
                                            <p className="font-black text-sm mt-2">KSh {item.price.toLocaleString()}</p>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.id, item.size!)}
                                            className="text-edge-accent self-center p-2 hover:bg-red-50 rounded-full transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Customer Form */}
                        {cart.length > 0 && (
                            <div className="pt-8 border-t border-edge-base space-y-4">
                                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-edge-secondary">Delivery Details</h4>
                                <div className="space-y-3">
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-edge-charcoal/30" size={16} />
                                        <input
                                            type="text"
                                            placeholder="Full Name"
                                            className="w-full bg-edge-base/50 border border-edge-base rounded-edge py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-edge-primary transition-colors"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-edge-charcoal/30" size={16} />
                                        <input
                                            type="text"
                                            placeholder="Phone Number (e.g. 07...)"
                                            className="w-full bg-edge-base/50 border border-edge-base rounded-edge py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-edge-primary transition-colors"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-edge-charcoal/30" size={16} />
                                        <input
                                            type="text"
                                            placeholder="Delivery Location"
                                            className="w-full bg-edge-base/50 border border-edge-base rounded-edge py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-edge-primary transition-colors"
                                            value={formData.location}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sticky Footer */}
                    <div className="p-6 border-t border-edge-base bg-edge-base/20 z-10">

                        {/* ERROR MESSAGE BANNER */}
                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-edge flex gap-3 animate-in fade-in slide-in-from-bottom-2">
                                <AlertCircle className="text-red-500 shrink-0" size={18} />
                                <p className="text-[10px] font-bold text-red-600 uppercase tracking-tight leading-tight">
                                    {error}
                                </p>
                            </div>
                        )}

                        <div className="flex justify-between items-center mb-6">
                            <span className="font-bold uppercase text-[10px] tracking-widest text-edge-charcoal/50">Total Amount</span>
                            <span className="font-black text-2xl text-edge-charcoal">KES {totalPrice.toLocaleString()}</span>
                        </div>

                        <button
                            onClick={handleCheckout}
                            disabled={loading || !isFormValid}
                            className="w-full btn-secondary py-4 uppercase tracking-widest text-xs flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale transition-all shadow-lg active:scale-95"
                        >
                            <SiWhatsapp size={18} />
                            {loading ? "Processing Order..." : "Confirm & Order via WhatsApp"}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}