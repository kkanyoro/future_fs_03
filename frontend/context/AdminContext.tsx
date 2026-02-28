"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface AdminContextType {
    token: string | null;
    isAuthenticated: boolean;
    login: (password: string) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    // Check for existing token on mount
    useEffect(() => {
        const savedToken = localStorage.getItem('edgewalk_admin_token');
        if (savedToken) setToken(savedToken);
        setIsLoading(false);
    }, []);

    // Login Function
    const login = async (password: string) => {
        const res = await fetch(`${API_URL}/admin/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password }),
        });

        const data = await res.json();

        if (res.ok) {
            localStorage.setItem('edgewalk_admin_token', data.token);
            setToken(data.token);
            router.push('/admin/dashboard');
        } else {
            throw new Error(data.message || "Login failed");
        }
    };

    // Logout Function
    const logout = () => {
        localStorage.removeItem('edgewalk_admin_token');
        setToken(null);
        router.push('/admin/login');
    };

    return (
        <AdminContext.Provider value={{
            token,
            isAuthenticated: !!token,
            login,
            logout,
            isLoading
        }}>
            {children}
        </AdminContext.Provider>
    );
}

export const useAdmin = () => {
    const context = useContext(AdminContext);
    if (!context) throw new Error("useAdmin must be used within an AdminProvider");
    return context;
};