"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdmin } from "@/context/AdminContext";
import { TrendingUp, Package, ShoppingBag, LogOut, Home } from "lucide-react";

export default function Sidebar() {
    const pathname = usePathname();
    const { logout } = useAdmin();

    const navLinks = [
        { name: "Overview", href: "/admin/dashboard", icon: TrendingUp },
        { name: "Inventory", href: "/admin/inventory", icon: Package },
        { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
    ];

    return (
        <aside className="w-64 bg-edge-charcoal text-white flex flex-col p-6 hidden md:flex sticky top-0 h-screen border-r border-white/5">
            {/* Brand Section */}
            <div className="mb-12">
                <Link href="/admin/dashboard" className="group">
                    <h2 className="font-heading text-xl font-black italic uppercase text-edge-primary transition-colors group-hover:text-white">
                        Edgewalk
                    </h2>
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-white/30">
                        Command Center
                    </p>
                </Link>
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
    );
}