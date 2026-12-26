import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Trash2, FileText, Copy } from "lucide-react"
import { PDFDownloadLink } from '@react-pdf/renderer';
import { BudgetDocument } from "./BudgetPDF";
import { useStore } from "@/lib/store";
import { useState } from "react";
import { toast } from "sonner";

export function BudgetList({ budgets }: { budgets: { id: string; number: string; client: string; clientId: string; title: string; date: string; validity: number; status: string; total: number; items: { desc: string; qtd: number; value: number }[] }[] }) {
    const { clients, deleteBudget, addBudget, updateBudget } = useStore();
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const getClient = (id: string) => clients.find(c => c.id === id);

    const handleDuplicate = (budget: typeof budgets[0]) => {
        addBudget({
            ...budget,
            number: budget.number + ' (cópia)',
            status: 'Aguardando',
            date: new Date().toISOString().split('T')[0],
        });
        toast.success('Orçamento duplicado!');
    };

    const handleApprove = (id: string) => {
        updateBudget(id, { status: 'Aprovado' });
        toast.success('Orçamento aprovado!');
    };

    const handleDelete = () => {
        if (deleteId !== null) {
            deleteBudget(deleteId);
            toast.success('Orçamento removido.');
            setDeleteId(null);
        }
    };

    return (
        <>
            <div className="rounded-lg border bg-card shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nº</TableHead>
                            <TableHead>Cliente</TableHead>
                            <TableHead>Projeto</TableHead>
                            <TableHead>Data</TableHead>
                            <TableHead>Valor</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {budgets.map((budget) => {
                            const client = getClient(budget.clientId);
                            return (
                                <TableRow key={budget.id}>
                                    <TableCell className="font-medium">{budget.number}</TableCell>
                                    <TableCell>{budget.client}</TableCell>
                                    <TableCell>{budget.title}</TableCell>
                                    <TableCell>{budget.date}</TableCell>
                                    <TableCell>R$ {budget.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={budget.status === 'Aprovado' ? 'default' : 'outline'}
                                            className={budget.status === 'Aprovado' ? 'bg-emerald-500 hover:bg-emerald-600 cursor-default' : 'cursor-pointer'}
                                            onClick={() => budget.status !== 'Aprovado' && handleApprove(budget.id)}
                                        >
                                            {budget.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-1">
                                            <PDFDownloadLink document={<BudgetDocument budget={budget} client={client} />} fileName={`orcamento-${budget.number.replace('/', '-')}.pdf`}>
                                                {({ loading }) => (
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500 hover:text-blue-600" disabled={loading} title="Baixar PDF">
                                                        <FileText className="h-4 w-4" />
                                                    </Button>
                                                )}
                                            </PDFDownloadLink>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" title="Duplicar" onClick={() => handleDuplicate(budget)}>
                                                <Copy className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600" onClick={() => setDeleteId(budget.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                        {budgets.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                                    <FileText className="h-10 w-10 mx-auto mb-2 opacity-30" />
                                    Nenhum orçamento encontrado.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Delete Confirmation */}
            <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
                <DialogContent className="sm:max-w-[400px]">
                    <DialogHeader>
                        <DialogTitle>Confirmar Exclusão</DialogTitle>
                        <DialogDescription>
                            Tem certeza que deseja remover este orçamento? Esta ação não pode ser desfeita.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteId(null)}>Cancelar</Button>
                        <Button variant="destructive" onClick={handleDelete}>Confirmar Exclusão</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
