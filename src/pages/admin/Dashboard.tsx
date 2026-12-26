import { SummaryCards } from '@/features/dashboard/components/SummaryCards';
import { RevenueChart } from '@/features/dashboard/components/RevenueChart';
import { RecentActivity } from '@/features/dashboard/components/RecentActivity';
import { MonthlyReportButton } from '@/features/dashboard/components/MonthlyReportPDF';
import { PaymentCalendar } from '@/features/dashboard/components/PaymentCalendar';
import { CashFlowForecastChart } from '@/features/dashboard/components/CashFlowForecastChart';
import { PaymentReminder } from '@/features/payments/components/PaymentReminder';
import { useStore } from '@/lib/store';
import { useEffect, useRef, useMemo } from 'react';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Globe, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Dashboard() {
    const { clients, projects, payments, maintenances, expenses } = useStore();
    const hasShownNotif = useRef(false);

    const totalReceived = payments
        .filter(p => p.status === 'Pago')
        .reduce((acc, curr) => acc + curr.value, 0);

    const totalPending = payments
        .filter(p => p.status === 'Pendente' || p.status === 'Atrasado')
        .reduce((acc, curr) => acc + curr.value, 0);

    // Calculate Total Expenses and Profit
    const totalExpenses = expenses.reduce((acc, curr) => acc + curr.value, 0);
    const netProfit = totalReceived - totalExpenses;

    const activeClients = clients.filter(c => c.status === 'Ativo').length;
    const activeProjects = projects.filter(p => p.status === 'Em Desenvolvimento' || p.status === 'Aguardando Aprovação').length;

    // Maintenance revenue
    const activeMaintenances = maintenances.filter(m => m.status === 'Ativo');
    const maintenanceRevenue = activeMaintenances.reduce((sum, m) => sum + m.monthlyFee, 0);

    // Payment due alerts
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const overduePayments = payments.filter(p => {
        if (p.status === 'Pago') return false;
        const due = new Date(p.dueDate + 'T12:00:00');
        return due < today;
    });

    // Domain expiry alerts (30 days or less)
    const expiringDomains = activeMaintenances.filter(m => {
        if (!m.domainExpiryDate) return false;
        const expiry = new Date(m.domainExpiryDate + 'T12:00:00');
        const diffTime = expiry.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays <= 30; // Shows also if already expired (diffDays <= 0)
    }).sort((a, b) => {
        const dateA = new Date(a.domainExpiryDate! + 'T12:00:00').getTime();
        const dateB = new Date(b.domainExpiryDate! + 'T12:00:00').getTime();
        return dateA - dateB;
    });

    // Calculate dynamic revenue data (Last 6 months)
    const revenueData = useMemo(() => {
        const months: { name: string, monthIndex: number, year: number, projectRevenue: number, maintenanceRevenue: number, total: number }[] = [];
        for (let i = 5; i >= 0; i--) {
            const d = new Date();
            d.setMonth(d.getMonth() - i);
            months.push({
                name: d.toLocaleString('pt-BR', { month: 'short' }).toUpperCase(),
                monthIndex: d.getMonth(),
                year: d.getFullYear(),
                projectRevenue: 0,
                maintenanceRevenue: 0,
                total: 0
            });
        }

        payments.forEach(p => {
            if (p.status === 'Pago' && p.paidDate) {
                const paidDate = new Date(p.paidDate + 'T12:00:00');
                const monthIdx = paidDate.getMonth();
                const year = paidDate.getFullYear();

                const monthData = months.find(m => m.monthIndex === monthIdx && m.year === year);
                if (monthData) {
                    if (p.maintenanceId) {
                        monthData.maintenanceRevenue += p.value;
                    } else {
                        monthData.projectRevenue += p.value;
                    }
                    monthData.total += p.value;
                }
            }
        });

        return months.map(({ name, projectRevenue, maintenanceRevenue, total }) => ({ name, projectRevenue, maintenanceRevenue, total }));
    }, [payments]);

    // Calculate forecast data (Next 6 months)
    const forecastData = useMemo(() => {
        const months: { name: string, monthIndex: number, year: number, projectRevenue: number, maintenanceRevenue: number, total: number }[] = [];

        // Prepare next 6 months structure
        for (let i = 0; i < 6; i++) {
            const d = new Date(today);
            d.setMonth(d.getMonth() + i);
            months.push({
                name: d.toLocaleString('pt-BR', { month: 'short' }).toUpperCase(),
                monthIndex: d.getMonth(),
                year: d.getFullYear(),
                projectRevenue: 0,
                maintenanceRevenue: 0,
                total: 0
            });
        }

        // 1. Adds Active Maintenance fees to EVERY future month
        activeMaintenances.forEach(m => {
            months.forEach(monthData => {
                monthData.maintenanceRevenue += m.monthlyFee;
                monthData.total += m.monthlyFee;
            });
        });

        // 2. Adds Pending Project Payments to their specific due month
        payments.forEach(p => {
            if (p.status !== 'Pago' && !p.maintenanceId) { // Only pending/overdue PROJECT installments
                const dueDate = new Date(p.dueDate + 'T12:00:00');

                // If it's overdue, bundle it in the CURRENT month (index 0)
                if (dueDate < today) {
                    months[0].projectRevenue += p.value;
                    months[0].total += p.value;
                } else {
                    const monthIdx = dueDate.getMonth();
                    const year = dueDate.getFullYear();

                    const monthData = months.find(m => m.monthIndex === monthIdx && m.year === year);
                    if (monthData) {
                        monthData.projectRevenue += p.value;
                        monthData.total += p.value;
                    }
                }
            }
        });

        return months.map(({ name, projectRevenue, maintenanceRevenue, total }) => ({ name, projectRevenue, maintenanceRevenue, total }));
    }, [payments, activeMaintenances, today]);

    // Toast notification for overdue payments on load
    useEffect(() => {
        if (hasShownNotif.current) return;
        hasShownNotif.current = true;

        if (overduePayments.length > 0) {
            toast.warning(`⚠️ Você tem ${overduePayments.length} pagamento(s) atrasado(s)!`, {
                duration: 6000,
                description: `Total: R$ ${overduePayments.reduce((s, p) => s + p.value, 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
            });
        }
    }, []);

    const summaryData = {
        totalReceived,
        totalPending,
        activeClients,
        activeProjects,
        maintenanceRevenue,
        activeMaintenances: activeMaintenances.length,
        overduePayments: overduePayments.length,
        totalExpenses,
        netProfit,
    };

    const recentProjects = projects.slice(0, 5);
    const pendingPayments = payments.filter(p => p.status === 'Pendente' || p.status === 'Atrasado').slice(0, 5);

    const exportToCSV = (type: 'payments' | 'clients' | 'projects') => {
        let csvContent = '';
        let filename = '';

        if (type === 'payments') {
            const headers = ['Cliente', 'Projeto', 'Valor', 'Status', 'Vencimento', 'Pagamento'];
            const rows = payments.map(p => [
                p.client, p.project, p.value.toString(), p.status, p.dueDate, p.paidDate || ''
            ]);
            csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
            filename = 'pagamentos';
        } else if (type === 'clients') {
            const headers = ['Nome', 'Email', 'Telefone', 'Tipo', 'Status'];
            const rows = clients.map(c => [
                c.name, c.email, c.phone, c.type, c.status
            ]);
            csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
            filename = 'clientes';
        } else if (type === 'projects') {
            const headers = ['Nome', 'Cliente', 'Valor', 'Status', 'Progresso', 'Prazo'];
            const rows = projects.map(p => [
                p.name, p.client, p.value.toString(), p.status, p.progress.toString(), p.deadline
            ]);
            csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
            filename = 'projetos';
        }

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-end gap-2">
                <div className="relative group">
                    <Button variant="outline" size="sm" className="gap-2">
                        <Download className="h-4 w-4" />
                        Exportar CSV
                    </Button>
                    <div className="absolute right-0 top-full mt-1 bg-background border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 min-w-[160px]">
                        <button onClick={() => exportToCSV('payments')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted rounded-t-lg">Pagamentos</button>
                        <button onClick={() => exportToCSV('clients')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted">Clientes</button>
                        <button onClick={() => exportToCSV('projects')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted rounded-b-lg">Projetos</button>
                    </div>
                </div>
                <MonthlyReportButton />
            </div>
            <SummaryCards data={summaryData} />

            {/* Payment Due Alerts (Overdue Only) - Upcoming now in Calendar */}
            {overduePayments.length > 0 && (
                <Card className="border-red-500/20 bg-linear-to-br from-red-500/5 via-background to-background shadow-sm overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-bl-full pointer-events-none -z-10 blur-2xl" />
                    <CardHeader className="pb-3 border-b border-red-500/10">
                        <CardTitle className="text-base flex items-center gap-2 text-red-600 dark:text-red-400">
                            <div className="p-1.5 bg-red-500/10 rounded-md">
                                <AlertTriangle className="h-4 w-4" />
                            </div>
                            Ação Requerida: Pagamentos Atrasados
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 pt-4 relative z-10">
                        {overduePayments.map(p => (
                            <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-background/50 backdrop-blur-sm border border-red-500/10 hover:bg-red-500/5 transition-colors shadow-sm">
                                <div className="flex items-center gap-3">
                                    <Badge variant="destructive" className="text-[10px] tracking-widest px-2 py-0.5">ATRASADO</Badge>
                                    <span className="text-sm font-semibold">{p.client}</span>
                                    <span className="text-xs text-muted-foreground font-medium hidden sm:inline-block">
                                        — {p.project}
                                        {p.installmentNumber && ` (${p.installmentNumber}/${p.installmentTotal})`}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-red-600 dark:text-red-400">R$ {p.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                                        <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">Venceu {new Date(p.dueDate + 'T12:00:00').toLocaleDateString('pt-BR')}</p>
                                    </div>
                                    <PaymentReminder payment={p} />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            )}

            {/* Domain Expiry Alerts */}
            {expiringDomains.length > 0 && (
                <Card className="border-amber-500/20 bg-linear-to-br from-amber-500/5 via-background to-background shadow-sm overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full pointer-events-none -z-10 blur-2xl" />
                    <CardHeader className="pb-3 border-b border-amber-500/10">
                        <CardTitle className="text-base flex items-center gap-2 text-amber-600 dark:text-amber-400">
                            <div className="p-1.5 bg-amber-500/10 rounded-md">
                                <Globe className="h-4 w-4" />
                            </div>
                            Atenção: Domínios Vencendo
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 pt-4 relative z-10">
                        {expiringDomains.map(m => {
                            const expiry = new Date(m.domainExpiryDate! + 'T12:00:00');
                            const diffDays = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                            const isExpired = diffDays < 0;

                            return (
                                <div key={`domain-${m.id}`} className="flex items-center justify-between p-3 rounded-xl bg-background/50 backdrop-blur-sm border border-amber-500/10 hover:bg-amber-500/5 transition-colors shadow-sm">
                                    <div className="flex items-center gap-3">
                                        <Badge variant={isExpired ? "destructive" : "secondary"} className={!isExpired ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-none px-2 py-0.5" : "text-[10px] tracking-widest px-2 py-0.5"}>
                                            {isExpired ? 'EXPIRADO' : `${diffDays} DIAS`}
                                        </Badge>
                                        <span className="text-sm font-semibold">{m.siteUrl || m.clientName}</span>
                                        <span className="text-xs text-muted-foreground font-medium hidden sm:inline-block">
                                            — {m.clientName}
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <p className={`text-sm font-bold ${isExpired ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}`}>
                                            {isExpired ? 'Já Venceu' : `Vence em ${diffDays} dia(s)`}
                                        </p>
                                        <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">{expiry.toLocaleDateString('pt-BR')}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <RevenueChart data={revenueData} />
                <PaymentCalendar />
            </div>

            <div className="grid gap-4 lg:grid-cols-7">
                <CashFlowForecastChart data={forecastData} />
                <Card className="col-span-3 lg:col-span-3 border-primary/20 bg-linear-to-br from-primary/5 via-background to-background shadow-sm relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(124,58,237,0.03)_25%,rgba(124,58,237,0.03)_50%,transparent_50%,transparent_75%,rgba(124,58,237,0.03)_75%,rgba(124,58,237,0.03)_100%)] bg-size-[1rem_1rem] -z-10" />
                    <CardHeader className="pb-3 border-b border-primary/10">
                        <CardTitle className="text-primary flex items-center gap-2">
                            A Estratégia de Caixa
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-foreground/80 p-6 leading-relaxed flex flex-col justify-center h-[calc(100%-4rem)]">
                        <p className="mb-4">O gráfico <strong>Cash Flow</strong> reflete seu cenário de entradas financeiras provisionadas para o próximo semestre.</p>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 bg-background/50 p-3 rounded-lg border border-border/50 shadow-sm backdrop-blur-sm">
                                <div className="w-3 h-3 rounded-full bg-emerald-500 mt-1 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                <div>
                                    <strong className="text-emerald-600 dark:text-emerald-400 block mb-0.5 font-heading">Base Recorrente (Manutenções)</strong>
                                    <p className="text-xs text-muted-foreground leading-snug">Soma de todos os contratos ativos que sustentam a operação e cobrem seus custos fixos mensalmente.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 bg-background/50 p-3 rounded-lg border border-border/50 shadow-sm backdrop-blur-sm">
                                <div className="w-3 h-3 rounded-full bg-purple-500 mt-1 shrink-0 shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
                                <div>
                                    <strong className="text-purple-600 dark:text-purple-400 block mb-0.5 font-heading">Faturamento Variável (Projetos)</strong>
                                    <p className="text-xs text-muted-foreground leading-snug">Parcelas agendadas de projetos pontuais que configuram sua margem de lucro escalável. Pagamentos atrasados acumulam no mês atual.</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <RecentActivity
                projects={recentProjects}
                payments={pendingPayments}
            />
        </div>
    );
}
