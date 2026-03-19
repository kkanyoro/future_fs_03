"use client";
import { useAdmin } from "@/context/AdminContext";
import { useEffect, useState } from "react";
import { ShoppingBag, Search, ExternalLink, X, Phone, User, Package, Calendar, Loader2, CheckCircle } from "lucide-react";

export default function AdminOrders() {
    const { token, isAuthenticated } = useAdmin();
    const [orders, setOrders] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);

    const [selectedOrder, setSelectedOrder] = useState<any>(null);
    const [isDetailsLoading, setIsDetailsLoading] = useState(false);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    useEffect(() => {
        if (isAuthenticated) fetchOrders();
    }, [isAuthenticated, token]);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/admin/orders`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (Array.isArray(data)) {
                setOrders(data);
            } else {
                setOrders([]);
            }
        } catch (err) {
            console.error("Order fetch failed", err);
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetails = async (orderId: number) => {
        setIsDetailsLoading(true);
        try {
            const res = await fetch(`${API_URL}/admin/orders/${orderId}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok) {
                setSelectedOrder(data);
            }
        } catch (err) {
            console.error("Failed to load order details", err);
        } finally {
            setIsDetailsLoading(false);
        }
    };

    const handleStatusChange = async (orderId: number, newStatus: string) => {
        try {
            const res = await fetch(`${API_URL}/admin/orders/${orderId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (res.ok) {
                setOrders((prev: any[]) => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
                setSelectedOrder((prev: any) => prev ? { ...prev, status: newStatus } : null);
            }
        } catch (err) {
            console.error("Failed to update status", err);
        }
    };

    const filteredOrders = orders?.filter(o =>
        o.customer_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.id?.toString().includes(searchQuery)
    ) || [];

    return (
        <main className="p-4 sm:p-8 md:p-12 relative">
            <header className="mb-8 md:mb-12">
                <h1 className="font-heading text-4xl font-black text-edge-charcoal uppercase italic leading-none">Orders</h1>
                <p className="text-edge-charcoal/40 text-[10px] font-black uppercase tracking-widest mt-2">Manage customer transactions</p>
            </header>

            <div className="relative mb-6 md:mb-8 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-edge-charcoal/30" size={18} />
                <input
                    type="text"
                    placeholder="Search by Name or Order ID..."
                    className="w-full bg-edge-base/20 border border-edge-base rounded-edge py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-edge-primary transition-all font-bold"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Orders Table with Horizontal Scroll for Mobile */}
            <div className="bg-white border border-edge-base rounded-edge shadow-sm overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead className="bg-edge-charcoal text-white text-[10px] font-black uppercase tracking-widest">
                        <tr>
                            <th className="p-4 whitespace-nowrap">Order ID</th>
                            <th className="p-4 whitespace-nowrap">Customer</th>
                            <th className="p-4 whitespace-nowrap">Status</th>
                            <th className="p-4 whitespace-nowrap">Total</th>
                            <th className="p-4 text-right whitespace-nowrap">Actions</th>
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
                                <tr key={order.id} className="hover:bg-edge-base/5 transition-colors">
                                    <td className="p-4 font-black text-[10px] text-edge-charcoal/40">#{order.id}</td>
                                    <td className="p-4">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-edge-charcoal uppercase italic whitespace-nowrap">{order.customer_name || 'Guest'}</span>
                                            <span className="text-[10px] text-edge-charcoal/40 font-medium whitespace-nowrap">{order.phone || 'N/A'}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`text-[9px] font-black uppercase tracking-tighter px-2 py-1 rounded-full border whitespace-nowrap ${order.status === 'Delivered' ? 'bg-green-50 border-green-200 text-green-700' :
                                                order.status === 'Shipped' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                                                    'bg-yellow-50 border-yellow-200 text-yellow-700'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-xs font-black text-edge-primary whitespace-nowrap">KES {Number(order.total_amount).toLocaleString()}</td>
                                    <td className="p-4 text-right">
                                        <button
                                            onClick={() => handleViewDetails(order.id)}
                                            className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-edge-secondary hover:text-edge-primary transition-colors disabled:opacity-50 whitespace-nowrap"
                                            disabled={isDetailsLoading}
                                        >
                                            {isDetailsLoading && selectedOrder?.id === order.id ? <Loader2 size={12} className="animate-spin" /> : <ExternalLink size={12} />} View
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="py-20 text-center text-edge-charcoal/20 uppercase font-black tracking-widest text-[10px]">
                                    No records in ledger
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* SLIDE-OVER DETAIL MODAL */}
            {selectedOrder && (
                <>
                    <div className="fixed inset-0 bg-edge-charcoal/40 backdrop-blur-sm z-40" onClick={() => setSelectedOrder(null)} />
                    <div className="fixed right-0 top-0 h-screen w-full sm:w-[400px] max-w-full bg-white z-50 shadow-2xl border-l border-edge-base flex flex-col animate-in slide-in-from-right duration-300">

                        <div className="p-4 sm:p-6 border-b border-edge-base flex justify-between items-center bg-edge-base/5">
                            <div>
                                <h2 className="font-heading text-xl font-black italic uppercase text-edge-charcoal">Fulfillment Details</h2>
                                <p className="text-[10px] font-black text-edge-charcoal/40 uppercase tracking-widest">Order #{selectedOrder.id}</p>
                            </div>
                            <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-edge-base rounded-full transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8">
                            {/* Sections remain unchanged, full mobile width handles them naturally */}
                            <section>
                                <div className="flex items-center gap-2 mb-4">
                                    <CheckCircle size={14} className="text-edge-primary" />
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-edge-charcoal/40">Fulfillment Status</h3>
                                </div>
                                <select
                                    value={selectedOrder.status}
                                    onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value)}
                                    className="w-full bg-edge-base/10 border border-edge-base rounded-edge p-4 text-[10px] font-black uppercase tracking-widest focus:border-edge-primary outline-none transition-all cursor-pointer"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Processing">Processing</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Delivered">Delivered</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </section>

                            <section>
                                <div className="flex items-center gap-2 mb-4">
                                    <User size={14} className="text-edge-primary" />
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-edge-charcoal/40">Customer</h3>
                                </div>
                                <div className="bg-edge-base/5 p-4 sm:p-5 rounded-edge border border-edge-base">
                                    <p className="font-black text-lg text-edge-charcoal uppercase italic">{selectedOrder.name}</p>
                                    <div className="flex items-center gap-2 mt-2 text-edge-charcoal/60">
                                        <Phone size={12} />
                                        <span className="text-xs font-bold">{selectedOrder.phone_number}</span>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-2 mb-4">
                                    <Package size={14} className="text-edge-primary" />
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-edge-charcoal/40">Inventory Breakdown</h3>
                                </div>
                                <div className="space-y-3">
                                    {selectedOrder.items?.map((item: any) => (
                                        <div key={item.id} className="flex gap-4 p-3 border border-edge-base rounded-edge">
                                            <div className="w-16 h-16 bg-edge-base/10 rounded overflow-hidden flex-shrink-0">
                                                <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-[10px] font-black uppercase italic text-edge-charcoal leading-tight">{item.name}</p>
                                                <p className="text-[9px] font-bold text-edge-charcoal/40 uppercase mt-1">
                                                    Size: {item.size} | Qty: {item.quantity}
                                                </p>
                                                <p className="text-[10px] font-black text-edge-primary mt-1">
                                                    KES {Number(item.price * item.quantity).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="flex justify-between items-center p-4 bg-edge-charcoal text-white rounded-edge mt-6">
                                        <span className="text-[10px] font-black uppercase tracking-widest">Grand Total</span>
                                        <span className="font-black italic text-lg">KES {Number(selectedOrder.total_amount).toLocaleString()}</span>
                                    </div>
                                </div>
                            </section>
                        </div>

                        <div className="p-4 sm:p-6 border-t border-edge-base bg-edge-base/5">
                            <a
                                href={`https://wa.me/${selectedOrder.phone_number?.replace(/\D/g, '')}?text=Hi ${selectedOrder.name}, I'm following up on your Edgewalk order #${selectedOrder.id}...`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-[10px] font-black uppercase tracking-[0.2em]"
                            >
                                <Phone size={14} /> WhatsApp Customer
                            </a>
                        </div>
                    </div>
                </>
            )}
        </main>
    );
}