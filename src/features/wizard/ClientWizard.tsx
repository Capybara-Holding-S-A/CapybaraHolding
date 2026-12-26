import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useStore } from "@/lib/store"
import { useState } from "react"
import { toast } from "sonner"
import { WizardStepIndicator } from "./WizardStepIndicator"
import { ClientAccessDialog } from "@/features/clients/components/ClientAccessDialog"
import { Plus, X, Building2, User, BriefcaseBusiness, Mail, Phone, Rocket, LayoutTemplate, Globe, Calculator, CreditCard, CalendarCheck, ShieldCheck } from "lucide-react"

interface ClientWizardProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function ClientWizard({ open, onOpenChange }: ClientWizardProps) {
    const [step, setStep] = useState(1);
    const [accessDialogOpen, setAccessDialogOpen] = useState(false);
    const { addClient, addProject, updateProject, addBudget, addMaintenance, addPayment } = useStore();

    // IDs stored to link subsequent steps
    const [clientId, setClientId] = useState<string | null>(null);
    const [clientEmail, setClientEmail] = useState('');
    const [projectId, setProjectId] = useState<string | null>(null);
    const [clientName, setClientName] = useState('');

    // Step 1: Client Data
    const [clientType, setClientType] = useState<'PF' | 'PJ'>('PJ');
    const [clientData, setClientData] = useState({
        name: '', cpf_cnpj: '', email: '', phone: '', address: '', city: '', state: ''
    });

    // Step 2: Project Data
    const [projectData, setProjectData] = useState({
        name: '', type: 'E-commerce', value: 0, deadline: '', repoLink: '', siteLink: ''
    });

    // Step 3: Budget & Installments
    const [budgetData, setBudgetData] = useState({
        title: '',
        validity: '15',
        notes: '',
        items: [{ desc: '', qtd: 1, value: 0 }],
        hasInstallments: false,
        installmentsCount: 1,
        firstDueDate: '',
        paymentMethod: 'PIX'
    });

    // Step 4: Maintenance
    const [maintenanceData, setMaintenanceData] = useState<{
        hoursIncluded: number;
        monthlyFee: number;
        extraHourFee: number;
        paymentDay: number;
        startDate: string;
        notes: string;
        durationMonths?: number;
    }>({
        hoursIncluded: 4,
        monthlyFee: 100,
        extraHourFee: 60,
        paymentDay: 10,
        startDate: new Date().toISOString().split('T')[0],
        notes: ''
    });

    const handleNextStep = () => setStep(prev => prev + 1);
    const handleSkipStep = () => setStep(prev => prev + 1);

    // --- Actions ---

    const handleSaveClient = async () => {
        if (!clientData.name) return toast.error('Nome é obrigatório');
        if (!clientData.email) return toast.error('Email é obrigatório. Necessário para acesso do cliente.');

        toast.promise(
            addClient({ ...clientData, type: clientType, status: 'Ativo', serviceTags: ['devweb'] as string[] }),
            {
                loading: 'Provisionando acessos e salvando cliente...',
                success: (newId) => {
                    setClientId(newId);
                    setClientEmail(clientData.email);
                    setClientName(clientData.name);
                    handleNextStep();
                    return 'Cliente cadastrado no banco de dados!';
                },
                error: (err) => err.message || 'Erro ao cadastrar cliente'
            }
        );
    };

    const handleSaveProject = async () => {
        if (!clientId) return;
        if (!projectData.name) return toast.error('Nome do projeto obrigatório');

        try {
            const newId = await addProject({
                ...projectData,
                clientId,
                client: clientName,
                status: 'Em Desenvolvimento',
                startDate: new Date().toISOString().split('T')[0],
                progress: 0
            });
            setProjectId(newId);
            toast.success('Projeto criado!');
            handleNextStep();
        } catch (error: any) {
            toast.error(error.message || 'Erro ao criar projeto');
        }
    };

