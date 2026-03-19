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

    // Check for existing token and validate expiration
    useEffect(() => {
        const savedToken = localStorage.getItem('edgewalk_admin_token');

        if (savedToken) {
            try {
                // Decode the JWT payload to check the expiration date
                const payload = JSON.parse(atob(savedToken.split('.')[1]));
                const isExpired = payload.exp * 1000 < Date.now();

                if (!isExpired) {
                    setToken(savedToken);
                } else {
                    localStorage.removeItem('edgewalk_admin_token');
                }
            } catch (error) {
                // If the token is corrupted or tampered with
                localStorage.removeItem('edgewalk_admin_token');
            }
        }
        setIsLoading(false);
    }, []);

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