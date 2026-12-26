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
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useStore, type Payment } from "@/lib/store"
import { useState, useEffect } from "react"
import { toast } from "sonner"

export function PaymentForm({ open, onOpenChange, editing }: { open: boolean; onOpenChange: (open: boolean) => void; editing?: Payment | null }) {
    const [clientId, setClientId] = useState('');
    const [projectId, setProjectId] = useState('');
    const [value, setValue] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [status, setStatus] = useState('Pendente');
    const [method, setMethod] = useState('');
    const [description, setDescription] = useState('');
    const [isMaintenance, setIsMaintenance] = useState(false);
    const { clients, projects, addPayment, updatePayment } = useStore();

    const resetForm = () => {
        setClientId('');
        setProjectId('');
        setValue('');
        setDueDate('');
        setStatus('Pendente');
        setMethod('');
        setDescription('');
        setIsMaintenance(false);
    };

    useEffect(() => {
        if (editing) {
            const matchedClient = clients.find(c => c.name === editing.client);
            const matchedProject = projects.find(p => p.name === editing.project);
            setClientId(matchedClient ? String(matchedClient.id) : '');
            setProjectId(matchedProject ? String(matchedProject.id) : '');
            setValue(String(editing.value));
            setDueDate(editing.dueDate);
            setStatus(editing.status);
            setMethod(editing.method || '');
            setIsMaintenance(!!editing.maintenanceId);
        } else {
            resetForm();
        }
    }, [editing, open]);

    const handleSubmit = () => {
        if (!clientId || !value || !dueDate) {
            toast.error('Preencha os campos obrigatórios.');
            return;
        }

        const selectedClient = clients.find(c => c.id === clientId);
        const selectedProject = projectId !== 'none' ? projects.find(p => p.id === projectId) : undefined;

        const paymentData = {
            clientId: clientId,
            projectId: selectedProject?.id,
            maintenanceId: isMaintenance ? (editing?.maintenanceId && editing.maintenanceId !== 'manual' ? editing.maintenanceId : 'manual') : undefined,
            client: selectedClient?.name || '',
            project: selectedProject?.name || (isMaintenance ? 'Manutenção / Hospedagem' : ''),
            value: Number(value),
            status,
            dueDate,
            paidDate: status === 'Pago' ? new Date().toISOString().split('T')[0] : null,
            method: method || undefined,
            nf: undefined,
        };

        if (editing) {
            updatePayment(editing.id, paymentData);
            toast.success('Pagamento atualizado!');
        } else {
            addPayment(paymentData);
            toast.success('Pagamento registrado com sucesso!');
        }
        resetForm();
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>{editing ? 'Editar Pagamento' : 'Registrar Pagamento'}</DialogTitle>
                    <DialogDescription>
                        {editing ? 'Atualize as informações do pagamento.' : 'Adicione um novo pagamento ou previsão.'}
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="client">Cliente *</Label>
                        <Select value={clientId} onValueChange={setClientId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione o cliente" />
                            </SelectTrigger>
                            <SelectContent>
                                {clients.map(c => (
                                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="project">Referente ao Projeto</Label>
                        <Select value={projectId} onValueChange={setProjectId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione o projeto (opcional)" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="none">Nenhum projeto associado</SelectItem>
                                {projects.filter(p => p.clientId === clientId).map(p => (
                                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="value">Valor (R$) *</Label>
                            <Input id="value" type="number" value={value} onChange={(e) => setValue(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="dueDate">Vencimento *</Label>
                            <Input id="dueDate" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <Select value={status} onValueChange={setStatus}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Pendente">Pendente</SelectItem>
                                    <SelectItem value="Pago">Pago</SelectItem>
                                    <SelectItem value="Atrasado">Atrasado</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="method">Método</Label>
                            <Select value={method} onValueChange={setMethod}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="PIX">PIX</SelectItem>
                                    <SelectItem value="Transferência">Transferência</SelectItem>
                                    <SelectItem value="Boleto">Boleto</SelectItem>
                                    <SelectItem value="Cartão">Cartão</SelectItem>
                                    <SelectItem value="Dinheiro">Dinheiro</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="desc">Descrição</Label>
                        <Textarea id="desc" placeholder="Ex: 50% de entrada..." value={description} onChange={(e) => setDescription(e.target.value)} />
                    </div>

                    <div className="flex items-center space-x-2 pt-2 border-t">
                        <Switch id="maintenance" checked={isMaintenance} onCheckedChange={setIsMaintenance} />
                        <Label htmlFor="maintenance" className="font-semibold text-primary">Classificar como Fatura de Manutenção</Label>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
                    <Button onClick={handleSubmit}>{editing ? 'Salvar' : 'Registrar'}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
