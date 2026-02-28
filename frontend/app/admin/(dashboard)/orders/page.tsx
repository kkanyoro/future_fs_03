"use client";
import { useAdmin } from "@/context/AdminContext";
import { useEffect, useState } from "react";
import { ShoppingBag, Search, ExternalLink } from "lucide-react";

export default function AdminOrders() {
    const { token, isAuthenticated } = useAdmin();
    // Always initialize as an empty array [] to prevent .filter errors
    const [orders, setOrders] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    useEffect(() => {
        if (isAuthenticated) fetchOrders();
    }, [isAuthenticated]);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/admin/orders`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();

            // only set orders if data is an array
            if (Array.isArray(data)) {
                setOrders(data);
            } else {
                console.error("API did not return an array:", data);
                setOrders([]); // Fallback to empty array
            }
        } catch (err) {
            console.error("Order fetch failed", err);
            setOrders([]); // Fallback on network error
        } finally {
            setLoading(false);
        }
    };

    // Use Optional Chaining (?.)
    const filteredOrders = orders?.filter(o =>
        o.customer_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.id?.toString().includes(searchQuery)
    ) || [];

    return (
        <main className="p-8 md:p-12">
            <header className="mb-12">
                <h1 className="font-heading text-4xl font-black text-edge-charcoal uppercase italic leading-none">Orders</h1>
                <p className="text-edge-charcoal/40 text-[10px] font-black uppercase tracking-widest mt-2">Manage customer transactions</p>
            </header>

            <div className="relative mb-8 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-edge-charcoal/30" size={18} />
                <input
                    type="text"
                    placeholder="Search by Name or Order ID..."
                    className="w-full bg-edge-base/20 border border-edge-base rounded-edge py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-edge-primary transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="bg-white border border-edge-base rounded-edge overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-edge-charcoal text-white text-[10px] font-black uppercase tracking-widest">
                        <tr>
                            <th className="p-4">Order ID</th>
                            <th className="p-4">Customer</th>
                            <th className="p-4">Total</th>
                            <th className="p-4">Date</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-edge-base">
                        {loading ? (
                            <tr>
                                <td colSpan={5} className="p-12 text-center animate-pulse text-[10px] font-black uppercase tracking-widest text-edge-charcoal/20">
                                    Loading Ledger...
                                </td>
                            </tr>
                        ) : filteredOrders.length > 0 ? (
                            filteredOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-edge-base/10 transition-colors">
                                    <td className="p-4 font-black text-[10px] text-edge-charcoal/40">#{order.id}</td>
                                    <td className="p-4">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-edge-charcoal uppercase italic">{order.customer_name}</span>
                                            <span className="text-[10px] text-edge-charcoal/40 font-medium">{order.phone}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-xs font-black text-edge-primary">KES {Number(order.total_amount).toLocaleString()}</td>
                                    <td className="p-4">
                                        <span className="text-[10px] font-bold text-edge-charcoal/40 uppercase">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <button className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-edge-secondary hover:text-edge-primary transition-colors">
                                            View <ExternalLink size={12} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="py-20 text-center">
                                    <ShoppingBag size={48} className="mx-auto text-edge-charcoal/10 mb-4" />
                                    <p className="text-xs font-bold text-edge-charcoal/30 uppercase tracking-widest">No orders found.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </main>
    );
}