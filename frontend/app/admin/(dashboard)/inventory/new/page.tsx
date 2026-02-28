"use client";
import { useState } from "react";
import { useAdmin } from "@/context/AdminContext";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default function NewProductPage() {
    const { token } = useAdmin();
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        type: "Sneaker",
        image_url: "",
        description: "",
        stock_count: "10"
    });

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        setLoading(true);

        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

        try {
            const res = await fetch(`${API_URL}/admin/products`, {
                method: "POST",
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
                router.push("/admin/inventory");
                router.refresh();
            } else {
                alert("Failed to create product. Check terminal logs.");
            }
        } catch (error) {
            console.error("Error creating product:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="p-8 md:p-12 max-w-4xl">
            <header className="mb-12">
                <Link href="/admin/inventory" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-edge-charcoal/40 hover:text-edge-primary transition-colors mb-6">
                    <ArrowLeft size={14} /> Back to Inventory
                </Link>
                <h1 className="font-heading text-4xl font-black text-edge-charcoal uppercase italic leading-none">New Style Drop</h1>
                <p className="text-edge-charcoal/40 text-[10px] font-black uppercase tracking-widest mt-2">Initialize a new product in the database</p>
            </header>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Left Column: Details */}
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Product Name</label>
                        <input
                            required
                            className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:outline-none focus:border-edge-primary transition-all"
                            placeholder="e.g. Urban Horizon V1"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Price (KES)</label>
                            <input
                                type="number" required
                                className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:outline-none focus:border-edge-primary transition-all"
                                placeholder="8500"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Type</label>
                            <select
                                className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:outline-none focus:border-edge-primary appearance-none transition-all"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option value="Sneaker">Sneaker</option>
                                <option value="Formal">Formal</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Description</label>
                        <textarea
                            rows={4}
                            className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-medium focus:outline-none focus:border-edge-primary transition-all resize-none"
                            placeholder="Describe the craftsmanship..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>
                </div>

                {/* Right Column: Media & Stock */}
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Image URL</label>
                        <div className="relative">
                            <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-edge-charcoal/20" size={18} />
                            <input
                                required
                                className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 pl-12 text-sm font-medium focus:outline-none focus:border-edge-primary transition-all"
                                placeholder="https://..."
                                value={formData.image_url}
                                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Initial Stock Count</label>
                        <input
                            type="number" required
                            className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:outline-none focus:border-edge-primary transition-all"
                            value={formData.stock_count}
                            onChange={(e) => setFormData({ ...formData, stock_count: e.target.value })}
                        />
                    </div>

                    {/* Image Preview Area */}
                    <div className="aspect-square bg-edge-base/20 border-2 border-dashed border-edge-base rounded-edge flex flex-col items-center justify-center overflow-hidden">
                        {formData.image_url ? (
                            <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <div className="text-center p-8">
                                <ImageIcon size={32} className="mx-auto text-edge-charcoal/10 mb-2" />
                                <p className="text-[8px] font-black uppercase tracking-widest text-edge-charcoal/20">Live Preview will appear here</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="md:col-span-2 pt-8">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-5 text-xs tracking-[0.3em] flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <><Save size={18} /> Confirm Style Drop</>}
                    </button>
                </div>
            </form>
        </main>
    );
}