"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdmin } from "@/context/AdminContext";
import { useState, useEffect } from "react";
import { TrendingUp, Package, ShoppingBag, LogOut, Home, Menu, X } from "lucide-react";

export default function Sidebar() {
    const pathname = usePathname();
    const { logout } = useAdmin();
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Overview", href: "/admin/dashboard", icon: TrendingUp },
        { name: "Inventory", href: "/admin/inventory", icon: Package },
        { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
    ];

    // Close sidebar on mobile when navigating to a new page
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <>
            {/* MOBILE TOP BAR - Pushed to z-[100] to cover the global navbar */}
            <div className="md:hidden fixed top-0 left-0 w-full h-16 bg-edge-charcoal text-white flex items-center justify-between px-6 z-[100] border-b border-white/5 shadow-md">
                <Link href="/admin/dashboard" className="font-heading text-xl font-black italic uppercase text-edge-primary">
                    Edgewalk
                </Link>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-white hover:text-edge-primary transition-colors"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* MOBILE OVERLAY - Pushed to z-[105] */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-edge-charcoal/80 backdrop-blur-sm z-[105] md:hidden transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* SIDEBAR - Pushed to z-[110] so it slides over EVERYTHING */}
            <aside
                className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-edge-charcoal text-white flex flex-col p-6 border-r border-white/5 z-[110] transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
                    }`}
            >
                {/* Brand Section */}
                <div className="mb-12 flex items-center justify-between">
                    <Link href="/admin/dashboard" className="group">
                        <h2 className="font-heading text-xl font-black italic uppercase text-edge-primary transition-colors group-hover:text-white">
                            Edgewalk
                        </h2>
                        <p className="text-[8px] font-black uppercase tracking-[0.3em] text-white/30">
                            Command Center
                        </p>
                    </Link>
                    {/* Mobile Close Button inside Sidebar */}
                    <button onClick={() => setIsOpen(false)} className="md:hidden text-white/50 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation Section */}
                <nav className="flex-1 space-y-2">
                    {navLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;

                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`flex items-center gap-3 p-3 rounded-edge text-xs font-bold uppercase tracking-widest transition-all ${isActive
                                        ? "bg-edge-primary text-white shadow-lg shadow-edge-primary/20"
                                        : "text-white/50 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <Icon size={18} />
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer Actions */}
                <div className="pt-6 border-t border-white/5 space-y-2">
                    <Link
                        href="/"
                        className="flex items-center gap-3 p-3 text-white/30 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors"
                    >
                        <Home size={14} /> View Storefront
                    </Link>

                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 p-3 text-red-400 text-xs font-bold uppercase tracking-widest hover:bg-red-500/10 rounded-edge transition-colors"
                    >
                        <LogOut size={16} /> Disconnect
                    </button>
                </div>
            </aside>
        </>
    );
}