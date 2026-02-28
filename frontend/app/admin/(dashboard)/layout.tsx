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
            router.push("/admin/login");
        }
    }, [isLoading, isAuthenticated, router]);

    if (isLoading) {
        return (
            <div className="h-screen flex items-center justify-center bg-white">
                <div className="text-[10px] font-black uppercase tracking-[0.5em] animate-pulse">
                    Verifying Credentials...
                </div>
            </div>
        );
    }

    if (!isAuthenticated) return null;

    return (
        <div className="flex min-h-screen bg-white">
            <Sidebar />
            <div className="flex-1 overflow-x-hidden">
                {children}
            </div>
        </div>
    );
}