"use client";
import { useEffect } from "react";
import { X, AlertCircle, CheckCircle2, Info } from "lucide-react";

export type ToastType = "success" | "error" | "info";

interface ToastProps {
    message: string;
    type: ToastType;
    onClose: () => void;
}

export default function Toast({ message, type, onClose }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(onClose, 5000); // Auto-hide after 5 seconds
        return () => clearTimeout(timer);
    }, [onClose]);

    const styles = {
        success: "bg-edge-secondary border-edge-secondary text-white",
        error: "bg-red-600 border-red-600 text-white",
        info: "bg-edge-charcoal border-edge-charcoal text-white",
    };

    const icons = {
        success: <CheckCircle2 size={18} />,
        error: <AlertCircle size={18} />,
        info: <Info size={18} />,
    };

    return (
        <div className={`fixed bottom-8 right-8 z-[100] flex items-center gap-3 px-6 py-4 rounded-edge shadow-2xl border animate-in slide-in-from-right-10 duration-300 ${styles[type]}`}>
            {icons[type]}
            <p className="text-xs font-black uppercase tracking-widest">{message}</p>
            <button onClick={onClose} className="ml-4 hover:opacity-50 transition-opacity">
                <X size={16} />
            </button>
        </div>
    );
}