    const handleSaveBudget = async () => {
        if (!clientId) return;
        const total = budgetData.items.reduce((acc, item) => acc + (item.qtd * item.value), 0);

        if (total === 0) return toast.error('Adicione itens ao orçamento');

        try {
            // Update Project Value with Budget Total
            if (projectId) {
                await updateProject(projectId, { value: total });
            }

            // Create Budget
            await addBudget({
                number: `${Math.floor(Math.random() * 1000)}/${new Date().getFullYear()}`,
                clientId,
                client: clientName,
                title: budgetData.title || `Orçamento - ${projectData.name}`,
                date: new Date().toISOString().split('T')[0],
                validity: Number(budgetData.validity),
                status: 'Aprovado', // Auto-approve in wizard flow for simplicity
                total,
                items: budgetData.items
            });

            // Generate Installments if requested
            if (budgetData.hasInstallments) {
                const installmentValue = total / budgetData.installmentsCount;
                // Use local date handling to prevent timezone shifts
                const [y, m, d] = (budgetData.firstDueDate || new Date().toISOString().split('T')[0]).split('-').map(Number);
                let currentDate = new Date(y, m - 1, d);

                for (let i = 1; i <= budgetData.installmentsCount; i++) {
                    const dueYear = currentDate.getFullYear();
                    const dueMonth = String(currentDate.getMonth() + 1).padStart(2, '0');
                    const dueDay = String(currentDate.getDate()).padStart(2, '0');
                    const dueDateString = `${dueYear}-${dueMonth}-${dueDay}`;

                    await addPayment({
                        clientId,
                        client: clientName,
                        projectId: projectId || 'Projeto Geral',
                        project: projectData.name || 'Projeto Geral',
                        value: installmentValue,
                        status: 'Pendente',
                        dueDate: dueDateString,
                        paidDate: undefined,
                        method: budgetData.paymentMethod as any,
                        nf: undefined,
                        installmentNumber: i,
                        installmentTotal: budgetData.installmentsCount
                    });

                    // Add 1 month for next installment
                    currentDate.setMonth(currentDate.getMonth() + 1);
                }
                toast.success(`${budgetData.installmentsCount} parcelas geradas!`);
            } else {
                toast.success('Orçamento salvo e Valor do Projeto atualizado!');
            }

            handleNextStep();
        } catch (error: any) {
            toast.error(error.message || 'Erro ao salvar orçamento, tente novamente');
        }
    };

    const handleSaveMaintenance = async () => {
        if (!clientId) return;

        try {
            let endDate: string | undefined = undefined;
            if (maintenanceData.durationMonths) {
                const start = new Date(maintenanceData.startDate);
                const end = new Date(start.setMonth(start.getMonth() + maintenanceData.durationMonths));
                endDate = end.toISOString().split('T')[0];
            }

            await addMaintenance({
                clientId,
                clientName,
                siteUrl: projectData.siteLink || '',
                hoursIncluded: maintenanceData.hoursIncluded,
                monthlyFee: maintenanceData.monthlyFee,
                extraHourFee: maintenanceData.extraHourFee,
                paymentDay: maintenanceData.paymentDay,
                status: 'Ativo',
                startDate: maintenanceData.startDate,
                durationMonths: maintenanceData.durationMonths,
                endDate: endDate,
                notes: maintenanceData.notes
            });

            toast.success('Contrato de manutenção ativo!');
            // Open access dialog if client has email, otherwise just close
            if (clientEmail) {
                setAccessDialogOpen(true);
            } else {
                onOpenChange(false);
            }
        } catch (error: any) {
            toast.error(error.message || 'Erro ao gerenciar contrato de manutenção');
        }
    };

    // --- Renders ---

