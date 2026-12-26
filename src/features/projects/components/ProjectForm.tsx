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
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { useState, useEffect } from "react"
import { useStore, type Project } from "@/lib/store"
import { toast } from "sonner"

export function ProjectForm({ open, onOpenChange, editing }: { open: boolean; onOpenChange: (open: boolean) => void; editing?: Project | null }) {
    const [name, setName] = useState('');
    const [clientId, setClientId] = useState('');
    const [type, setType] = useState('');
    const [value, setValue] = useState('');
    const [status, setStatus] = useState('Orçamento');
    const [startDate, setStartDate] = useState<Date>();
    const [deadline, setDeadline] = useState<Date>();
    const [repo, setRepo] = useState('');
    const [site, setSite] = useState('');
    const [description, setDescription] = useState('');
    const [generateInstallments, setGenerateInstallments] = useState(false);
    const [installments, setInstallments] = useState('1');
    const [firstDueDate, setFirstDueDate] = useState('');
    const [progress, setProgress] = useState('0');
    const { clients, addProject, updateProject, addPayment, addTask } = useStore();

    const statusMap: Record<string, string> = {
        'orcamento': 'Orçamento',
        'aguardando': 'Aguardando Aprovação',
        'desenvolvimento': 'Em Desenvolvimento',
        'concluido': 'Concluído',
    };

    const typeMap: Record<string, string> = {
        'site': 'Site Institucional',
        'ecommerce': 'E-commerce',
        'landing': 'Landing Page',
        'app': 'App Mobile',
        'sistema': 'Sistema Web',
        'manutencao': 'Manutenção',
        'outro': 'Outro',
    };

    const resetForm = () => {
        setName('');
        setClientId('');
        setType('');
        setValue('');
        setStatus('Orçamento');
        setStartDate(undefined);
        setDeadline(undefined);
        setRepo('');
        setSite('');
        setDescription('');
        setProgress('0');
        setGenerateInstallments(false);
        setInstallments('1');
        setFirstDueDate('');
    };

    // Reverse maps for edit mode
    const reverseStatusMap: Record<string, string> = Object.fromEntries(Object.entries(statusMap).map(([k, v]) => [v, k]));
    const reverseTypeMap: Record<string, string> = Object.fromEntries(Object.entries(typeMap).map(([k, v]) => [v, k]));

    useEffect(() => {
        if (editing) {
            setName(editing.name);
            const matchedClient = clients.find(c => c.name === editing.client);
            setClientId(matchedClient ? String(matchedClient.id) : '');
            setType(reverseTypeMap[editing.type] || editing.type);
            setValue(String(editing.value));
            setStatus(reverseStatusMap[editing.status] || editing.status);
            setStartDate(new Date(editing.startDate + 'T12:00:00'));
            setDeadline(new Date(editing.deadline + 'T12:00:00'));
            setRepo(editing.repoLink || '');
            setSite(editing.siteLink || '');
            setProgress(String(editing.progress));
            setGenerateInstallments(false);
        } else {
            resetForm();
        }
    }, [editing, open]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name || !clientId || !type || !value || !startDate || !deadline) {
            toast.error('Preencha todos os campos obrigatórios.');
            return;
        }

        if (generateInstallments && (!installments || !firstDueDate)) {
            toast.error('Preencha os dados do parcelamento.');
            return;
        }

        const selectedClient = clients.find(c => c.id === clientId);

        const finalStatus = statusMap[status] || status;
        const finalProgress = finalStatus === 'Concluído' ? 100 : Number(progress);

        const projectData = {
            name,
            clientId,
            client: selectedClient?.name || '',
            type: typeMap[type] || type,
            status: finalStatus,
            value: Number(value),
            startDate: startDate.toISOString().split('T')[0],
            deadline: deadline.toISOString().split('T')[0],
            progress: finalProgress,
            repoLink: repo || undefined,
            siteLink: site || undefined,
        };

        try {
            if (editing) {
                await updateProject(editing.id, projectData);
                toast.success('Projeto atualizado!');
            } else {
                const newProjectId = await addProject(projectData);

                // Mestre de Onboarding: Criar tarefas padrão baseadas no tipo
                const initialTasks = [
                    { title: 'Reunião de Kickoff & Coleta de Materiais', priority: 'High', status: 'Todo' },
                    { title: 'Setup de Repositório e Ambientes (Cofre)', priority: 'High', status: 'Todo' },
                    { title: 'Desenvolvimento do MVP / Layout', priority: 'Medium', status: 'Todo' },
                    { title: 'Aprovação do Cliente', priority: 'Medium', status: 'Todo' },
                    { title: 'Deploy e Entrega Final', priority: 'High', status: 'Todo' }
                ];

                for (const task of initialTasks) {
                    await addTask({
                        projectId: newProjectId,
                        title: task.title,
                        priority: task.priority as 'High' | 'Medium' | 'Low',
                        status: task.status as 'Todo' | 'In Progress' | 'Done'
                    });
                }

                if (generateInstallments) {
                    const totalValue = Number(value);
                    const numInstallments = Number(installments);
                    const installmentValue = totalValue / numInstallments;
                    const date = new Date(firstDueDate + 'T12:00:00'); // Ensure date is parsed correctly

                    for (let i = 0; i < numInstallments; i++) {
                        const dueDate = new Date(date);
                        dueDate.setMonth(date.getMonth() + i);

                        await addPayment({
                            clientId,
                            client: selectedClient?.name || '',
                            projectId: newProjectId,
                            project: name,
                            value: installmentValue,
                            status: 'Pendente',
                            dueDate: dueDate.toISOString().split('T')[0],
                            paidDate: undefined,
                            method: undefined,
                            nf: undefined,
                            installmentNumber: i + 1,
                            installmentTotal: numInstallments,
                        });
                    }
                    toast.success(`Projeto criado e ${numInstallments} parcelas geradas!`);
                } else {
                    toast.success('Projeto criado com sucesso!');
                }
            }
            resetForm();
            onOpenChange(false);
        } catch (error: any) {
            toast.error(error.message || 'Erro ao processar requisição');
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>{editing ? 'Editar Projeto' : 'Novo Projeto'}</DialogTitle>
                    <DialogDescription>
                        Crie um novo projeto. Preencha todos os campos obrigatórios.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nome do Projeto *</Label>
                            <Input id="name" placeholder="Ex: E-commerce V2" value={name} onChange={(e) => setName(e.target.value)} />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="client">Cliente *</Label>
                                <Select value={clientId} onValueChange={setClientId}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecione um cliente" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {clients.map(client => (
                                            <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="type">Tipo de Projeto *</Label>
                                <Select value={type} onValueChange={setType}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecione o tipo" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="site">Site Institucional</SelectItem>
                                        <SelectItem value="ecommerce">E-commerce</SelectItem>
                                        <SelectItem value="landing">Landing Page</SelectItem>
                                        <SelectItem value="app">App Mobile</SelectItem>
                                        <SelectItem value="sistema">Sistema Web</SelectItem>
                                        <SelectItem value="manutencao">Manutenção</SelectItem>
                                        <SelectItem value="outro">Outro</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="value">Valor (R$) *</Label>
                                <Input id="value" type="number" placeholder="0,00" value={value} onChange={(e) => setValue(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="status">Status Inicial *</Label>
                                <Select value={status} onValueChange={setStatus}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="orcamento">Orçamento</SelectItem>
                                        <SelectItem value="aguardando">Aguardando Aprovação</SelectItem>
                                        <SelectItem value="desenvolvimento">Em Desenvolvimento</SelectItem>
                                        <SelectItem value="concluido">Concluído</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {!editing && (
                            <div className="rounded-md border p-4 bg-muted/30 space-y-4">
                                <div className="flex items-center space-x-2">
                                    <input
                                        type="checkbox"
                                        id="generateInstallments"
                                        checked={generateInstallments}
                                        onChange={(e) => setGenerateInstallments(e.target.checked)}
                                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                    />
                                    <Label htmlFor="generateInstallments" className="cursor-pointer font-medium">Gerar Parcelamento Automático</Label>
                                </div>

                                {generateInstallments && (
                                    <div className="grid grid-cols-2 gap-4 pt-2 animate-in fade-in slide-in-from-top-2">
                                        <div className="space-y-2">
                                            <Label>Nº Parcelas</Label>
                                            <Input
                                                type="number"
                                                id="installments"
                                                min="1"
                                                max="24"
                                                value={installments}
                                                onChange={(e) => setInstallments(e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Vencimento da 1ª</Label>
                                            <Input
                                                type="date"
                                                id="firstDueDate"
                                                value={firstDueDate}
                                                onChange={(e) => setFirstDueDate(e.target.value)}
                                            />
                                        </div>
                                        <p className="text-xs text-muted-foreground col-span-2">
                                            Serão gerados {installments} pagamentos de R$ {value && installments ? (Number(value) / Number(installments)).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '0,00'} com status "Pendente".
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2 flex flex-col">
                                <Label>Data de Início *</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !startDate && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {startDate ? format(startDate, "PPP", { locale: ptBR }) : <span>Selecione uma data</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={startDate}
                                            onSelect={setStartDate}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                            <div className="space-y-2 flex flex-col">
                                <Label>Previsão de Entrega *</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !deadline && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {deadline ? format(deadline, "PPP", { locale: ptBR }) : <span>Selecione uma data</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={deadline}
                                            onSelect={setDeadline}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="repo">Repositório (URL)</Label>
                                <Input id="repo" placeholder="github.com/..." value={repo} onChange={(e) => setRepo(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="site">URL do Projeto</Label>
                                <Input id="site" placeholder="projeto.com.br" value={site} onChange={(e) => setSite(e.target.value)} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Descrição / Observações</Label>
                            <Textarea id="description" placeholder="Detalhes do projeto..." value={description} onChange={(e) => setDescription(e.target.value)} />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => onOpenChange(false)} type="button">Cancelar</Button>
                        <Button type="submit">{editing ? 'Salvar Alterações' : 'Criar Projeto'}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
