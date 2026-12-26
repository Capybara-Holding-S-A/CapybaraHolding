import { DollarSign, CheckCircle, AlertCircle, CalendarClock } from "lucide-react"

export function PaymentStats({ payments }: { payments: { status: string; value: number; dueDate: string; client: string }[] }) {
    const pendingPayments = payments.filter(p => p.status === 'Pendente' || p.status === 'Atrasado');

    const totalPending = pendingPayments.reduce((acc, curr) => acc + curr.value, 0);

    const totalPaid = payments
        .filter(p => p.status === 'Pago')
        .reduce((acc, curr) => acc + curr.value, 0);

    // Dynamically find next due date
    const nextDue = pendingPayments
        .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())[0];

    const formatDate = (dateStr: string) => {
        const d = new Date(dateStr);
        return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
    };

    return (
        <div className="grid gap-4 md:grid-cols-3 mb-8">
            {/* Total Pendente */}
            <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-red-500/5 via-background to-background p-6 rounded-2xl group hover:shadow-md transition-all duration-300">
                <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                    <AlertCircle className="w-32 h-32 text-red-500" />
                </div>
                <div className="relative z-10 flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-red-500/10 text-red-600 dark:text-red-400 rounded-xl shadow-inner">
                            <AlertCircle className="w-5 h-5" />
                        </div>
                        <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-xs">Total Pendente</h3>
                    </div>
                </div>
                <div className="relative z-10">
                    <div className="text-3xl font-bold font-heading text-foreground">
                        R$ {totalPending.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 font-medium">
                        Valor total aguardando pagamento
                    </p>
                </div>
            </div>

            {/* Total Pago */}
            <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-emerald-500/5 via-background to-background p-6 rounded-2xl group hover:shadow-md transition-all duration-300">
                <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                    <CheckCircle className="w-32 h-32 text-emerald-500" />
                </div>
                <div className="relative z-10 flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl shadow-inner">
                            <CheckCircle className="w-5 h-5" />
                        </div>
                        <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-xs">Total Pago</h3>
                    </div>
                </div>
                <div className="relative z-10">
                    <div className="text-3xl font-bold font-heading text-foreground">
                        R$ {totalPaid.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 font-medium">
                        Receitas já confirmadas
                    </p>
                </div>
            </div>

            {/* Próximo Vencimento */}
            <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-amber-500/5 via-background to-background p-6 rounded-2xl group hover:shadow-md transition-all duration-300">
                <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                    <CalendarClock className="w-32 h-32 text-amber-500" />
                </div>
                <div className="relative z-10 flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl shadow-inner">
                            <DollarSign className="w-5 h-5" />
                        </div>
                        <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-xs">A Vencer</h3>
                    </div>
                </div>
                <div className="relative z-10">
                    {nextDue ? (
                        <>
                            <div className="flex items-baseline gap-2">
                                <div className="text-3xl font-bold font-heading text-amber-600 dark:text-amber-500">
                                    {formatDate(nextDue.dueDate)}
                                </div>
                                <div className="text-sm font-semibold text-muted-foreground">
                                    R$ {nextDue.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2 font-medium truncate" title={nextDue.client}>
                                {nextDue.client}
                            </p>
                        </>
                    ) : (
                        <>
                            <div className="text-3xl font-bold font-heading text-muted-foreground border-b-2 border-dashed border-muted-foreground/30 inline-block pb-1">
                                —
                            </div>
                            <p className="text-xs text-muted-foreground mt-2 font-medium">
                                Nenhuma fatura pendente
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
