import { Clock, ServerCog, FolderKanban, AlertTriangle, ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";

interface SummaryData {
    totalReceived: number;
    totalPending: number;
    activeClients: number;
    activeProjects: number;
    maintenanceRevenue: number;
    activeMaintenances: number;
    overduePayments: number;
    totalExpenses: number;
    netProfit: number;
}

export function SummaryCards({ data }: { data: SummaryData }) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {/* Total Recebido */}
            <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-emerald-500/5 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                    <ArrowUpRight className="w-24 h-24 text-emerald-500" />
                </div>
                <div className="relative z-10 flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg shadow-inner">
                            <ArrowUpRight className="w-4 h-4" />
                        </div>
                        <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Total Recebido</h3>
                    </div>
                </div>
                <div className="relative z-10 mt-1">
                    <div className="text-xl lg:text-2xl font-bold font-heading text-foreground">
                        R$ {data.totalReceived.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 font-medium">
                        Pagamentos confirmados
                    </p>
                </div>
            </div>

            {/* Despesas Totais */}
            <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-red-500/5 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                    <ArrowDownRight className="w-24 h-24 text-red-500" />
                </div>
                <div className="relative z-10 flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg shadow-inner">
                            <ArrowDownRight className="w-4 h-4" />
                        </div>
                        <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Despesas Totais</h3>
                    </div>
                </div>
                <div className="relative z-10 mt-1">
                    <div className="text-xl lg:text-2xl font-bold font-heading text-red-600 dark:text-red-400">
                        R$ {data.totalExpenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 font-medium">
                        Custos operacionais
                    </p>
                </div>
            </div>

            {/* Lucro Líquido */}
            <div className={`relative overflow-hidden border shadow-sm p-5 rounded-2xl group hover:shadow-md transition-all duration-300 ${data.netProfit >= 0 ? 'border-emerald-500/20 bg-linear-to-br from-emerald-500/10 via-background to-background' : 'border-red-500/20 bg-linear-to-br from-red-500/10 via-background to-background'}`}>
                <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                    <Wallet className={`w-24 h-24 ${data.netProfit >= 0 ? 'text-emerald-500' : 'text-red-500'}`} />
                </div>
                <div className="relative z-10 flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className={`p-2 rounded-lg shadow-inner ${data.netProfit >= 0 ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400' : 'bg-red-500/20 text-red-700 dark:text-red-400'}`}>
                            <Wallet className="w-4 h-4" />
                        </div>
                        <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Lucro Líquido</h3>
                    </div>
                </div>
                <div className="relative z-10 mt-1">
                    <div className={`text-xl lg:text-2xl font-bold font-heading ${data.netProfit >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
                        R$ {data.netProfit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 font-medium">
                        Receita - Despesas
                    </p>
                </div>
            </div>

            {/* A Receber */}
            <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-amber-500/5 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                    <Clock className="w-24 h-24 text-amber-500" />
                </div>
                <div className="relative z-10 flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-lg shadow-inner">
                            <Clock className="w-4 h-4" />
                        </div>
                        <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">A Receber</h3>
                    </div>
                </div>
                <div className="relative z-10 mt-1">
                    <div className="text-xl lg:text-2xl font-bold font-heading text-foreground">
                        R$ {data.totalPending.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                    {data.overduePayments > 0 ? (
                        <p className="text-[11px] font-bold text-red-600 dark:text-red-400 mt-1 flex items-center gap-1">
                            <AlertTriangle className="h-3 w-3" /> {data.overduePayments} pagamento(s) atrasado(s)
                        </p>
                    ) : (
                        <p className="text-xs text-muted-foreground mt-1 font-medium">
                            Vencimentos próximos
                        </p>
                    )}
                </div>
            </div>

            {/* Receita Recorrente */}
            <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-purple-500/5 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                    <ServerCog className="w-24 h-24 text-purple-500" />
                </div>
                <div className="relative z-10 flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-lg shadow-inner">
                            <ServerCog className="w-4 h-4" />
                        </div>
                        <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Receita Recorrente</h3>
                    </div>
                </div>
                <div className="relative z-10 mt-1">
                    <div className="text-xl lg:text-2xl font-bold font-heading text-purple-700 dark:text-purple-400">
                        R$ {data.maintenanceRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 font-medium">
                        {data.activeMaintenances} contrato(s) ativo(s)
                    </p>
                </div>
            </div>

            {/* Projetos */}
            <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-blue-500/5 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                    <FolderKanban className="w-24 h-24 text-blue-500" />
                </div>
                <div className="relative z-10 flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg shadow-inner">
                            <FolderKanban className="w-4 h-4" />
                        </div>
                        <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Projetos Em Curso</h3>
                    </div>
                </div>
                <div className="relative z-10 mt-1">
                    <div className="text-xl lg:text-2xl font-bold font-heading text-foreground">
                        {data.activeProjects}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 font-medium">
                        {data.activeClients} clientes ativos
                    </p>
                </div>
            </div>
        </div>
    );
}
