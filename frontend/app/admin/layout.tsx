// app/admin/layout.tsx
import { AdminProvider } from "@/context/AdminContext";

export default function RootAdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <AdminProvider>
            {/* No Sidebar here! Just the provider logic */}
            {children}
        </AdminProvider>
    );
}