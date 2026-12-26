import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useStore, type Contract } from "@/lib/store"
import { Download, FileText, Search, Trash2, Calendar, Eye } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

export function ContractList() {
    const { contracts, deleteContract } = useStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [viewContract, setViewContract] = useState<Contract | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const filteredContracts = contracts.filter(c =>
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.clientName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDownload = (contract: Contract) => {
        const link = document.createElement('a');
        link.href = contract.fileBase64;
        link.download = contract.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleDelete = () => {
        if (deleteId) {
            deleteContract(deleteId);
            toast.success('Contrato removido.');
            setDeleteId(null);
        }
    };

    return (
        <div className="space-y-4">
            <div className="relative max-w-sm">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Buscar contratos..."
                    className="pl-8"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="rounded-lg border bg-card shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Documento</TableHead>
                            <TableHead>Cliente</TableHead>
                            <TableHead>Projeto</TableHead>
                            <TableHead>Data Upload</TableHead>
                            <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredContracts.map((contract) => (
                            <TableRow key={contract.id}>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded text-red-600 dark:text-red-400">
                                            <FileText className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="font-medium">{contract.title}</p>
                                            <p className="text-xs text-muted-foreground">{contract.fileName}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>{contract.clientName}</TableCell>
                                <TableCell>
                                    {contract.projectName ? (
                                        <span className="text-xs bg-secondary px-2 py-1 rounded-full">
                                            {contract.projectName}
                                        </span>
                                    ) : (
                                        <span className="text-xs text-muted-foreground">-</span>
                                    )}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-1 text-muted-foreground">
                                        <Calendar className="h-3 w-3" />
                                        {new Date(contract.uploadDate).toLocaleDateString()}
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-1">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => setViewContract(contract)}
                                            title="Visualizar"
                                        >
                                            <Eye className="h-4 w-4 text-blue-500" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => handleDownload(contract)}
                                            title="Baixar PDF"
                                        >
                                            <Download className="h-4 w-4 text-gray-500" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-red-500 hover:text-red-600"
                                            onClick={() => setDeleteId(contract.id)}
                                            title="Excluir"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {filteredContracts.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                                    <FileText className="h-10 w-10 mx-auto mb-2 opacity-30" />
                                    Nenhum contrato encontrado.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
                <DialogContent className="sm:max-w-[400px]">
                    <DialogHeader>
                        <DialogTitle>Confirmar Exclusão</DialogTitle>
                        <DialogDescription>
                            Tem certeza que deseja apagar este contrato? O arquivo será perdido permanentemente.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteId(null)}>Cancelar</Button>
                        <Button variant="destructive" onClick={handleDelete}>Apagar</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={!!viewContract} onOpenChange={(open) => !open && setViewContract(null)}>
                <DialogContent className="max-w-[90vw] h-[90vh] flex flex-col p-0">
                    <DialogHeader className="p-4 border-b">
                        <DialogTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-primary" />
                            {viewContract?.title}
                        </DialogTitle>
                        <DialogDescription>
                            {viewContract?.fileName} - {viewContract?.clientName}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex-1 bg-slate-100 dark:bg-slate-900 overflow-hidden relative">
                        <iframe
                            src={viewContract?.fileBase64}
                            className="w-full h-full border-0"
                            title="PDF Viewer"
                        />
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
