"use client";
import { SearchX, ArrowRight, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface EmptyStateProps {
    title: string;
    subtitle: string;
    showReset?: boolean;
}

export default function EmptyState({ title, subtitle, showReset = true }: EmptyStateProps) {
    const router = useRouter();

    return (
        <div className="flex flex-col items-center justify-center py-24 px-6 text-center animate-in fade-in zoom-in duration-500">
            {/* Icon with Brand Accent */}
            <div className="relative mb-8">
                <div className="absolute inset-0 bg-edge-primary/10 blur-3xl rounded-full" />
                <div className="relative bg-white border border-edge-base p-8 rounded-full shadow-sm">
                    <SearchX size={48} className="text-edge-charcoal/20" />
                </div>
            </div>

            {/* Text Content */}
            <h3 className="font-heading text-2xl font-black uppercase italic text-edge-charcoal mb-3 tracking-tighter">
                {title}
            </h3>
            <p className="text-edge-charcoal/50 max-w-sm font-medium text-sm leading-relaxed mb-10">
                {subtitle}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
                {showReset && (
                    <button
                        onClick={() => router.push('/catalog')}
                        className="btn-secondary flex items-center justify-center gap-2 px-8 py-4 text-xs tracking-widest uppercase"
                    >
                        <RotateCcw size={16} /> Clear All Filters
                    </button>
                )}
                <Link
                    href="/"
                    className="flex items-center justify-center gap-2 px-8 py-4 border border-edge-base rounded-edge text-xs font-black uppercase tracking-widest text-edge-charcoal hover:border-edge-primary transition-all"
                >
                    Back to Home <ArrowRight size={16} />
                </Link>
            </div>
        </div>
    );
}