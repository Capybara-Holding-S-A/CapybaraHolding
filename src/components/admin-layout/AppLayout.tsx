import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useStore } from '@/lib/store';

export default function AppLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { theme } = useStore();

    // Apply persisted theme on initial mount
    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    return (
        <div className="min-h-screen bg-background font-sans text-foreground flex">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <main className="flex-1 lg:ml-64 p-4 sm:p-6 lg:p-8 overflow-y-auto h-screen bg-muted/30">
                {/* Mobile hamburger */}
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="lg:hidden mb-4 p-2 rounded-lg border bg-card shadow-sm hover:bg-muted"
                >
                    <Menu className="w-5 h-5" />
                </button>
                <div className="max-w-7xl mx-auto">
                    <Header />
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
