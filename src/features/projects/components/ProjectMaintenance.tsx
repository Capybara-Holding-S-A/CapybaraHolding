import { useStore } from "@/lib/store";
import { DollarSign, Calendar, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import { Card } from "@/components/ui/card";

export function ProjectMaintenance({ clientId }: { clientId: string }) {
    const { payments, maintenances } = useStore();

    // Find all maintenance payments for this client
    const maintenancePayments = payments
        .filter(p => p.clientId === clientId && p.project === 'Manutenção / Hospedagem')
        .sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime());

    // Find active maintenances for this client
    const activeMaintenances = maintenances.filter(m => m.clientId === clientId && m.status === 'Ativo');

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Pago': return <CheckCircle className="w-4 h-4 text-emerald-500" />;
            case 'Pendente': return <Clock className="w-4 h-4 text-amber-500" />;
            case 'Atrasado': return <AlertCircle className="w-4 h-4 text-red-500" />;
            default: return <Clock className="w-4 h-4 text-slate-500" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Pago': return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
            case 'Pendente': return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
            case 'Atrasado': return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20';
            default: return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20';
        }
    };

    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
                <Card className="p-4 bg-primary/5 border-primary/10">
                    <div className="text-sm text-muted-foreground mb-1">Contratos Ativos</div>
                    <div className="text-2xl font-bold text-foreground">
                        {activeMaintenances.length}
                    </div>
                </Card>
                <Card className="p-4 bg-primary/5 border-primary/10">
                    <div className="text-sm text-muted-foreground mb-1">Total de Faturas</div>
                    <div className="text-2xl font-bold text-foreground">
                        {maintenancePayments.length}
                    </div>
                </Card>
            </div>

            <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-primary" />
                    Histórico de Faturas
                </h3>

                {maintenancePayments.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground border rounded-xl bg-muted/30">
                        Nenhuma fatura de manutenção encontrada para este cliente.
                    </div>
                ) : (
                    <div className="h-[400px] pr-4 overflow-y-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
                        <div className="space-y-3">
                            {maintenancePayments.map(payment => (
                                <div key={payment.id} className="flex items-center justify-between p-4 rounded-xl border bg-card hover:border-primary/50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-primary/10 p-2.5 rounded-lg">
                                            {getStatusIcon(payment.status)}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-foreground">
                                                Fatura Manutenção
                                            </div>
                                            <div className="flex items-center text-xs text-muted-foreground mt-1 gap-1">
                                                <Calendar className="w-3 h-3" />
                                                Vencimento: {new Date(payment.dueDate).toLocaleDateString('pt-BR')}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-foreground">
                                            R$ {payment.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                        </div>
                                        <Badge variant="outline" className={`mt-1 text-xs ${getStatusColor(payment.status)}`}>
                                            {payment.status}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
