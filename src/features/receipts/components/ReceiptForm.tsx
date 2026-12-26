import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useStore } from "@/lib/store"
import { useState } from "react"
import { toast } from "sonner"

export function ReceiptForm({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
    const [clientId, setClientId] = useState('');
    const [projectId, setProjectId] = useState('');
    const [value, setValue] = useState('');
    const [date, setDate] = useState('');
    const [services, setServices] = useState('');
    const [createPayment, setCreatePayment] = useState(true);
    const { clients, projects, receipts, addReceipt, addPayment } = useStore();

    const resetForm = () => {
        setClientId('');
        setProjectId('');
        setValue('');
        setDate('');
        setServices('');
        setCreatePayment(true);
    };

    const handleSubmit = () => {
        if (!clientId || !value || !date || !services) {
            toast.error('Preencha todos os campos obrigatórios.');
            return;
        }

        const selectedClient = clients.find(c => c.id === clientId);
        const selectedProject = projects.find(p => p.id === projectId);
        const nextNumber = String(receipts.length + 1).padStart(3, '0');

        addReceipt({
            number: nextNumber,
            clientId,
            client: selectedClient?.name || '',
            projectId: projectId || undefined,
            project: selectedProject?.name || undefined,
            date,
            value: Number(value),
            services,
        });

        if (createPayment) {
            addPayment({
                clientId,
                projectId: projectId || undefined,
                client: selectedClient?.name || '',
                project: selectedProject?.name || '',
                value: Number(value),
                status: 'Pago',
                dueDate: date,
                paidDate: date,
                method: 'Transferência', // Default method, can be enhanced later
                nf: nextNumber, // Link receipt number to NF field for reference
            });
            toast.success('Recibo e Pagamento registrados!');
        } else {
            toast.success('Recibo gerado com sucesso!');
        }

        resetForm();
        onOpenChange(false);
    };

    const clientProjects = projects.filter(p => p.client === clients.find(c => c.id === clientId)?.name);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Novo Recibo</DialogTitle>
                    <DialogDescription>
                        Gere um recibo simples para um cliente.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label>Cliente *</Label>
                        <Select value={clientId} onValueChange={(val) => { setClientId(val); setProjectId(''); }}>
                            <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                            <SelectContent>
                                {clients.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>Referente ao Projeto (Opcional)</Label>
                        <Select value={projectId} onValueChange={setProjectId} disabled={!clientId}>
                            <SelectTrigger>
                                <SelectValue placeholder={!clientId ? "Selecione um cliente primeiro" : "Selecione o projeto"} />
                            </SelectTrigger>
                            <SelectContent>
                                {clientProjects.length > 0 ? (
                                    clientProjects.map(p => (
                                        <SelectItem key={p.id} value={p.id}>
                                            {p.name}
                                        </SelectItem>
                                    ))
                                ) : (
                                    <SelectItem value="none" disabled>Nenhum projeto encontrado</SelectItem>
                                )}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Valor (R$) *</Label>
                            <Input type="number" value={value} onChange={(e) => setValue(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Data *</Label>
                            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Descrição do Serviço *</Label>
                        <Input placeholder="Ex: Desenvolvimento de Site" value={services} onChange={(e) => setServices(e.target.value)} />
                    </div>

                    <div className="flex items-center space-x-2 pt-2">
                        <input
                            type="checkbox"
                            id="createPayment"
                            checked={createPayment}
                            onChange={(e) => setCreatePayment(e.target.checked)}
                            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <Label htmlFor="createPayment" className="cursor-pointer">Registrar automaticamente em Pagamentos (Financeiro)</Label>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
                    <Button onClick={handleSubmit}>Gerar Recibo</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
