import { LayoutDashboard, Users, FolderKanban, DollarSign, FileText, Receipt, Wrench, Settings, X, Wallet, Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Clientes', path: '/clients', icon: Users },
    { name: 'Projetos', path: '/projects', icon: FolderKanban },
    { name: 'Contratos', path: '/contracts', icon: FileText },
    { name: 'Pagamentos', path: '/payments', icon: DollarSign },
    { name: 'Orçamentos', path: '/budgets', icon: FileText },
    { name: 'Recibos/Notas', path: '/receipts', icon: Receipt },
    { name: 'Manutenção', path: '/maintenance', icon: Wrench },
    { name: 'Domínios', path: '/domains', icon: Globe },
    { name: 'Despesas', path: '/expenses', icon: Wallet },
    { name: 'Meu Perfil', path: '/profile', icon: Settings },
];

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
    const location = useLocation();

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
                <div className="p-6 border-b border-border flex items-center justify-between">
                    <h1 className="text-2xl font-bold font-heading bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
                        DevManager
                    </h1>
                    <button onClick={onClose} className="lg:hidden text-muted-foreground hover:text-foreground">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group font-medium text-sm",
                                    isActive
                                        ? "bg-primary/10 text-primary shadow-sm"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <div className={cn(
                                    "p-1.5 rounded-full transition-colors",
                                    isActive ? "bg-primary/20" : "bg-muted group-hover:bg-muted/80"
                                )}>
                                    <Icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-muted-foreground")} />
                                </div>
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-border">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-linear-to-r from-primary to-blue-600 flex items-center justify-center text-primary font-bold text-sm">
                            DV
                        </div>
                        <div>
                            <p className="text-sm font-medium">Dev Freelancer</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
