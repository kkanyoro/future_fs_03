"use client";
import Sidebar from "@/components/admin/Sidebar";
import { useAdmin } from "@/context/AdminContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading } = useAdmin();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.replace("/admin/login"); // Using replace instead of push prevents going back to a dead page
        }
    }, [isLoading, isAuthenticated, router]);

    // Show a loader while checking the token
    if (isLoading) {
        return (
            <div className="h-screen flex items-center justify-center bg-white">
                <div className="text-[10px] font-black uppercase tracking-[0.5em] animate-pulse text-edge-charcoal">
                    Verifying Terminal Access...
                </div>
            </div>
        );
    }

    // If not authenticated, return null immediately
    if (!isAuthenticated) {
        return null;
    }

    // Only render the dashboard if the token is proven valid
    return (
        <div className="flex min-h-screen bg-white">
            <Sidebar />
            <main className="flex-1 overflow-x-hidden">
                {children}
            </main>
        </div>
    );
}