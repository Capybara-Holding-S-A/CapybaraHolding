import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Edit2, Trash2, Plus, Clock, Globe, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, ServerCog, Activity, DollarSign, CheckCircle2, AlertCircle, Code2, Megaphone, Smartphone } from "lucide-react"
import { useStore, type Maintenance } from "@/lib/store"
import { useState, useMemo } from "react"
import { toast } from "sonner"
import { MaintenanceForm } from "./MaintenanceForm"
import { MaintenanceLogForm } from "./MaintenanceLogForm"

export function MaintenanceList() {
    const { maintenances, payments, deleteMaintenance, deleteMaintenanceLog, generateMaintenanceInvoices } = useStore();
    const [formOpen, setFormOpen] = useState(false);
    const [logFormOpen, setLogFormOpen] = useState(false);
    const [editing, setEditing] = useState<Maintenance | null>(null);
    const [selectedMaintenance, setSelectedMaintenance] = useState<string | null>(null);
    const [expanded, setExpanded] = useState<string | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<{ type: 'contract' | 'log', contractId: string, logId?: string } | null>(null);

    const currentMonth = new Date().toISOString().slice(0, 7);
    const [selectedMonth, setSelectedMonth] = useState(currentMonth);

    const navigateMonth = (direction: -1 | 1) => {
        const [y, m] = selectedMonth.split('-').map(Number);
        const d = new Date(y, m - 1 + direction, 1);
        setSelectedMonth(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
    };

    const getMonthlyHours = (m: Maintenance, month: string) => {
        return m.logs.filter(l => l.month === month).reduce((sum, l) => sum + l.hoursUsed, 0);
    };

    const getMonthlyTotal = (m: Maintenance, month: string) => {
        const hoursUsed = getMonthlyHours(m, month);
        const extraHours = Math.max(0, hoursUsed - m.hoursIncluded);
        return m.monthlyFee + (extraHours * m.extraHourFee);
    };

    const statusColor = (status: string) => {
        if (status === 'Ativo') return 'bg-emerald-100 text-emerald-700 border-emerald-200';
        if (status === 'Pausado') return 'bg-amber-100 text-amber-700 border-amber-200';
        return 'bg-red-100 text-red-700 border-red-200';
    };

    const totalMonthly = useMemo(() => {
        return maintenances.filter(m => m.status === 'Ativo').reduce((sum, m) => sum + getMonthlyTotal(m, selectedMonth), 0);
    }, [maintenances, selectedMonth]);

    const mrrStats = useMemo(() => {
        // Find all payments linked to maintenance for the selected month
        const monthlyPayments = payments.filter(p =>
            p.maintenanceId &&
            p.dueDate.startsWith(selectedMonth)
        );

        const received = monthlyPayments
            .filter(p => p.status === 'Pago')
            .reduce((sum, p) => sum + p.value, 0);

        const pending = monthlyPayments
            .filter(p => p.status !== 'Pago')
            .reduce((sum, p) => sum + p.value, 0);

        return { received, pending, generatedCount: monthlyPayments.length };
    }, [payments, selectedMonth]);

    const handleGenerateInvoices = () => {
        generateMaintenanceInvoices(selectedMonth);
        toast.success(`Faturas de ${formatMonth(selectedMonth)} geradas/verificadas com sucesso no Financeiro!`);
    };

    const totalActive = maintenances.filter(m => m.status === 'Ativo').length;

    const confirmDelete = () => {
        if (!deleteTarget) return;
        if (deleteTarget.type === 'contract') {
            deleteMaintenance(deleteTarget.contractId);
            toast.success('Contrato excluído.');
        } else if (deleteTarget.logId !== undefined) {
            deleteMaintenanceLog(deleteTarget.contractId, deleteTarget.logId);
            toast.success('Registro de horas excluído.');
        }
        setDeleteTarget(null);
    };

    const formatMonth = (month: string) => {
        const [y, m] = month.split('-');
        const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
        return `${months[parseInt(m) - 1]}/${y}`;
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl shadow-inner hidden sm:block">
                        <ServerCog className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold font-heading">Manutenção de Sites</h2>
                        <p className="text-sm text-muted-foreground mt-1">Gerencie contratos mensais de manutenção dos sites de seus clientes</p>
                    </div>
                </div>
                <Button onClick={() => { setEditing(null); setFormOpen(true); }} className="shadow-md">
                    <Plus className="w-4 h-4 mr-2" /> Novo Contrato
                </Button>
            </div>

            {/* Premium Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-2">
                {/* Contratos Ativos */}
                <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-emerald-500/5 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                    <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                        <Activity className="w-24 h-24 text-emerald-500" />
                    </div>
                    <div className="relative z-10 flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg shadow-inner">
                                <Activity className="w-4 h-4" />
                            </div>
                            <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Contratos Ativos</h3>
                        </div>
                    </div>
                    <div className="relative z-10">
                        <div className="text-2xl font-bold font-heading text-foreground">
                            {totalActive}
                        </div>
                    </div>
                </div>

                {/* MRR Estimado */}
                <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-primary/5 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                    <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                        <DollarSign className="w-24 h-24 text-primary" />
                    </div>
                    <div className="relative z-10 flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-primary/10 text-primary dark:text-primary rounded-lg shadow-inner">
                                <DollarSign className="w-4 h-4" />
                            </div>
                            <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">MRR Estimado</h3>
                        </div>
                    </div>
                    <div className="relative z-10">
                        <div className="text-2xl font-bold font-heading text-primary">
                            R$ {totalMonthly.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </div>
                    </div>
                </div>

                {/* Recebido */}
                <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-emerald-500/10 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                    <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                        <CheckCircle2 className="w-24 h-24 text-emerald-600" />
                    </div>
                    <div className="relative z-10 flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg shadow-inner">
                                <CheckCircle2 className="w-4 h-4" />
                            </div>
                            <h3 className="font-heading font-semibold text-emerald-700/70 dark:text-emerald-400/70 uppercase tracking-wider text-[10px]">Recebido ({formatMonth(selectedMonth)})</h3>
                        </div>
                    </div>
                    <div className="relative z-10">
                        <div className="text-2xl font-bold font-heading text-emerald-700 dark:text-emerald-400">
                            R$ {mrrStats.received.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </div>
                    </div>
                </div>

                {/* A Receber / Atraso */}
                <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-orange-500/10 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                    <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                        <AlertCircle className="w-24 h-24 text-orange-600" />
                    </div>
                    <div className="relative z-10 flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-lg shadow-inner">
                                <AlertCircle className="w-4 h-4" />
                            </div>
                            <h3 className="font-heading font-semibold text-orange-700/70 dark:text-orange-400/70 uppercase tracking-wider text-[10px]">A Receber / Atraso</h3>
                        </div>
                    </div>
                    <div className="relative z-10">
                        <div className="text-2xl font-bold font-heading text-orange-700 dark:text-orange-400">
                            R$ {mrrStats.pending.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Actions & Month Selector */}
            <div className="flex flex-col sm:flex-row items-center justify-between bg-muted/30 p-3 rounded-lg border">
                <div className="flex items-center gap-2 mb-3 sm:mb-0">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => navigateMonth(-1)}>
                        <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <span className="text-lg font-bold w-32 text-center">{formatMonth(selectedMonth)}</span>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => navigateMonth(1)}>
                        <ChevronRight className="w-4 h-4" />
                    </Button>
                    {selectedMonth !== currentMonth && (
                        <Button variant="outline" size="sm" className="ml-2 text-xs h-7" onClick={() => setSelectedMonth(currentMonth)}>Mês Atual</Button>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    <div className="text-sm text-muted-foreground hidden md:block">
                        {mrrStats.generatedCount} faturas criadas este mês
                    </div>
                    <Button onClick={handleGenerateInvoices} variant="default" className="bg-primary relative overflow-hidden group">
                        <span className="relative z-10 flex items-center">
                            <span className="mr-2">🪄</span> Gerar Faturas do Mês
                        </span>
                        <div className="absolute inset-0 h-full w-full bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                    </Button>
                </div>
            </div>

            {/* Contracts List */}
            {maintenances.length === 0 ? (
                <Card className="border-dashed bg-muted/10 border-2">
                    <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                            <ServerCog className="w-12 h-12 text-primary opacity-80" />
                        </div>
                        <h3 className="font-heading text-xl font-bold text-foreground">Nenhum contrato de manutenção</h3>
                        <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">Crie seu primeiro contrato para gerenciar horas mensais, vínculos e prever faturamento.</p>
                        <Button className="mt-6 shadow-md" onClick={() => { setEditing(null); setFormOpen(true); }}>
                            <Plus className="w-4 h-4 mr-2" /> Novo Contrato
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {maintenances.map(m => {
                        const hoursThisMonth = getMonthlyHours(m, selectedMonth);
                        const extraHours = Math.max(0, hoursThisMonth - m.hoursIncluded);
                        const totalThisMonth = getMonthlyTotal(m, selectedMonth);
                        const hoursPercent = Math.min(100, (hoursThisMonth / m.hoursIncluded) * 100);
                        const isExpanded = expanded === m.id;

                        const daysRemaining = m.endDate ? Math.ceil((new Date(m.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : null;
                        const isExpiring = daysRemaining !== null && daysRemaining <= 30 && daysRemaining > 0;
                        const isExpired = daysRemaining !== null && daysRemaining <= 0;

                        return (
                            <Card key={m.id} className={`overflow-hidden relative transition-all hover:shadow-md ${isExpired ? 'border-red-500 bg-red-50 dark:bg-red-900/10' : ''}`}>
                                {isExpiring && <div className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] px-2 py-0.5 rounded-bl-md z-10">Expira em {daysRemaining} dias</div>}
                                {isExpired && <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] px-2 py-0.5 rounded-bl-md z-10">EXPIRADO</div>}
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                                <Globe className="w-5 h-5 text-primary" />
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg">{m.clientName}</CardTitle>
                                                <CardDescription className="flex items-center gap-2 flex-wrap mt-1">
                                                    {m.siteUrl && <span>{m.siteUrl}</span>}
                                                    <Badge className={m.serviceType === 'social-media' ? 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300 border-violet-200 dark:border-violet-700' : m.serviceType === 'app' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-700' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700'}>
                                                        {m.serviceType === 'social-media' ? <><Megaphone className="w-3 h-3 mr-1" />Social Media</> : m.serviceType === 'app' ? <><Smartphone className="w-3 h-3 mr-1" />App</> : <><Code2 className="w-3 h-3 mr-1" />DevWeb</>}
                                                    </Badge>
                                                    <Badge className={statusColor(m.status)}>{m.status}</Badge>
                                                    {/* Payment Status specific to this maintenance contract for this month */}
                                                    {(() => {
                                                        const monthPayment = payments.find(p => p.maintenanceId === m.id && p.dueDate.startsWith(selectedMonth));
                                                        if (!monthPayment && m.status === 'Ativo') return <Badge variant="outline" className="border-dashed">Fatura Pendente de Emissão</Badge>;
                                                        if (monthPayment?.status === 'Pago') return <Badge className="bg-emerald-500 hover:bg-emerald-600">✅ Fatura Paga</Badge>;
                                                        if (monthPayment?.status === 'Pendente') return <Badge className="bg-amber-500 hover:bg-amber-600">⏳ Pagamento Pendente</Badge>;
                                                        if (monthPayment?.status === 'Atrasado') return <Badge className="bg-red-500 hover:bg-red-600">🚨 Em Atraso</Badge>;
                                                        return null;
                                                    })()}
                                                </CardDescription>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Button variant="ghost" size="sm" onClick={() => { setEditing(m); setFormOpen(true); }}>
                                                <Edit2 className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="sm" onClick={() => setDeleteTarget({ type: 'contract', contractId: m.id })}>
                                                <Trash2 className="w-4 h-4 text-destructive" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {/* Plan Details */}
                                    {/* Plan Details */}
                                    <div className="grid grid-cols-3 gap-2 sm:gap-4 p-4 rounded-xl border border-border/50 bg-linear-to-br from-background via-muted/30 to-muted/10 shadow-sm relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] pointer-events-none -z-10" />

                                        <div className="text-center sm:text-left flex flex-col items-center sm:items-start justify-center">
                                            <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1">Horas/Mês</p>
                                            <p className="text-xl sm:text-2xl font-bold font-heading text-foreground">{m.hoursIncluded} <span className="text-sm font-medium text-muted-foreground">h</span></p>
                                        </div>
                                        <div className="text-center flex flex-col items-center justify-center border-x border-border/50 px-2">
                                            <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1">Mensalidade <span className="hidden sm:inline">(Dia {m.paymentDay || 5})</span></p>
                                            <p className="text-xl sm:text-2xl font-bold font-heading text-primary">R$ {m.monthlyFee.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                                        </div>
                                        <div className="text-center sm:text-right flex flex-col items-center sm:items-end justify-center">
                                            <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1">Hora Extra</p>
                                            <p className="text-xl sm:text-2xl font-bold font-heading text-amber-600">R$ {m.extraHourFee.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                                        </div>
                                    </div>

                                    {/* Current Month Progress */}
                                    <div className="space-y-3 pt-2">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="font-semibold text-muted-foreground">Horas usadas ({formatMonth(selectedMonth)})</span>
                                            <span className={`font-bold ${hoursThisMonth > m.hoursIncluded ? 'text-orange-500' : 'text-foreground'}`}>
                                                {hoursThisMonth}h / {m.hoursIncluded}h
                                            </span>
                                        </div>
                                        <div className="h-3 rounded-full bg-muted/50 overflow-hidden border border-border/50 shadow-inner">
                                            <div
                                                className={`h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden ${hoursPercent > 100 ? 'bg-orange-500' : hoursPercent > 75 ? 'bg-amber-500' : 'bg-primary'}`}
                                                style={{ width: `${Math.min(100, hoursPercent)}%` }}
                                            >
                                                {/* Animated stripes effect */}
                                                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.15)_25%,rgba(255,255,255,0.15)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.15)_75%,rgba(255,255,255,0.15)_100%)] bg-size-[1rem_1rem]" />
                                            </div>
                                        </div>
                                        {extraHours > 0 && (
                                            <div className="flex items-center justify-between text-sm p-2 rounded-md bg-orange-50 border border-orange-200">
                                                <span className="text-orange-700 font-medium">⚠️ {extraHours}h extra</span>
                                                <span className="text-orange-700 font-bold">+ R$ {(extraHours * m.extraHourFee).toFixed(2)}</span>
                                            </div>
                                        )}
                                        <div className="flex items-center justify-between pt-1">
                                            <span className="text-sm font-medium">Total do Mês:</span>
                                            <span className="text-lg font-bold text-primary">R$ {totalThisMonth.toFixed(2)}</span>
                                        </div>
                                    </div>

                                    {/* Actions + Expand */}
                                    <div className="flex items-center justify-between pt-2 border-t">
                                        <Button variant="outline" size="sm" onClick={() => { setSelectedMaintenance(m.id); setLogFormOpen(true); }}>
                                            <Clock className="w-4 h-4 mr-1" /> Registrar Horas
                                        </Button>
                                        <Button variant="ghost" size="sm" onClick={() => setExpanded(isExpanded ? null : m.id)}>
                                            {isExpanded ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                                            {isExpanded ? 'Ocultar' : 'Ver'} Registros
                                        </Button>
                                    </div>

                                    {/* Expanded Logs */}
                                    {isExpanded && (
                                        <div className="border rounded-lg overflow-hidden">
                                            {m.logs.length === 0 ? (
                                                <p className="p-4 text-center text-sm text-muted-foreground">Nenhum registro de horas ainda.</p>
                                            ) : (
                                                <Table>
                                                    <TableHeader>
                                                        <TableRow>
                                                            <TableHead>Data</TableHead>
                                                            <TableHead>Mês Ref.</TableHead>
                                                            <TableHead>Horas</TableHead>
                                                            <TableHead>Descrição</TableHead>
                                                            <TableHead className="w-10"></TableHead>
                                                        </TableRow>
                                                    </TableHeader>
                                                    <TableBody>
                                                        {m.logs.map(log => (
                                                            <TableRow key={log.id}>
                                                                <TableCell className="text-sm">{new Date(log.date + 'T12:00:00').toLocaleDateString('pt-BR')}</TableCell>
                                                                <TableCell><Badge variant="outline">{formatMonth(log.month)}</Badge></TableCell>
                                                                <TableCell className="font-semibold">{log.hoursUsed}h</TableCell>
                                                                <TableCell className="text-sm">{log.description}</TableCell>
                                                                <TableCell>
                                                                    <Button variant="ghost" size="sm" onClick={() => setDeleteTarget({ type: 'log', contractId: m.id, logId: log.id })}>
                                                                        <Trash2 className="w-3 h-3 text-destructive" />
                                                                    </Button>
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            )}
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}

            {/* Forms */}
            <MaintenanceForm open={formOpen} onOpenChange={setFormOpen} editing={editing} />
            {selectedMaintenance && (
                <MaintenanceLogForm open={logFormOpen} onOpenChange={setLogFormOpen} maintenanceId={selectedMaintenance} />
            )}

            {/* Delete Confirmation */}
            <Dialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Confirmar Exclusão</DialogTitle>
                        <DialogDescription>
                            {deleteTarget?.type === 'contract'
                                ? 'Tem certeza que deseja excluir este contrato? Todos os registros de horas serão perdidos.'
                                : 'Tem certeza que deseja excluir este registro de horas?'
                            }
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancelar</Button>
                        <Button variant="destructive" onClick={confirmDelete}>Excluir</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
