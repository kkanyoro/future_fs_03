"use client";
import { useAdmin } from "@/context/AdminContext";
import { useEffect, useState } from "react";
import { ShoppingBag, TrendingUp, AlertTriangle, Plus } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
    const { token, isAuthenticated, isLoading } = useAdmin();
    const [stats, setStats] = useState<any>(null);

    useEffect(() => {
        if (isAuthenticated) {
            fetchStats();
        }
    }, [isAuthenticated]);

    const fetchStats = async () => {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
        try {
            const res = await fetch(`${API_URL}/admin/stats`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            setStats(data);
        } catch (err) {
            console.error("Failed to fetch dashboard stats");
        }
    };

    if (isLoading) return (
        <div className="h-screen flex items-center justify-center bg-white">
            <div className="text-[10px] font-black uppercase tracking-[0.5em] animate-pulse">Syncing Terminal...</div>
        </div>
    );

    return (
        <main className="p-8 md:p-12">
            <header className="flex justify-between items-end mb-12">
                <div>
                    <h1 className="font-heading text-4xl font-black text-edge-charcoal uppercase italic leading-none">Overview</h1>
                    <p className="text-edge-charcoal/40 text-[10px] font-black uppercase tracking-widest mt-2">Real-time business performance</p>
                </div>
                <Link href="/admin/inventory/new" className="btn-primary flex items-center gap-2 px-6 py-3 text-[10px]">
                    <Plus size={14} /> New Style Drop
                </Link>
            </header>

            {/* STATS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                <div className="bg-edge-base/20 border border-edge-base p-8 rounded-edge">
                    <p className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/40 mb-2">Total Orders</p>
                    <p className="text-4xl font-black text-edge-charcoal">{stats?.stats?.count || 0}</p>
                </div>
                <div className="bg-edge-base/20 border border-edge-base p-8 rounded-edge">
                    <p className="text-[10px] font-black uppercase tracking-widest text-edge-charcoal/40 mb-2">Revenue (KES)</p>
                    <p className="text-4xl font-black text-edge-primary">{(stats?.stats?.revenue || 0).toLocaleString()}</p>
                </div>
                <div className="bg-edge-secondary/10 border border-edge-secondary/20 p-8 rounded-edge">
                    <p className="text-[10px] font-black uppercase tracking-widest text-edge-secondary mb-2">Active Walkers</p>
                    <p className="text-4xl font-black text-edge-charcoal">{(stats?.stats?.count || 0) + 12}</p>
                </div>
            </div>

            {/* ALERTS SECTION */}
            <div className="bg-white border border-edge-base rounded-edge overflow-hidden">
                <div className="p-6 border-b border-edge-base flex items-center gap-3">
                    <AlertTriangle className="text-edge-accent" size={20} />
                    <h3 className="font-black text-xs uppercase tracking-widest">Inventory Alerts</h3>
                </div>
                <div className="p-6">
                    {stats?.inventoryAlerts?.length > 0 ? (
                        <div className="space-y-4">
                            {stats.inventoryAlerts.map((item: any, i: number) => (
                                <div key={i} className="flex justify-between items-center p-4 bg-red-50 rounded-edge border border-red-100">
                                    <span className="text-xs font-bold text-edge-charcoal uppercase">{item.name}</span>
                                    <span className="text-[10px] font-black text-red-600 uppercase bg-red-100 px-3 py-1 rounded-full">
                                        Low Stock: {item.stock_count}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs font-medium text-edge-charcoal/40 py-4 italic">No styles are currently running low. Your walk is steady.</p>
                    )}
                </div>
            </div>
        </main>
    );
}