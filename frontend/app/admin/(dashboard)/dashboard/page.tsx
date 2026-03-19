"use client";
import { useAdmin } from "@/context/AdminContext";
import { useEffect, useState } from "react";
import { ShoppingBag, TrendingUp, AlertTriangle, Plus, DollarSign, User } from "lucide-react";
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
        <main className="p-4 sm:p-8 md:p-12">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-8 md:mb-12">
                <div>
                    <h1 className="font-heading text-4xl font-black text-edge-charcoal uppercase italic leading-none">Overview</h1>
                    <p className="text-edge-charcoal/40 text-[10px] font-black uppercase tracking-widest mt-2">Real-time business performance</p>
                </div>
                <Link href="/admin/inventory/new" className="btn-primary flex items-center gap-2 px-6 py-3 text-[10px] w-full sm:w-auto justify-center">
                    <Plus size={14} /> New Style Drop
                </Link>
            </header>

            {/* STATS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 md:mb-12">
                {/* Total Orders Card */}
                <div className="bg-edge-base/20 border border-edge-base p-6 sm:p-8 rounded-edge relative overflow-hidden group">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-2">
                            <ShoppingBag size={12} className="text-edge-charcoal/40" />
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-edge-charcoal/40">Total Orders</p>
                        </div>
                        <p className="text-4xl font-black text-edge-charcoal leading-none">
                            {stats?.stats?.count || 0}
                        </p>
                    </div>
                    <ShoppingBag size={80} className="absolute -right-4 -bottom-4 text-edge-charcoal/[0.03] -rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                </div>

                {/* Revenue Card */}
                <div className="bg-edge-base/20 border border-edge-base p-6 sm:p-8 rounded-edge relative overflow-hidden group">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-2">
                            <DollarSign size={12} className="text-edge-primary" />
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-edge-charcoal/40">Revenue (KES)</p>
                        </div>
                        <p className="text-3xl sm:text-4xl font-black text-edge-primary leading-none">
                            {Number(stats?.stats?.revenue || 0).toLocaleString()}
                        </p>
                    </div>
                    <DollarSign size={80} className="absolute -right-4 -bottom-4 text-edge-primary/[0.05] -rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                </div>

                {/* Active Walkers Card */}
                <div className="bg-edge-secondary/10 border border-edge-secondary/20 p-6 sm:p-8 rounded-edge relative overflow-hidden group sm:col-span-2 lg:col-span-1">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-2">
                            <User size={12} className="text-edge-secondary" />
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-edge-secondary">Active Walkers</p>
                        </div>
                        <p className="text-4xl font-black text-edge-charcoal leading-none">
                            {stats?.stats?.walkers || 0}
                        </p>
                    </div>
                    <User size={80} className="absolute -right-4 -bottom-4 text-edge-secondary/[0.05] -rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                </div>
            </div>

            {/* ALERTS SECTION */}
            <div className="bg-white border border-edge-base rounded-edge overflow-hidden">
                <div className="p-4 sm:p-6 border-b border-edge-base flex items-center gap-3">
                    <AlertTriangle className="text-edge-accent" size={20} />
                    <h3 className="font-black text-xs uppercase tracking-widest">Inventory Alerts</h3>
                </div>
                <div className="p-4 sm:p-6">
                    {stats?.inventoryAlerts?.length > 0 ? (
                        <div className="space-y-4">
                            {stats.inventoryAlerts.map((item: any, i: number) => (
                                <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 p-4 bg-red-50 rounded-edge border border-red-100">
                                    <span className="text-xs font-bold text-edge-charcoal uppercase">{item.name}</span>
                                    <span className="text-[10px] font-black text-red-600 uppercase bg-red-100 px-3 py-1 rounded-full whitespace-nowrap">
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