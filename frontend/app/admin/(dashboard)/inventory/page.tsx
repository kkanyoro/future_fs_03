"use client";
import { useAdmin } from "@/context/AdminContext";
import { useEffect, useState } from "react";
import { Trash2, Edit3, Plus, Search, PackageOpen } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AdminInventory() {
    const { token, isAuthenticated, isLoading } = useAdmin();
    const [products, setProducts] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState("");

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    useEffect(() => {
        if (isAuthenticated) fetchInventory();
    }, [isAuthenticated]);

    const fetchInventory = async () => {
        try {
            const res = await fetch(`${API_URL}/products`, { cache: 'no-store' });
            const data = await res.json();
            setProducts(data);
        } catch (err) {
            console.error("Inventory fetch failed");
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure? This walk can't be untaken.")) return;

        try {
            const res = await fetch(`${API_URL}/admin/products/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                setProducts(products.filter(p => p.id !== id));
            }
        } catch (err) {
            alert("Failed to delete product");
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (isLoading) return null; // Let the layout or a global loader handle this

    return (
        <main className="p-8 md:p-12">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12">
                <div>
                    <h1 className="font-heading text-4xl font-black text-edge-charcoal uppercase italic leading-none">Inventory</h1>
                    <p className="text-edge-charcoal/40 text-[10px] font-black uppercase tracking-widest mt-2">Manage your collection</p>
                </div>
                <Link href="/admin/inventory/new" className="btn-primary flex items-center gap-2 px-8 py-4 text-xs tracking-widest">
                    <Plus size={16} /> Add New Shoe
                </Link>
            </header>

            {/* Local Search Bar */}
            <div className="relative mb-8 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-edge-charcoal/30" size={18} />
                <input
                    type="text"
                    placeholder="Filter by name..."
                    className="w-full bg-edge-base/20 border border-edge-base rounded-edge py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-edge-primary transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Inventory Table */}
            <div className="bg-white border border-edge-base rounded-edge overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-edge-charcoal text-white text-[10px] font-black uppercase tracking-widest">
                        <tr>
                            <th className="p-4">Style</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Stock</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-edge-base">
                        {filteredProducts.map((p) => (
                            <tr key={p.id} className="hover:bg-edge-base/10 transition-colors">
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="relative w-10 h-10 rounded-sm bg-edge-base overflow-hidden">
                                            <Image src={p.image_url || '/edgewalk.png'} alt={p.name} fill className="object-cover" />
                                        </div>
                                        <span className="text-xs font-bold text-edge-charcoal uppercase italic">{p.name}</span>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-sm text-white ${p.type === 'Sneaker' ? 'bg-edge-primary' : 'bg-edge-secondary'}`}>
                                        {p.type}
                                    </span>
                                </td>
                                <td className="p-4 text-xs font-black text-edge-charcoal">KES {p.price.toLocaleString()}</td>
                                <td className="p-4">
                                    <span className={`text-xs font-bold ${p.stock_count < 5 ? 'text-edge-accent' : 'text-edge-charcoal/60'}`}>
                                        {p.stock_count}
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <Link href={`/admin/inventory/edit/${p.id}`} className="p-2 hover:bg-edge-base rounded-full transition-colors text-edge-charcoal/40 hover:text-edge-primary">
                                            <Edit3 size={16} />
                                        </Link>
                                        <button onClick={() => handleDelete(p.id)} className="p-2 hover:bg-red-50 rounded-full transition-colors text-edge-charcoal/40 hover:text-red-500">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {filteredProducts.length === 0 && (
                    <div className="py-20 text-center">
                        <PackageOpen size={48} className="mx-auto text-edge-charcoal/10 mb-4" />
                        <p className="text-xs font-bold text-edge-charcoal/30 uppercase tracking-widest">No styles found in the warehouse.</p>
                    </div>
                )}
            </div>
        </main>
    );
}