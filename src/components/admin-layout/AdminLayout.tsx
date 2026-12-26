import { Outlet, useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Menu, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useStore } from '@/lib/store';

export default function AppLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { fetchAppData } = useStore();

    useEffect(() => {
        const checkAuth = async () => {
            const { data: { session } } = await supabase.auth.getSession();

            if (!session) {
                navigate('/login');
                return;
            }
            if (session.user.email !== import.meta.env.VITE_ADMIN_EMAIL) {
                navigate('/cliente');
                return;
            }

            // User is admin, fetch data
            try {
                await fetchAppData();
            } catch (e) {
                console.error("Error fetching app data:", e);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();

        const { data: authListener } = supabase.auth.onAuthStateChange(
            (event, session) => {
                if (event === 'SIGNED_OUT' || !session) {
                    navigate('/login');
                } else if (session.user.email !== import.meta.env.VITE_ADMIN_EMAIL) {
                    navigate('/cliente');
                }
            }
        );

        return () => {
            authListener.subscription.unsubscribe();
        };
    }, [navigate, fetchAppData]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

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
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

