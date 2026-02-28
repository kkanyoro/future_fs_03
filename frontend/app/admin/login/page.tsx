"use client";
import { useState } from "react";
import { useAdmin } from "@/context/AdminContext";
import { Lock, ArrowRight, ShieldCheck, Loader2 } from "lucide-react";
import Image from "next/image";

export default function AdminLoginPage() {
    const { login } = useAdmin();
    const [password, setPassword] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");

        try {
            await login(password);
            // login function redirects to /admin/dashboard on success
        } catch (err: any) {
            setStatus("error");
            setErrorMessage(err.message || "Invalid Access Key");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-edge-charcoal px-4 relative overflow-hidden">
            {/* Background Decorative Glows */}
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-edge-primary/5 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-edge-secondary/5 blur-[120px] rounded-full" />

            <div className="w-full max-w-md z-10">
                {/* Logo & Header */}
                <div className="text-center mb-10">
                    <div className="inline-block p-4 rounded-full bg-white/5 border border-white/10 mb-6">
                        <ShieldCheck className="text-edge-primary w-8 h-8" />
                    </div>
                    <h1 className="font-heading text-3xl font-black text-white uppercase italic tracking-tighter">
                        Terminal <span className="text-edge-primary">Access</span>
                    </h1>
                    <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mt-2">
                        Edgewalk Command Center
                    </p>
                </div>

                {/* Login Form */}
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-8 rounded-edge shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-white/60 ml-1">
                                Admin Access Key
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-edge py-4 pl-12 pr-4 text-white focus:outline-none focus:border-edge-primary transition-all placeholder:text-white/10"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        {status === "error" && (
                            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-edge flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                                <span className="text-[10px] font-bold text-red-400 uppercase tracking-tight">
                                    {errorMessage}
                                </span>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={status === "loading"}
                            className="w-full btn-primary py-5 text-xs tracking-[0.3em] flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                        >
                            {status === "loading" ? (
                                <Loader2 className="animate-spin" size={18} />
                            ) : (
                                <>
                                    Authenticate <ArrowRight size={18} />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Footer Link */}
                <div className="mt-8 text-center">
                    <button
                        onClick={() => window.location.href = '/'}
                        className="text-[10px] font-black text-white/20 uppercase tracking-widest hover:text-white/60 transition-colors"
                    >
                        Return to Public Storefront
                    </button>
                </div>
            </div>
        </div>
    );
}