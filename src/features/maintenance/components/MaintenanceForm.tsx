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
import { useStore, type Maintenance } from "@/lib/store"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import { Code2, Megaphone, Smartphone } from "lucide-react"

interface MaintenanceFormProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editing?: Maintenance | null;
}

export function MaintenanceForm({ open, onOpenChange, editing }: MaintenanceFormProps) {
    const [clientId, setClientId] = useState('');
    const [projectId, setProjectId] = useState<string>('none');
    const [siteUrl, setSiteUrl] = useState('');
    const [domainExpiryDate, setDomainExpiryDate] = useState('');
    const [hoursIncluded, setHoursIncluded] = useState('3');
    const [monthlyFee, setMonthlyFee] = useState('');
    const [extraHourFee, setExtraHourFee] = useState('');
    const [status, setStatus] = useState<'Ativo' | 'Pausado' | 'Cancelado'>('Ativo');
    const [startDate, setStartDate] = useState('');
    const [paymentDay, setPaymentDay] = useState('5');
    const [durationMonths, setDurationMonths] = useState<number | undefined>(undefined);
    const [notes, setNotes] = useState('');
    const [serviceType, setServiceType] = useState<'devweb' | 'app' | 'social-media'>('devweb');
    const { clients, addMaintenance, updateMaintenance } = useStore();

    useEffect(() => {
        if (editing) {
            setClientId(String(editing.clientId || ''));
            setProjectId(editing.projectId || 'none');
            setSiteUrl(editing.siteUrl || '');
            setDomainExpiryDate(editing.domainExpiryDate || '');
            setHoursIncluded(String(editing.hoursIncluded));
            setMonthlyFee(String(editing.monthlyFee));
            setExtraHourFee(String(editing.extraHourFee));
            setStatus(editing.status as 'Ativo' | 'Pausado' | 'Cancelado');
            setStartDate(editing.startDate);
            setPaymentDay(String(editing.paymentDay || 5));
            setDurationMonths(editing.durationMonths);
            setNotes(editing.notes || '');
            setServiceType(editing.serviceType || 'devweb');
        } else {
            resetForm();
        }
    }, [editing, open]);

    const resetForm = () => {
        setClientId('');
        setProjectId('none');
        setSiteUrl('');
        setDomainExpiryDate('');
        setHoursIncluded('3');
        setMonthlyFee('');
        setExtraHourFee('');
        setStatus('Ativo');
        setStartDate('');
        setPaymentDay('5');
        setDurationMonths(undefined);
        setNotes('');
        setServiceType('devweb');
    };

    const handleSubmit = () => {
        if (!clientId || !monthlyFee || !extraHourFee || !startDate) {
            toast.error('Preencha os campos obrigatórios.');
            return;
        }

        const selectedClient = clients.find(c => c.id === clientId);
        const { projects } = useStore.getState();
        const selectedProject = projectId !== 'none' ? projects.find(p => p.id === projectId) : undefined;

        const data = {
            clientId: clientId,
            clientName: selectedClient?.name || '',
            projectId: selectedProject?.id,
            projectName: selectedProject?.name,
            siteUrl,
            domainExpiryDate: domainExpiryDate || undefined,
            serviceType,
            hoursIncluded: Number(hoursIncluded),
            monthlyFee: Number(monthlyFee),
            extraHourFee: Number(extraHourFee),
            paymentDay: Number(paymentDay),
            durationMonths: durationMonths ? Number(durationMonths) : undefined,
            endDate: durationMonths ? new Date(new Date(startDate).setMonth(new Date(startDate).getMonth() + Number(durationMonths))).toISOString().split('T')[0] : undefined,
            status,
            startDate,
            notes,
            logs: [],
        };

        if (editing) {
            updateMaintenance(editing.id, data);
            toast.success('Contrato atualizado!');
        } else {
            addMaintenance(data);
            toast.success('Contrato de manutenção criado!');
        }

        resetForm();
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[550px]" onPointerDownOutside={(e) => e.preventDefault()}>
                <DialogHeader>
                    <DialogTitle>{editing ? 'Editar Contrato' : 'Novo Contrato de Manutenção'}</DialogTitle>
                    <DialogDescription>
                        Defina o plano mensal de manutenção para o site do cliente.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label>Cliente *</Label>
                        <Select value={clientId} onValueChange={setClientId}>
                            <SelectTrigger><SelectValue placeholder="Selecione o cliente" /></SelectTrigger>
                            <SelectContent>
                                {clients.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>Tipo de Serviço *</Label>
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={() => setServiceType('devweb')}
                                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                                    serviceType === 'devweb'
                                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300'
                                        : 'border-border/50 bg-muted/20 text-muted-foreground hover:border-muted'
                                }`}
                            >
                                <Code2 className="w-4 h-4" />
                                <span className="font-semibold">DevWeb</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setServiceType('app')}
                                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                                    serviceType === 'app'
                                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                                        : 'border-border/50 bg-muted/20 text-muted-foreground hover:border-muted'
                                }`}
                            >
                                <Smartphone className="w-4 h-4" />
                                <span className="font-semibold">App</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setServiceType('social-media')}
                                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                                    serviceType === 'social-media'
                                        ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300'
                                        : 'border-border/50 bg-muted/20 text-muted-foreground hover:border-muted'
                                }`}
                            >
                                <Megaphone className="w-4 h-4" />
                                <span className="font-semibold">SM</span>
                            </button>
                        </div>
                    </div>

                    {clientId && (serviceType === 'devweb' || serviceType === 'app') && (
                        <div className="space-y-2">
                            <Label>Projeto Vinculado (Opcional)</Label>
                            <Select value={projectId} onValueChange={setProjectId}>
                                <SelectTrigger><SelectValue placeholder="Selecione um projeto deste cliente" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="none">Nenhum projeto associado</SelectItem>
                                    {useStore.getState().projects
                                        .filter(p => p.clientId === clientId)
                                        .map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)
                                    }
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>URL do Site</Label>
                            <Input placeholder="www.clientesite.com.br" value={siteUrl} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSiteUrl(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Vencimento do Domínio</Label>
                            <Input type="date" value={domainExpiryDate} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDomainExpiryDate(e.target.value)} />
                        </div>
                    </div>

                    <div className="rounded-lg border bg-purple-50/50 p-4 space-y-4">
                        <h4 className="text-sm font-semibold text-primary">Valores do Plano</h4>
                        <div className="grid grid-cols-3 gap-3">
                            <div className="space-y-1">
                                <Label className="text-xs">Horas/Mês *</Label>
                                <Input type="number" value={hoursIncluded} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setHoursIncluded(e.target.value)} min="1" />
                            </div>
                            <div className="space-y-1">
                                <Label className="text-xs">Valor Mensal (R$) *</Label>
                                <Input type="number" placeholder="90" value={monthlyFee} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMonthlyFee(e.target.value)} />
                            </div>
                            <div className="space-y-1">
                                <Label className="text-xs">Hora Extra (R$) *</Label>
                                <Input type="number" placeholder="60" value={extraHourFee} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExtraHourFee(e.target.value)} />
                            </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Exemplo: {hoursIncluded || '0'}h incluídas por R$ {monthlyFee || '0'}/mês. Hora extra = R$ {extraHourFee || '0'}.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Data de Início *</Label>
                            <Input type="date" value={startDate} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setStartDate(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Dia de Pagamento (1-31) *</Label>
                            <Input
                                type="number"
                                min="1"
                                max="31"
                                placeholder="Ex: 5"
                                value={paymentDay}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPaymentDay(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Duração do Contrato</Label>
                        <Select
                            value={durationMonths ? String(durationMonths) : '0'}
                            onValueChange={(v) => setDurationMonths(v === '0' ? undefined : Number(v))}
                        >
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="0">Indeterminado (Sem fidelidade)</SelectItem>
                                <SelectItem value="6">6 Meses</SelectItem>
                                <SelectItem value="12">12 Meses</SelectItem>
                                <SelectItem value="24">24 Meses</SelectItem>
                                <SelectItem value="36">36 Meses</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-2">
                        <Label>Status</Label>
                        <Select value={status} onValueChange={(v: string) => setStatus(v as 'Ativo' | 'Pausado' | 'Cancelado')}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Ativo">Ativo</SelectItem>
                                <SelectItem value="Pausado">Pausado</SelectItem>
                                <SelectItem value="Cancelado">Cancelado</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>Observações</Label>
                    <Textarea placeholder="Condições especiais, detalhes do contrato..." value={notes} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNotes(e.target.value)} />
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
                    <Button onClick={handleSubmit}>{editing ? 'Salvar Alterações' : 'Criar Contrato'}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
