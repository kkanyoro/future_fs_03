"use client";
import { useState, useEffect } from "react";
import { useAdmin } from "@/context/AdminContext";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Loader2, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default function EditProductPage() {
    const { token } = useAdmin();
    const router = useRouter();
    const { id } = useParams();

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        type: "Sneaker",
        image_url: "",
        description: "",
        stock_count: ""
    });

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    // Fetch existing product data
    useEffect(() => {
        const fetchProduct = async () => {
            if (!id || !token) return;

            try {
                // Ensure the 's' in /products/ matches your backend route
                const res = await fetch(`${API_URL}/admin/products/${id}`, {
                    headers: { "Authorization": `Bearer ${token}` }
                });

                const data = await res.json();

                if (res.ok) {
                    setFormData({
                        name: data.name || "",
                        price: data.price?.toString() || "",
                        type: data.type || "Sneaker",
                        image_url: data.image_url || "",
                        description: data.description || "",
                        stock_count: data.stock_count?.toString() || ""
                    });
                } else {
                    console.error("Server responded with error:", data.message);
                }
            } catch (err) {
                console.error("Failed to load product from API");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, token, API_URL]);

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        setUpdating(true);

        try {
            const res = await fetch(`${API_URL}/admin/products/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...formData,
                    price: Number(formData.price),
                    stock_count: Number(formData.stock_count)
                }),
            });

            if (res.ok) {
                // Return to inventory and refresh the list to show updated data
                router.push("/admin/inventory");
                router.refresh();
            } else {
                const errData = await res.json();
                alert(`Update failed: ${errData.message}`);
            }
        } catch (error) {
            console.error("Error updating product:", error);
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center bg-white">
                <div className="text-[10px] font-black uppercase tracking-[0.5em] animate-pulse">
                    Retrieving Style Data...
                </div>
            </div>
        );
    }

    return (
        <main className="p-8 md:p-12 max-w-4xl">
            <header className="mb-12">
                <Link href="/admin/inventory" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-edge-charcoal/40 hover:text-edge-primary transition-colors mb-6">
                    <ArrowLeft size={14} /> Back to Inventory
                </Link>
                <h1 className="font-heading text-4xl font-black text-edge-charcoal uppercase italic leading-none">Edit Style</h1>
                <p className="text-edge-charcoal/40 text-[10px] font-black uppercase tracking-widest mt-2 italic">
                    Modifying: {formData.name || "Loading..."}
                </p>
            </header>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column: Details */}
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Product Name</label>
                        <input
                            required
                            className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:border-edge-primary outline-none transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Price (KES)</label>
                            <input
                                type="number" required
                                className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:border-edge-primary outline-none transition-all"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Stock</label>
                            <input
                                type="number" required
                                className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:border-edge-primary outline-none transition-all"
                                value={formData.stock_count}
                                onChange={(e) => setFormData({ ...formData, stock_count: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Description</label>
                        <textarea
                            rows={4}
                            className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-medium focus:border-edge-primary outline-none transition-all resize-none"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>
                </div>

                {/* Right Column: Media */}
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Image URL</label>
                        <input
                            required
                            className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-medium focus:border-edge-primary outline-none transition-all"
                            value={formData.image_url}
                            onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                        />
                    </div>

                    <div className="aspect-square bg-edge-base/20 rounded-edge overflow-hidden border border-edge-base flex items-center justify-center">
                        {formData.image_url ? (
                            <img
                                src={formData.image_url}
                                alt="Preview"
                                className="w-full h-full object-cover"
                                onError={(e) => (e.currentTarget.src = "/edgewalk.png")}
                            />
                        ) : (
                            <div className="text-center p-8">
                                <ImageIcon size={32} className="mx-auto text-edge-charcoal/10 mb-2" />
                                <p className="text-[8px] font-black uppercase tracking-widest text-edge-charcoal/20">No Image Preview Available</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Submit Action */}
                <div className="md:col-span-2 pt-8">
                    <button
                        type="submit"
                        disabled={updating}
                        className="w-full btn-primary py-5 text-xs tracking-[0.3em] flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 transition-all"
                    >
                        {updating ? (
                            <>
                                <Loader2 className="animate-spin" size={18} />
                                Synchronizing...
                            </>
                        ) : (
                            <>
                                <Save size={18} />
                                Commit Changes
                            </>
                        )}
                    </button>
                </div>
            </form>
        </main>
    );
}