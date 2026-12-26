import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Download, Trash2, Receipt } from "lucide-react"
import { PDFDownloadLink } from '@react-pdf/renderer';
import { ReceiptDocument } from "./ReceiptPDF";
import { useStore } from "@/lib/store";
import { useState } from "react";
import { toast } from "sonner";

export function ReceiptList({ receipts }: { receipts: { id: string; number: string; client: string; date: string; value: number; services: string }[] }) {
    const { deleteReceipt } = useStore();
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const handleDelete = () => {
        if (deleteId !== null) {
            deleteReceipt(deleteId);
            toast.success('Recibo removido.');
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
                            <TableHead>Data</TableHead>
                            <TableHead>Serviço</TableHead>
                            <TableHead>Valor</TableHead>
                            <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {receipts.map((receipt) => (
                            <TableRow key={receipt.id}>
                                <TableCell className="font-medium">{receipt.number}</TableCell>
                                <TableCell>{receipt.client}</TableCell>
                                <TableCell>{new Date(receipt.date).toLocaleDateString('pt-BR')}</TableCell>
                                <TableCell>{receipt.services}</TableCell>
                                <TableCell>R$ {receipt.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-1">
                                        <PDFDownloadLink document={<ReceiptDocument receipt={receipt} />} fileName={`recibo-${receipt.number}.pdf`}>
                                            {({ loading }) => (
                                                <Button variant="ghost" size="sm" className="h-8 gap-2 text-blue-500 hover:text-blue-600" disabled={loading}>
                                                    <Download className="h-4 w-4" />
                                                </Button>
                                            )}
                                        </PDFDownloadLink>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600" onClick={() => setDeleteId(receipt.id)}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {receipts.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                                    <Receipt className="h-10 w-10 mx-auto mb-2 opacity-30" />
                                    Nenhum recibo gerado.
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
                            Tem certeza que deseja remover este recibo? Esta ação não pode ser desfeita.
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
