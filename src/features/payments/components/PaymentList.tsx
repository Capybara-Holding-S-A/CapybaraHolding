import { PaymentReminder } from "./PaymentReminder"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Trash2, CheckCircle2, Edit2, ChevronDown, ChevronUp, FolderOpen, DollarSign, Wallet, Calendar, AlertCircle } from "lucide-react"
import { useStore, type Payment, type Client } from "@/lib/store"
import { useState, useMemo } from "react"
import { toast } from "sonner"

const statusColor = (s: string) => {
    if (s === 'Pago') return 'text-emerald-600 bg-emerald-50 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/20';
    if (s === 'Atrasado' || s === 'Vencido') return 'text-red-600 bg-red-50 border-red-200 dark:bg-red-500/10 dark:border-red-500/20';
    return 'text-primary bg-primary/10 border-primary/20 hover:bg-primary/20';
};

const statusIcon = (s: string) => {
    if (s === 'Pago') return <CheckCircle2 size={12} />;
    if (s === 'Atrasado' || s === 'Vencido') return <AlertCircle size={12} />;
    return <Calendar size={12} className="animate-pulse" />;
};

export function PaymentList({ payments, onEdit }: { payments: Payment[]; onEdit?: (p: Payment) => void }) {
    const { deletePayment, updatePayment, clients } = useStore();
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

    const getClientForPayment = (payment: Payment): Client | undefined => {
        return clients?.find(c => c.id === payment.clientId);
    };

    const toggleGroup = (groupId: string) => {
        const newSet = new Set(expandedGroups);
        if (newSet.has(groupId)) {
            newSet.delete(groupId);
        } else {
            newSet.add(groupId);
        }
        setExpandedGroups(newSet);
    };

    const handleMarkAsPaid = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        updatePayment(id, { status: 'Pago', paidDate: new Date().toISOString().split('T')[0] });
        toast.success('Pagamento marcado como pago!');
    };

    const handleDelete = () => {
        if (deleteId !== null) {
            deletePayment(deleteId);
            toast.success('Pagamento removido.');
            setDeleteId(null);
        }
    };

    // Grouping by Project ID or Client-Project string fallback
    const groupedPayments = useMemo(() => {
        const groups: Record<string, Payment[]> = {};
        payments.forEach(p => {
            const groupId = p.projectId || `${p.clientId}-${p.project}`;
            if (!groups[groupId]) {
                groups[groupId] = [];
            }
            groups[groupId].push(p);
        });

        const sortedGroups = Object.entries(groups).map(([id, group]) => {
            // Sort each group's payments by due date ascending
            group.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
            return {
                id,
                payments: group,
                client: group[0].client,
                project: group[0].project
            };
        });

        // Sort groups generally by their first payment's due date
        sortedGroups.sort((a, b) => new Date(a.payments[0].dueDate).getTime() - new Date(b.payments[0].dueDate).getTime());

        return sortedGroups;
    }, [payments]);

    const renderActionButtons = (payment: Payment) => {
        const client = getClientForPayment(payment);
        return (
            <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                {payment.status !== 'Pago' && (
                    <>
                        <PaymentReminder payment={payment} client={client} />
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10" title="Marcar como pago" onClick={(e) => handleMarkAsPaid(payment.id, e)}>
                            <CheckCircle2 className="h-4 w-4" />
                        </Button>
                    </>
                )}
                {onEdit && (
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10" title="Editar" onClick={() => onEdit(payment)}>
                        <Edit2 className="h-4 w-4" />
                    </Button>
                )}
                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10" onClick={() => setDeleteId(payment.id)}>
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        );
    };

    return (
        <div className="space-y-4">
            {groupedPayments.length === 0 ? (
                <div className="border border-dashed border-border/60 rounded-2xl p-16 text-center bg-muted/10">
                    <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Wallet className="w-10 h-10 text-muted-foreground opacity-40" />
                    </div>
                    <h3 className="font-bold text-lg mb-1">Nenhum pagamento registrado</h3>
                    <p className="text-sm text-muted-foreground max-w-sm mx-auto">Não há faturas ou pagamentos sendo controlados no momento.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {groupedPayments.map((group) => {
                        const isExpanded = expandedGroups.has(group.id);
                        const firstPayment = group.payments[0];
                        const remainingPayments = group.payments.slice(1);
                        const hasMore = remainingPayments.length > 0;

                        return (
                            <div key={group.id} className="border border-border/50 rounded-xl bg-card shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                                {/* Next Payment / Group Header */}
                                <div className="p-4 sm:p-5 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center relative">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform pointer-events-none" />

                                    <div className="flex gap-4 items-start w-full md:w-auto">
                                        <div className="hidden sm:flex bg-primary/10 p-3 rounded-xl text-primary shrink-0">
                                            <FolderOpen size={20} />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1 cursor-pointer" onClick={() => hasMore && toggleGroup(group.id)}>
                                                <h3 className="font-bold text-base sm:text-lg text-foreground hover:text-primary transition-colors flex items-center gap-2">
                                                    {group.project}
                                                    {hasMore && (
                                                        <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                                                            {group.payments.length} Pagamentos
                                                        </span>
                                                    )}
                                                </h3>
                                            </div>
                                            <p className="text-sm text-muted-foreground flex items-center gap-1.5 font-medium">
                                                Cliente: <span className="text-foreground">{group.client}</span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-center gap-4 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t border-border/50 md:border-transparent">
                                        <div className="flex flex-col items-start md:items-end w-full md:w-auto">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md border uppercase tracking-wider ${statusColor(firstPayment.status)}`}>
                                                    {statusIcon(firstPayment.status)} {firstPayment.status}
                                                </span>
                                                {firstPayment.installmentNumber && !firstPayment.maintenanceId && (
                                                    <span className="text-xs font-bold text-muted-foreground bg-muted px-2 py-1 rounded-md">
                                                        {firstPayment.installmentNumber}x
                                                    </span>
                                                )}
                                                {firstPayment.maintenanceId && (
                                                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 px-2 py-1 rounded-md tracking-wider uppercase">
                                                        Manutenção
                                                    </span>
                                                )}
                                            </div>
                                            <div className="text-lg sm:text-xl font-black text-foreground">
                                                R$ {firstPayment.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                            </div>
                                            <p className="text-xs font-semibold text-muted-foreground mt-1 flex items-center gap-1">
                                                Vence: {new Date(firstPayment.dueDate).toLocaleDateString('pt-BR')}
                                            </p>
                                        </div>
                                        <div className="flex items-center justify-between w-full md:w-auto gap-4 pl-0 md:pl-4 md:border-l border-border/50">
                                            {renderActionButtons(firstPayment)}
                                        </div>
                                    </div>
                                </div>

                                {/* Toggle Button for More Payments */}
                                {hasMore && (
                                    <button
                                        onClick={() => toggleGroup(group.id)}
                                        className={`w-full py-2.5 text-xs font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 border-t ${isExpanded ? 'bg-muted/50 text-foreground border-border/50' : 'bg-muted/30 text-muted-foreground hover:bg-muted/50 hover:text-foreground border-border/30'}`}
                                    >
                                        {isExpanded ? (
                                            <><ChevronUp size={14} /> Ocultar faturas futuras</>
                                        ) : (
                                            <><ChevronDown size={14} /> Mostrar mais {remainingPayments.length} fatura{remainingPayments.length > 1 ? 's' : ''}</>
                                        )}
                                    </button>
                                )}

                                {/* Expanded Area */}
                                {isExpanded && hasMore && (
                                    <div className="bg-muted/10 border-t border-border/50 divide-y divide-border/20">
                                        {remainingPayments.map((payment) => (
                                            <div key={payment.id} className="p-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center hover:bg-muted/30 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-background border shadow-xs flex items-center justify-center text-muted-foreground">
                                                        <DollarSign size={14} />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            {payment.installmentNumber && !payment.maintenanceId && (
                                                                <span className="text-xs font-bold text-muted-foreground bg-muted px-1.5 py-0.5 rounded-md">
                                                                    {payment.installmentNumber}x
                                                                </span>
                                                            )}
                                                            {payment.maintenanceId && (
                                                                <span className="text-[10px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 px-1.5 py-0.5 rounded-md tracking-wider uppercase">
                                                                    Manutenção
                                                                </span>
                                                            )}
                                                            <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider ${statusColor(payment.status)}`}>
                                                                {payment.status}
                                                            </span>
                                                        </div>
                                                        <p className="font-bold text-foreground">R$ {payment.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                                                    <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                                                        <Calendar size={14} /> {new Date(payment.dueDate).toLocaleDateString('pt-BR')}
                                                    </p>
                                                    {renderActionButtons(payment)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Delete Confirmation */}
            <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
                <DialogContent className="sm:max-w-[400px]">
                    <DialogHeader>
                        <DialogTitle>Confirmar Exclusão</DialogTitle>
                        <DialogDescription>
                            Tem certeza que deseja remover este pagamento? Esta ação não pode ser desfeita.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteId(null)}>Cancelar</Button>
                        <Button variant="destructive" onClick={handleDelete}>Confirmar Exclusão</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
