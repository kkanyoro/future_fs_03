"use client";
import { useState } from "react";
import { useAdmin } from "@/context/AdminContext";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2, Image as ImageIcon, Upload } from "lucide-react";
import Link from "next/link";

export default function NewProductPage() {
    const { token } = useAdmin();
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [imageUploading, setImageUploading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        type: "Sneaker",
        sizes: "",
        colors: "",
        image_url: "",
        description: "",
        stock_count: "10" // (or "" for the edit page)
    });

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    // Directly upload to Cloudinary (Bypasses backend local storage)
    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setImageUploading(true);
        const uploadData = new FormData();
        uploadData.append("file", file);
        // Replace 'edgewalk_preset' and 'YOUR_CLOUD_NAME' once you set up Cloudinary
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
            console.error("Upload failed", error);
            alert("Failed to upload image.");
        } finally {
            setImageUploading(false);
        }
    };

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        setLoading(true);

        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

        // Convert the comma-separated strings into clean arrays
        const sizesArray = formData.sizes.split(',').map(s => s.trim()).filter(Boolean);
        const colorsArray = formData.colors.split(',').map(c => c.trim()).filter(Boolean);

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
                    stock_count: Number(formData.stock_count),
                    // Pass them as stringified JSON arrays for the database
                    sizes: JSON.stringify(sizesArray),
                    colors: JSON.stringify(colorsArray)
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
        <main className="p-4 sm:p-8 md:p-12 max-w-4xl mx-auto">
            <header className="mb-8 md:mb-12">
                <Link href="/admin/inventory" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-edge-charcoal/40 hover:text-edge-primary transition-colors mb-6">
                    <ArrowLeft size={14} /> Back to Inventory
                </Link>
                <h1 className="font-heading text-3xl sm:text-4xl font-black text-edge-charcoal uppercase italic leading-none">New Style Drop</h1>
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/60">Product Media</label>

                        {/* File Upload Button */}
                        <div>
                            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="file-upload" />
                            <label htmlFor="file-upload" className="w-full py-4 px-4 border border-edge-base rounded-edge flex items-center justify-center gap-2 cursor-pointer hover:bg-edge-base/10 transition-colors text-[10px] font-black uppercase tracking-widest text-edge-charcoal">
                                {imageUploading ? <Loader2 className="animate-spin text-edge-primary" size={16} /> : <Upload size={16} />}
                                {imageUploading ? "Uploading to Cloud..." : "Upload from Device"}
                            </label>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex-1 border-t border-edge-base"></div>
                            <span className="text-[8px] font-black uppercase tracking-widest text-edge-charcoal/30">OR</span>
                            <div className="flex-1 border-t border-edge-base"></div>
                        </div>

                        {/* URL Input */}
                        <div className="relative">
                            <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-edge-charcoal/20" size={18} />
                            <input
                                required
                                className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 pl-12 text-sm font-medium focus:outline-none focus:border-edge-primary transition-all"
                                placeholder="Paste image URL..."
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
                    <div className="aspect-square bg-edge-base/20 border-2 border-dashed border-edge-base rounded-edge flex flex-col items-center justify-center overflow-hidden relative">
                        {imageUploading && (
                            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center">
                                <Loader2 className="animate-spin text-edge-primary" size={32} />
                            </div>
                        )}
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
                        disabled={loading || imageUploading}
                        className="w-full btn-primary py-5 text-xs tracking-[0.3em] flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <><Save size={18} /> Confirm Style Drop</>}
                    </button>
                </div>
            </form>
        </main>
    );
}