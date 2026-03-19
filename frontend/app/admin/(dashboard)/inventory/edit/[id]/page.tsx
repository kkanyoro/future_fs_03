"use client";
import { useState, useEffect } from "react";
import { useAdmin } from "@/context/AdminContext";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Loader2, Image as ImageIcon, Upload } from "lucide-react";
import Link from "next/link";

export default function EditProductPage() {
    const { token } = useAdmin();
    const router = useRouter();
    const { id } = useParams();

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [imageUploading, setImageUploading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        type: "Sneaker",
        sizes: "",   // <-- NEW
        colors: "",  // <-- NEW
        image_url: "",
        description: "",
        stock_count: ""
    });

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id || !token) return;
            try {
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
                        stock_count: data.stock_count?.toString() || "",
                        // Convert the JSON arrays back to readable strings for the input fields
                        sizes: Array.isArray(data.sizes) ? data.sizes.join(', ') : (data.sizes || ""),
                        colors: Array.isArray(data.colors) ? data.colors.join(', ') : (data.colors || "")
                    });
                }
            } catch (err) {
                console.error("Failed to load product from API");
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id, token, API_URL]);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setImageUploading(true);
        const uploadData = new FormData();
        uploadData.append("file", file);
        uploadData.append("upload_preset", "edgewalk_preset");

        try {
            const res = await fetch(`https://api.cloudinary.com/v1_1/dedv5ye7h/image/upload`, {
                method: "POST",
                body: uploadData,
            });
            const data = await res.json();
            if (data.secure_url) {
                setFormData({ ...formData, image_url: data.secure_url });
            }
        } catch (error) {
            alert("Failed to upload image.");
        } finally {
            setImageUploading(false);
        }
    };

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        setUpdating(true);

        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

        // Format the comma-separated strings into clean arrays
        const sizesArray = typeof formData.sizes === 'string'
            ? formData.sizes.split(',').map(s => s.trim()).filter(Boolean)
            : formData.sizes;

        const colorsArray = typeof formData.colors === 'string'
            ? formData.colors.split(',').map(c => c.trim()).filter(Boolean)
            : formData.colors;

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
                    stock_count: Number(formData.stock_count),
                    sizes: JSON.stringify(sizesArray),
                    colors: JSON.stringify(colorsArray)
                }),
            });

            if (res.ok) {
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

    if (loading) return (
        <div className="h-screen flex items-center justify-center bg-white">
            <div className="text-[10px] font-black uppercase tracking-[0.5em] animate-pulse">Retrieving Style Data...</div>
        </div>
    );

    return (
        <main className="p-4 sm:p-8 md:p-12 max-w-4xl mx-auto">
            <header className="mb-8 md:mb-12">
                <Link href="/admin/inventory" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-edge-charcoal/40 hover:text-edge-primary transition-colors mb-6">
                    <ArrowLeft size={14} /> Back to Inventory
                </Link>
                <h1 className="font-heading text-3xl sm:text-4xl font-black text-edge-charcoal uppercase italic leading-none">Edit Style</h1>
                <p className="text-edge-charcoal/40 text-[10px] font-black uppercase tracking-widest mt-2 italic">
                    Modifying: {formData.name || "Loading..."}
                </p>
            </header>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Product Name</label>
                        <input
                            required className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:border-edge-primary outline-none transition-all"
                            value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Price (KES)</label>
                            <input
                                type="number" required className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:border-edge-primary outline-none transition-all"
                                value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })}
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
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Stock</label>
                            <input
                                type="number" required className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:border-edge-primary outline-none transition-all"
                                value={formData.stock_count} onChange={(e) => setFormData({ ...formData, stock_count: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Size & Color Variants */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Available Sizes</label>
                            <input
                                required
                                className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:outline-none focus:border-edge-primary transition-all"
                                placeholder="e.g. 40, 41, 42, 43, 44"
                                value={formData.sizes}
                                onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Available Colors</label>
                            <input
                                required
                                className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-bold focus:outline-none focus:border-edge-primary transition-all"
                                placeholder="e.g. Black, White, Brown"
                                value={formData.colors}
                                onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Description</label>
                        <textarea
                            rows={4} className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-sm font-medium focus:border-edge-primary outline-none transition-all resize-none"
                            value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Product Media</label>

                        <div>
                            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="file-upload-edit" />
                            <label htmlFor="file-upload-edit" className="w-full py-4 px-4 border border-edge-base rounded-edge flex items-center justify-center gap-2 cursor-pointer hover:bg-edge-base/10 transition-colors text-[10px] font-black uppercase tracking-widest text-edge-charcoal">
                                {imageUploading ? <Loader2 className="animate-spin text-edge-primary" size={16} /> : <Upload size={16} />}
                                {imageUploading ? "Uploading to Cloud..." : "Upload New Image"}
                            </label>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex-1 border-t border-edge-base"></div>
                            <span className="text-[8px] font-black uppercase tracking-widest text-edge-charcoal/30">OR</span>
                            <div className="flex-1 border-t border-edge-base"></div>
                        </div>

                        <div className="relative">
                            <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-edge-charcoal/20" size={18} />
                            <input
                                required className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 pl-12 text-sm font-medium focus:border-edge-primary outline-none transition-all"
                                value={formData.image_url} onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="aspect-square bg-edge-base/20 rounded-edge overflow-hidden border border-edge-base flex items-center justify-center relative">
                        {imageUploading && (
                            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center">
                                <Loader2 className="animate-spin text-edge-primary" size={32} />
                            </div>
                        )}
                        {formData.image_url ? (
                            <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = "/edgewalk.png")} />
                        ) : (
                            <div className="text-center p-8">
                                <ImageIcon size={32} className="mx-auto text-edge-charcoal/10 mb-2" />
                                <p className="text-[8px] font-black uppercase tracking-widest text-edge-charcoal/20">No Image Preview</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="md:col-span-2 pt-8">
                    <button
                        type="submit" disabled={updating || imageUploading}
                        className="w-full btn-primary py-5 text-xs tracking-[0.3em] flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 transition-all"
                    >
                        {updating ? <><Loader2 className="animate-spin" size={18} /> Synchronizing...</> : <><Save size={18} /> Commit Changes</>}
                    </button>
                </div>
            </form>
        </main>
    );
}