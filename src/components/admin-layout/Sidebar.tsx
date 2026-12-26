import { LayoutDashboard, Users, FolderKanban, DollarSign, FileText, Receipt, Wrench, Settings, X, Wallet, Globe, LogOut, BarChart3, Megaphone } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase';
import { useStore } from '@/lib/store';

const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Clientes', path: '/admin/clients', icon: Users },
    { name: 'Projetos', path: '/admin/projects', icon: FolderKanban },
    { name: 'Contratos', path: '/admin/contracts', icon: FileText },
    { name: 'Pagamentos', path: '/admin/payments', icon: DollarSign },
    { name: 'Orçamentos', path: '/admin/budgets', icon: FileText },
    { name: 'Recibos/Notas', path: '/admin/receipts', icon: Receipt },
    { name: 'Manutenção', path: '/admin/maintenance', icon: Wrench },
    { name: 'Domínios', path: '/admin/domains', icon: Globe },
    { name: 'Social Media', path: '/admin/social', icon: Megaphone, color: 'text-violet-600' },
    { name: 'Despesas', path: '/admin/expenses', icon: Wallet },
    { name: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
    { name: 'Meu Perfil', path: '/admin/profile', icon: Settings },
];

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
    const { profile } = useStore();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/login');
    };

    return (
        <>
            {/* Overlay for mobile */}
            {open && (
                <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} />
            )}

            <aside className={cn(
                "w-64 bg-card border-r border-border h-screen fixed left-0 top-0 flex flex-col z-50 transition-transform duration-300",
                "lg:translate-x-0",
                open ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="p-5 border-b border-border flex items-center justify-between">
                    <div className="flex flex-col gap-0.5">
                        <img
                            src="/logo.png"
                            alt="Capybara Holding"
                            className="h-8 w-auto object-contain"
                        />
                        <span className="text-[10px] text-muted-foreground font-medium tracking-wide uppercase">Gestão de Clientes &amp; Projetos</span>
                    </div>
                    <button onClick={onClose} className="lg:hidden text-muted-foreground hover:text-foreground">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                    {navItems.map((item) => {
                        const isActive = item.path === '/admin'
                            ? location.pathname === '/admin'
                            : location.pathname.startsWith(item.path);
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group font-medium text-sm",
                                    isActive
                                        ? item.color ? `${item.color} bg-violet-500/10 shadow-sm` : "bg-primary/10 text-primary shadow-sm"
                                        : item.color ? `${item.color} hover:bg-violet-500/10` : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <div className={cn(
                                    "p-1.5 rounded-full transition-colors",
                                    isActive ? item.color ? "bg-violet-500/20" : "bg-primary/20" : item.color ? "bg-violet-500/10" : "bg-muted group-hover:bg-muted/80"
                                )}>
                                    <Icon className={cn("w-4 h-4", isActive ? item.color || "text-primary" : item.color ? item.color : "text-muted-foreground")} />
                                </div>
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-border space-y-4">
                    <div className="flex items-center gap-3">
                        {(profile.logoUrl || '/logo.png') ? (
                            <img src={profile.logoUrl || '/logo.png'} alt="logo" className="h-8 w-8 rounded-lg object-contain border bg-white p-0.5" />
                        ) : (
                            <div className="h-8 w-8 rounded-lg bg-linear-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                                {(profile.name || 'CH').slice(0, 2).toUpperCase()}
                            </div>
                        )}
                        <div>
                            <p className="text-sm font-medium truncate max-w-[140px]">{profile.name || 'Capybara Holding'}</p>
                            <p className="text-xs text-muted-foreground">Administrador</p>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all duration-200 font-medium text-sm"
                    >
                        <LogOut className="w-4 h-4" />
                        Sair do Sistema
                    </button>
                </div>
            </aside>
        </>
    );
}