    const renderStep1 = () => (
        <div className="grid gap-6 py-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex gap-4 mb-2">
                <label className={`relative flex flex-1 items-start gap-4 cursor-pointer border-2 p-4 rounded-xl transition-all duration-200 ${clientType === 'PJ' ? 'border-primary bg-primary/5 shadow-md scale-[1.02]' : 'border-border hover:bg-muted/50 hover:border-primary/50'}`}>
                    <input
                        type="radio"
                        name="clientType"
                        value="PJ"
                        checked={clientType === 'PJ'}
                        onChange={() => setClientType('PJ')}
                        className="sr-only"
                    />
                    <div className={`p-2 rounded-lg ${clientType === 'PJ' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                        <Building2 className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col flex-1">
                        <span className="font-semibold text-base">Pessoa Jurídica</span>
                        <span className="text-sm text-muted-foreground">Empresa / CNPJ</span>
                    </div>
                    {clientType === 'PJ' && <div className="absolute top-4 right-4 w-3 h-3 bg-primary rounded-full animate-pulse" />}
                </label>

                <label className={`relative flex flex-1 items-start gap-4 cursor-pointer border-2 p-4 rounded-xl transition-all duration-200 ${clientType === 'PF' ? 'border-primary bg-primary/5 shadow-md scale-[1.02]' : 'border-border hover:bg-muted/50 hover:border-primary/50'}`}>
                    <input
                        type="radio"
                        name="clientType"
                        value="PF"
                        checked={clientType === 'PF'}
                        onChange={() => setClientType('PF')}
                        className="sr-only"
                    />
                    <div className={`p-2 rounded-lg ${clientType === 'PF' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                        <User className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col flex-1">
                        <span className="font-semibold text-base">Pessoa Física</span>
                        <span className="text-sm text-muted-foreground">Individual / CPF</span>
                    </div>
                    {clientType === 'PF' && <div className="absolute top-4 right-4 w-3 h-3 bg-primary rounded-full animate-pulse" />}
                </label>
            </div>

            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 mb-2 border-b text-sm font-medium text-muted-foreground">
                    <BriefcaseBusiness className="w-4 h-4" /> Dados Cadastrais
                </div>
                <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                        <Label className="font-medium">{clientType === 'PJ' ? 'Razão Social *' : 'Nome Completo *'}</Label>
                        <Input
                            className="bg-muted/30 focus-visible:bg-background transition-colors"
                            placeholder={clientType === 'PJ' ? 'Ex: Tech Corp Ltda.' : 'Ex: João da Silva'}
                            value={clientData.name}
                            onChange={e => setClientData({ ...clientData, name: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="font-medium">CPF / CNPJ</Label>
                        <Input
                            className="bg-muted/30 focus-visible:bg-background transition-colors"
                            placeholder={clientType === 'PJ' ? '00.000.000/0000-00' : '000.000.000-00'}
                            value={clientData.cpf_cnpj}
                            onChange={e => setClientData({ ...clientData, cpf_cnpj: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="font-medium flex items-center gap-2"><Mail className="w-4 h-4 text-muted-foreground" /> Email *</Label>
                        <Input
                            className="bg-muted/30 focus-visible:bg-background transition-colors"
                            placeholder="contato@cliente.com"
                            value={clientData.email}
                            onChange={e => setClientData({ ...clientData, email: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="font-medium flex items-center gap-2"><Phone className="w-4 h-4 text-muted-foreground" /> Whatsapp / Telefone</Label>
                        <Input
                            className="bg-muted/30 focus-visible:bg-background transition-colors"
                            placeholder="(00) 90000-0000"
                            value={clientData.phone}
                            onChange={e => setClientData({ ...clientData, phone: e.target.value })}
                        />
                    </div>
                </div>
            </div>
        </div>
    );

    const renderStep2 = () => (
        <div className="grid gap-6 py-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between bg-primary/10 border border-primary/20 p-3 rounded-xl shadow-sm text-sm mb-2">
                <div className="flex items-center gap-3">
                    <div className="bg-primary/20 p-2 rounded-lg">
                        {clientType === 'PJ' ? <Building2 className="w-4 h-4 text-primary" /> : <User className="w-4 h-4 text-primary" />}
                    </div>
                    <span className="text-muted-foreground">Cliente Ativo: <strong className="text-foreground text-base tracking-tight">{clientName}</strong></span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold px-2 py-1 bg-background rounded-md shadow-sm">
                    Step 1 Concluído ✓
                </div>
            </div>
            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 mb-2 border-b text-sm font-medium text-muted-foreground">
                    <Rocket className="w-4 h-4" /> Detalhes do Projeto
                </div>
                <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                        <Label className="font-medium">Nome do Projeto *</Label>
                        <Input
                            className="bg-muted/30 focus-visible:bg-background transition-colors"
                            placeholder="Ex: Landing Page Vendas"
                            value={projectData.name}
                            onChange={e => setProjectData({ ...projectData, name: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="font-medium flex items-center gap-2"><LayoutTemplate className="w-4 h-4 text-muted-foreground" /> Tipo do Projeto</Label>
                        <Select value={projectData.type} onValueChange={v => setProjectData({ ...projectData, type: v })}>
                            <SelectTrigger className="bg-muted/30 focus:bg-background transition-colors"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="E-commerce">E-commerce</SelectItem>
                                <SelectItem value="Landing Page">Landing Page</SelectItem>
                                <SelectItem value="Sistema Web">Sistema Web</SelectItem>
                                <SelectItem value="App Mobile">App Mobile</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label className="font-medium flex items-center gap-2"><CalendarCheck className="w-4 h-4 text-muted-foreground" /> Prazo Final</Label>
                        <Input
                            className="bg-muted/30 focus-visible:bg-background transition-colors"
                            type="date"
                            value={projectData.deadline}
                            onChange={e => setProjectData({ ...projectData, deadline: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="font-medium flex items-center gap-2"><Globe className="w-4 h-4 text-muted-foreground" /> Domínio / Link URL</Label>
                        <Input
                            className="bg-muted/30 focus-visible:bg-background transition-colors"
                            placeholder="https://"
                            value={projectData.siteLink}
                            onChange={e => setProjectData({ ...projectData, siteLink: e.target.value })}
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-start gap-3 p-3 text-sm text-blue-700 bg-blue-50 dark:bg-blue-900/10 dark:text-blue-400 rounded-lg border border-blue-200 dark:border-blue-900/50">
                <Calculator className="w-5 h-5 shrink-0 mt-0.5" />
                <p>
                    O valor financeiro deste projeto será calculado automaticamente no <strong>próximo passo (Orçamento)</strong>, onde você poderá adicionar os itens vendidos e parcelamentos.
                </p>
            </div>
        </div>
    );

    const renderStep3 = () => (
        <div className="py-4 space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between bg-primary/10 border border-primary/20 p-3 rounded-xl shadow-sm text-sm mb-4">
                <div className="flex items-center gap-3">
                    <div className="bg-primary/20 p-2 rounded-lg">
                        <Calculator className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground">Projeto Vinculado: <strong className="text-foreground text-base tracking-tight">{projectData.name || 'Novo Projeto'}</strong></span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold px-2 py-1 bg-background rounded-md shadow-sm">
                    Step 2 Concluído ✓
                </div>
            </div>

            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-5">
                <div className="flex items-center gap-2 pb-2 border-b text-sm font-medium text-muted-foreground">
                    <CreditCard className="w-4 h-4" /> Composição do Orçamento
                </div>

                <div className="space-y-2">
                    <Label className="font-medium">Título do Orçamento Oficial</Label>
                    <Input className="bg-muted/30 focus-visible:bg-background transition-colors text-lg" value={budgetData.title} onChange={e => setBudgetData({ ...budgetData, title: e.target.value })} placeholder="Ex: Desenvolvimento de E-commerce + Setup SEO" />
                </div>

                <div className="space-y-4">
                    <Label className="font-medium">Itens e Serviços Vendidos</Label>
                    <div className="space-y-3">
                        {budgetData.items.map((item, index) => (
                            <div key={index} className="flex gap-3 items-start bg-muted/20 p-3 rounded-lg border border-border/50 transition-all hover:bg-muted/40">
                                <div className="flex-1 space-y-1">
                                    <Label className="text-xs text-muted-foreground">Descrição do Item</Label>
                                    <Input
                                        className="bg-background"
                                        placeholder="Ex: Licença Anual do Tema"
                                        value={item.desc}
                                        onChange={e => {
                                            const newItems = [...budgetData.items];
                                            newItems[index].desc = e.target.value;
                                            setBudgetData({ ...budgetData, items: newItems });
                                        }}
                                    />
                                </div>
                                <div className="w-24 space-y-1">
                                    <Label className="text-xs text-muted-foreground">Qtd</Label>
                                    <Input
                                        className="bg-background text-center"
                                        type="number"
                                        placeholder="1"
                                        value={item.qtd}
                                        onChange={e => {
                                            const newItems = [...budgetData.items];
                                            newItems[index].qtd = Number(e.target.value);
                                            setBudgetData({ ...budgetData, items: newItems });
                                        }}
                                    />
                                </div>
                                <div className="w-32 space-y-1">
                                    <Label className="text-xs text-muted-foreground">Valor Un. (R$)</Label>
                                    <Input
                                        className="bg-background"
                                        type="number"
                                        placeholder="0.00"
                                        value={item.value}
                                        onChange={e => {
                                            const newItems = [...budgetData.items];
                                            newItems[index].value = Number(e.target.value);
                                            setBudgetData({ ...budgetData, items: newItems });
                                        }}
                                    />
                                </div>
                                <div className="pt-6">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="hover:bg-red-50 hover:text-red-500 transition-colors"
                                        onClick={() => {
                                            setBudgetData({
                                                ...budgetData,
                                                items: budgetData.items.filter((_, i) => i !== index)
                                            });
                                        }}
                                    >
                                        <X className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                        <Button
                            variant="outline"
                            size="sm"
                            className="text-primary hover:text-primary hover:bg-primary/5 border-primary/20"
                            onClick={() => setBudgetData({ ...budgetData, items: [...budgetData.items, { desc: '', qtd: 1, value: 0 }] })}
                        >
                            <Plus className="w-4 h-4 mr-1" /> Adicionar Mais Itens
                        </Button>

                        <div className="text-xl font-bold bg-primary/5 text-primary px-4 py-2 rounded-lg border border-primary/20">
                            Total: R$ {budgetData.items.reduce((acc, item) => acc + (item.qtd * item.value), 0).toFixed(2)}
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg transition-colors ${budgetData.hasInstallments ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}`}>
                            <CalendarCheck className="w-5 h-5" />
                        </div>
                        <div>
                            <Label htmlFor="installments" className="cursor-pointer font-bold text-base">Configurar Parcelamento Financeiro?</Label>
                            <p className="text-sm text-muted-foreground">Gera o fluxo de recebimentos automaticamente no Contas a Receber.</p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="installments" className="sr-only peer" checked={budgetData.hasInstallments} onChange={e => setBudgetData({ ...budgetData, hasInstallments: e.target.checked })} />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white text-primary after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                    </label>
                </div>

                {budgetData.hasInstallments && (
                    <div className="grid grid-cols-3 gap-5 bg-background border p-4 rounded-lg mt-4 animate-in fade-in slide-in-from-top-2">
                        <div className="space-y-2">
                            <Label className="font-medium text-muted-foreground">Parcelas</Label>
                            <Select value={String(budgetData.installmentsCount)} onValueChange={v => setBudgetData({ ...budgetData, installmentsCount: Number(v) })}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    {[...Array(12)].map((_, i) => (
                                        <SelectItem key={i + 1} value={String(i + 1)}>{i + 1}x vezes</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label className="font-medium text-muted-foreground">Vencimento da 1ª</Label>
                            <Input
                                type="date"
                                value={budgetData.firstDueDate}
                                onChange={e => setBudgetData({ ...budgetData, firstDueDate: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="font-medium text-muted-foreground">Método Recebimento</Label>
                            <Select value={budgetData.paymentMethod} onValueChange={v => setBudgetData({ ...budgetData, paymentMethod: v })}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="PIX">PIX Direto</SelectItem>
                                    <SelectItem value="Boleto">Boleto Bancário</SelectItem>
                                    <SelectItem value="Cartão">Cartão de Crédito</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    const renderStep4 = () => (
        <div className="grid gap-6 py-4 animate-in fade-in slide-in-from-bottom-2 duration-300">

            <div className="flex items-center justify-between bg-primary/10 border border-primary/20 p-3 rounded-xl shadow-sm text-sm mb-2">
                <div className="flex items-center gap-3">
                    <div className="bg-primary/20 p-2 rounded-lg">
                        <ShieldCheck className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground">Geração de Orçamento: <strong className="text-foreground text-base tracking-tight">Step 3 Concluído ✓</strong></span>
                </div>
            </div>

            <div className="bg-linear-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-orange-900/10 p-6 rounded-xl border-l-4 border-l-orange-500 border-t border-r border-b border-orange-200 dark:border-orange-900/50 shadow-sm space-y-6">
                <div className="flex items-start gap-4 pb-2 border-b border-orange-200/50 dark:border-orange-900/50">
                    <div className="bg-orange-500/20 p-2.5 rounded-xl">
                        <ShieldCheck className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-orange-900 dark:text-orange-300">Contrato de Manutenção Ativa</h3>
                        <p className="text-sm text-orange-700/80 dark:text-orange-400/80">Configure serviços recorrentes, horas técnicas e fidelidade.</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6 bg-white/50 dark:bg-background/50 p-4 rounded-xl border border-orange-100 dark:border-orange-900/30">
                    <div className="space-y-2">
                        <Label className="text-orange-900 dark:text-orange-200 font-semibold">Valor da Mensalidade (R$)</Label>
                        <Input
                            className="bg-background border-orange-200 focus-visible:ring-orange-500 text-lg font-medium"
                            type="number"
                            value={maintenanceData.monthlyFee}
                            onChange={e => setMaintenanceData({ ...maintenanceData, monthlyFee: Number(e.target.value) })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-orange-900 dark:text-orange-200 font-semibold">Dia de Faturamento</Label>
                        <Input
                            className="bg-background border-orange-200 focus-visible:ring-orange-500"
                            type="number"
                            min="1"
                            max="28"
                            value={maintenanceData.paymentDay}
                            onChange={e => setMaintenanceData({ ...maintenanceData, paymentDay: Number(e.target.value) })}
                            placeholder="Dia 10"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6 bg-white/50 dark:bg-background/50 p-4 rounded-xl border border-orange-100 dark:border-orange-900/30">
                    <div className="space-y-2">
                        <Label className="text-orange-900 dark:text-orange-200 font-semibold">Horas / SLA Mensal</Label>
                        <Input
                            className="bg-background border-orange-200 focus-visible:ring-orange-500"
                            type="number"
                            value={maintenanceData.hoursIncluded}
                            onChange={e => setMaintenanceData({ ...maintenanceData, hoursIncluded: Number(e.target.value) })}
                        />
                        <p className="text-xs text-orange-700/60 dark:text-orange-400/60">Horas técnicas englobadas no pacote</p>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-orange-900 dark:text-orange-200 font-semibold">Valor Hora Adicional (R$)</Label>
                        <Input
                            className="bg-background border-orange-200 focus-visible:ring-orange-500"
                            type="number"
                            value={maintenanceData.extraHourFee}
                            onChange={e => setMaintenanceData({ ...maintenanceData, extraHourFee: Number(e.target.value) })}
                        />
                        <p className="text-xs text-orange-700/60 dark:text-orange-400/60">Custo extra caso ultrapasse o pacote</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label className="text-orange-900 dark:text-orange-200 font-semibold">Data Inicial do Contrato</Label>
                        <Input
                            className="bg-background border-orange-200 focus-visible:ring-orange-500"
                            type="date"
                            value={maintenanceData.startDate}
                            onChange={e => setMaintenanceData({ ...maintenanceData, startDate: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label className="text-orange-900 dark:text-orange-200 font-semibold">Período de Fidelidade</Label>
                        <Select
                            value={maintenanceData.durationMonths ? String(maintenanceData.durationMonths) : '0'}
                            onValueChange={(v) => setMaintenanceData({ ...maintenanceData, durationMonths: v === '0' ? undefined : Number(v) })}
                        >
                            <SelectTrigger className="bg-background border-orange-200 focus:ring-orange-500"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="0">Recorrente (Sem Fidelidade)</SelectItem>
                                <SelectItem value="6">Contrato de 6 Meses</SelectItem>
                                <SelectItem value="12">Contrato de 12 Meses</SelectItem>
                                <SelectItem value="24">Contrato de 24 Meses</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent className="sm:max-w-[850px] max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-2xl border border-border/50 shadow-2xl p-6" onPointerDownOutside={(e) => e.preventDefault()}>
                    <DialogHeader className="pb-4 border-b">
                        <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                            <Rocket className="w-6 h-6 text-primary" /> Setup do Cliente
                        </DialogTitle>
                        <DialogDescription className="text-base mt-2">
                            Complete o fluxo para configurar acessos, projeto financeiro e contrato de uma vez.
                        </DialogDescription>
                    </DialogHeader>

                    <WizardStepIndicator
                        currentStep={step}
                        steps={["Cliente", "Projeto", "Orçamento", "Manutenção"]}
                    />

                    <div className="min-h-[300px]">
                        {step === 1 && renderStep1()}
                        {step === 2 && renderStep2()}
                        {step === 3 && renderStep3()}
                        {step === 4 && renderStep4()}
                    </div>

                    <div className="flex justify-between pt-4 border-t">
                        <Button variant="ghost" onClick={() => onOpenChange(false)}>
                            Cancelar / Fechar
                        </Button>

                        <div className="flex gap-2">
                            {step > 1 && step < 4 && (
                                <Button variant="outline" onClick={handleSkipStep}>
                                    Pular Etapa
                                </Button>
                            )}

                            {step === 1 && <Button onClick={handleSaveClient}>Salvar Cliente &amp; Ir para Projeto</Button>}
                            {step === 2 && <Button onClick={handleSaveProject}>Salvar Projeto &amp; Ir para Orçamento</Button>}
                            {step === 3 && <Button onClick={handleSaveBudget}>Salvar &amp; Ir para Manutenção</Button>}
                            {step === 4 && <Button onClick={handleSaveMaintenance}>Finalizar Tudo</Button>}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
            {clientId && clientEmail && (
                <ClientAccessDialog
                    open={accessDialogOpen}
                    onOpenChange={(o) => {
                        setAccessDialogOpen(o);
                        if (!o) onOpenChange(false);
                    }}
                    clientId={clientId}
                    clientName={clientName}
                    clientEmail={clientEmail}
                />
            )}
        </>
    )
}
