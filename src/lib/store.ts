import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '@/lib/supabase';

export interface Profile {
    name: string;
    cpf_cnpj: string;
    email: string;
    phone: string;
    address: string;
    bankInfo: string;
    logoUrl: string;
    pixKey: string;
    pixKeyType: string;
}

export interface Client {
    id: string;
    supabaseId?: string;
    name: string;
    corporateName?: string;
    type: string;
    status: string;
    email: string;
    phone: string;
    address: string;
    cpf_cnpj: string;
    city: string;
    state: string;
    notes?: string;
    contactPerson?: string;
    site?: string;
    origin?: string;
    serviceTags: string[];
}

export interface Project {
    id: string;
    clientId: string;
    name: string;
    client: string;
    type: string;
    status: string;
    value: number;
    startDate: string;
    deadline: string;
    progress: number;
    priority?: string;
    repoLink?: string;
    siteLink?: string;
}

export interface Payment {
    id: string;
    clientId?: string;
    projectId?: string;
    maintenanceId?: string;
    client: string;
    project: string;
    value: number;
    status: string;
    dueDate: string;
    paidDate?: string | null;
    method?: string;
    nf?: string | null;
    installmentNumber?: number;
    installmentTotal?: number;
}

export interface Budget {
    id: string;
    number: string;
    clientId: string;
    client: string;
    title: string;
    date: string;
    validity: number;
    status: string;
    total: number;
    items: { desc: string; qtd: number; value: number }[];
    notes?: string;
}

export interface Receipt {
    id: string;
    number: string;
    clientId: string;
    client: string;
    projectId?: string;
    project?: string;
    date: string;
    value: number;
    services: string;
}

export interface MaintenanceLog {
    id: string;
    date: string;
    month: string;
    hoursUsed: number;
    description: string;
}

export interface Maintenance {
    id: string;
    clientId: string;
    clientName: string;
    projectId?: string;
    projectName?: string;
    siteUrl?: string;
    status: string;
    serviceType?: 'devweb' | 'app' | 'social-media';
    hoursIncluded: number;
    monthlyFee: number;
    extraHourFee: number;
    paymentDay: number;
    startDate: string;
    endDate?: string;
    durationMonths?: number;
    domainExpiryDate?: string;
    notes?: string;
    logs: MaintenanceLog[];
}

export interface Contract {
    id: string;
    clientId: string;
    clientName: string;
    projectId?: string;
    projectName?: string;
    title: string;
    fileUrl?: string;
    fileName: string;
    fileBase64: string;
    uploadDate: string;
    notes?: string;
}

export interface Expense {
    id: string;
    description: string;
    category: string;
    value: number;
    date: string;
    status?: string;
    recurrence?: string;
}

export interface Task {
    id: string;
    projectId: string;
    title: string;
    status: string;
    priority: string;
    tags?: string[];
}

export interface Credential {
    id: string;
    projectId: string;
    title: string;
    url?: string;
    username?: string;
    password?: string;
    notes?: string;
    isExpired?: boolean;
}

export interface Domain {
    id: string;
    url: string;
    clientId: string;
    clientName: string;
    expiryDate: string;
    provider: string;
    status: string;
    notes?: string;
}

interface AppState {
    theme: 'light' | 'dark';
    clients: Client[];
    projects: Project[];
    payments: Payment[];
    budgets: Budget[];
    receipts: Receipt[];
    maintenances: Maintenance[];
    contracts: Contract[];
    expenses: Expense[];
    tasks: Task[];
    credentials: Credential[];
    domains: Domain[];
    revenueData: { name: string; revenue: number }[];
    profile: Profile;

    fetchAppData: () => Promise<void>;

    addClient: (client: Omit<Client, 'id'>) => Promise<string>;
    updateClient: (id: string, client: Partial<Client>) => Promise<void>;
    deleteClient: (id: string) => Promise<void>;

    addProject: (project: Omit<Project, 'id'>) => Promise<string>;
    updateProject: (id: string, project: Partial<Project>) => Promise<void>;
    deleteProject: (id: string) => Promise<void>;

    addPayment: (payment: Omit<Payment, 'id'>) => Promise<void>;
    updatePayment: (id: string, payment: Partial<Payment>) => Promise<void>;
    deletePayment: (id: string) => Promise<void>;

    addBudget: (budget: Omit<Budget, 'id'>) => Promise<string>;
    updateBudget: (id: string, budget: Partial<Budget>) => Promise<void>;
    deleteBudget: (id: string) => Promise<void>;

    addReceipt: (receipt: Omit<Receipt, 'id'>) => Promise<void>;
    deleteReceipt: (id: string) => Promise<void>;

    addMaintenance: (m: Omit<Maintenance, 'id' | 'logs'>) => Promise<void>;
    updateMaintenance: (id: string, m: Partial<Maintenance>) => Promise<void>;
    deleteMaintenance: (id: string) => Promise<void>;
    addMaintenanceLog: (maintenanceId: string, log: Omit<MaintenanceLog, 'id'>) => Promise<void>;
    deleteMaintenanceLog: (maintenanceId: string, logId: string) => Promise<void>;

    addContract: (c: Omit<Contract, 'id'>) => Promise<void>;
    deleteContract: (id: string) => Promise<void>;

    addExpense: (e: Omit<Expense, 'id'>) => Promise<void>;
    deleteExpense: (id: string) => Promise<void>;

    addTask: (t: Omit<Task, 'id'>) => Promise<void>;
    updateTask: (id: string, t: Partial<Task>) => Promise<void>;
    deleteTask: (id: string) => Promise<void>;

    addCredential: (c: Omit<Credential, 'id'>) => Promise<void>;
    updateCredential: (id: string, c: Partial<Credential>) => Promise<void>;
    deleteCredential: (id: string) => Promise<void>;

    addDomain: (d: Omit<Domain, 'id'>) => Promise<void>;
    updateDomain: (id: string, d: Partial<Domain>) => Promise<void>;
    deleteDomain: (id: string) => Promise<void>;

    setTheme: (theme: 'light' | 'dark') => void;
    setProfile: (profile: Partial<Profile>) => Promise<void>;

    generateMaintenanceInvoices: (monthYYYYMM: string) => void;
}

const getNextId = () => {
    return crypto.randomUUID();
};

export const useStore = create<AppState>()(
    persist(
        (set, get) => ({
            theme: 'light' as const,
            clients: [],
            projects: [],
            payments: [],
            budgets: [],
            receipts: [],
            maintenances: [],
            contracts: [],
            expenses: [],
            tasks: [],
            credentials: [],
            domains: [],
            revenueData: [],
            profile: {
                name: 'Seu Nome ou Empresa',
                cpf_cnpj: '00.000.000/0001-00',
                email: 'contato@seudominio.com',
                phone: '(11) 99999-9999',
                address: 'Rua Exemplo, 123 - Cidade/UF',
                bankInfo: '',
                logoUrl: '/logo.png',
                pixKey: '',
                pixKeyType: 'CPF',
            },

            fetchAppData: async () => {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) return;

                // 1. Fetch Admin Settings
                const { data: adminSettings } = await supabase
                    .from('admin_settings')
                    .select('*')
                    .eq('id', 1)
                    .single();

                if (adminSettings) {
                    set({
                        profile: {
                            name: adminSettings.name || '',
                            cpf_cnpj: adminSettings.cpf_cnpj || '',
                            email: adminSettings.email || '',
                            phone: adminSettings.phone || '',
                            address: adminSettings.address || '',
                            bankInfo: adminSettings.bank_info || '',
                            logoUrl: adminSettings.logo_url || '',
                            pixKey: adminSettings.pix_key || '',
                            pixKeyType: adminSettings.pix_key_type || 'CPF',
                        }
                    });
                }

                // 2. Load the rest if admin
                if (user.email === 'adm-vitor@capybaraholding.com.br') {
                    const [
                        { data: clientes },
                        { data: projetos },
                        { data: pagamentos },
                        { data: orcamentos },
                        { data: recibos },
                        { data: manutencoes },
                        { data: manutencaoLogs },
                        { data: despesas },
                        { data: tarefas },
                        { data: credenciais },
                        { data: contratos },
                        { data: dominios }
                    ] = await Promise.all([
                        supabase.from('clientes').select('*'),
                        supabase.from('projetos').select('*'),
                        supabase.from('pagamentos').select('*'),
                        supabase.from('orcamentos').select('*'),
                        supabase.from('recibos').select('*'),
                        supabase.from('manutencoes').select('*'),
                        supabase.from('manutencao_logs').select('*'),
                        supabase.from('despesas').select('*'),
                        supabase.from('tarefas').select('*'),
                        supabase.from('credenciais').select('*'),
                        supabase.from('contratos').select('*'),
                        supabase.from('dominios').select('*')
                    ]);

                    // We assume UI needs basic strings to not break, we map accordingly
                    const mappedClients = clientes?.filter(c => c.email !== import.meta.env.VITE_ADMIN_EMAIL).map(c => ({
                        id: c.id,
                        supabaseId: c.id,
                        name: c.nome || 'Desconhecido',
                        corporateName: c.empresa,
                        email: c.email || '',
                        phone: c.telefone || '',
                        type: c.client_type || 'PF',
                        status: c.status || 'Ativo',
                        address: c.address || '',
                        cpf_cnpj: c.cpf_cnpj || '',
                        city: c.city || '',
                        state: c.state || '',
                        notes: c.notes,
                        contactPerson: c.contact_person,
                        site: c.site,
                        origin: c.origin,
                        serviceTags: c.service_tags || ['devweb']
                    })) || [];

                    const mappedProjects = projetos?.map(p => {
                        const c = mappedClients.find(client => client.id === p.client_id);
                        return {
                            id: p.id, clientId: p.client_id, name: p.name, client: c ? c.name : 'Desconhecido', type: p.type || '', status: p.status as any || 'Em Andamento', value: p.value || 0, startDate: p.start_date || '', deadline: p.deadline || '', progress: p.progress || 0, repoLink: p.repo_link, siteLink: p.site_link
                        };
                    }) || [];

                    set({
                        clients: mappedClients,
                        projects: mappedProjects,
                        payments: pagamentos?.map(p => {
                            const c = mappedClients.find(client => client.id === p.client_id);
                            const proj = mappedProjects.find(project => project.id === p.project_id);
                            return {
                                id: p.id, clientId: p.client_id, projectId: p.project_id, maintenanceId: p.is_manual_maintenance ? 'manual' : p.maintenance_id, client: c ? c.name : 'Desconhecido', project: proj ? proj.name : ((p.is_manual_maintenance || p.maintenance_id) ? 'Manutenção / Hospedagem' : 'Pagamento Avulso'), value: p.value, status: p.status as any || 'Pendente', dueDate: p.due_date, paidDate: p.paid_date, method: p.method, nf: p.nf, installmentNumber: p.installment_number, installmentTotal: p.installment_total
                            };
                        }) || [],
                        budgets: orcamentos?.map(b => {
                            const c = mappedClients.find(client => client.id === b.client_id);

                            let parsedItems: any[] = [];
                            let parsedNotes = '';
                            if (b.notes) {
                                try {
                                    const parsed = JSON.parse(b.notes);
                                    if (parsed && Array.isArray(parsed.items)) {
                                        parsedItems = parsed.items;
                                        parsedNotes = parsed.notes || '';
                                    } else if (Array.isArray(parsed)) {
                                        parsedItems = parsed;
                                    }
                                } catch (e) {
                                    parsedNotes = b.notes;
                                }
                            }

                            return {
                                id: b.id, number: 'ORC-' + b.id.slice(0, 4), clientId: b.client_id, client: c ? c.name : 'Desconhecido', title: b.title, date: b.date, validity: 15, status: b.status || 'Enviado', total: Number(b.value) || 0, items: parsedItems, notes: parsedNotes
                            };
                        }) || [],
                        receipts: recibos?.map(r => {
                            const c = mappedClients.find(client => client.id === r.client_id);
                            return {
                                id: r.id, number: r.number, clientId: r.client_id, projectId: r.project_id, client: c ? c.name : 'Desconhecido', date: r.date, value: r.value, services: r.services
                            };
                        }) || [],
                        maintenances: manutencoes?.map(m => {
                            const c = mappedClients.find(client => client.id === m.client_id);
                            return {
                                id: m.id, clientId: m.client_id, clientName: c ? c.name : 'Desconhecido', siteUrl: m.site_url, status: m.status as any || 'Ativo', serviceType: (m.service_type as 'devweb' | 'app' | 'social-media') || 'devweb', hoursIncluded: m.hours_included || 0, monthlyFee: Number(m.monthly_fee) || 0, extraHourFee: Number(m.extra_hour_fee) || 0, paymentDay: m.payment_day || 1, startDate: m.start_date || '', endDate: m.end_date, durationMonths: m.duration_months, logs: (manutencaoLogs || []).filter(l => l.maintenance_id === m.id).map(l => ({ id: l.id, date: l.date, month: l.month, hoursUsed: l.hours_used, description: l.description }))
                            };
                        }) || [],
                        expenses: despesas?.map(d => ({
                            id: d.id, description: d.description, category: d.category as any, value: d.value, date: d.date, status: d.status as any
                        })) || [],
                        tasks: tarefas?.map(t => ({
                            id: t.id, projectId: t.project_id, title: t.title, status: t.status as any, priority: t.priority as any, tags: t.tags || []
                        })) || [],
                        credentials: credenciais?.map(c => ({
                            id: c.id, projectId: c.project_id, title: c.title, url: c.url, username: c.username, password: c.password_hash, notes: c.notes, isExpired: c.is_expired
                        })) || [],
                        contracts: contratos?.map(c => {
                            const client = mappedClients.find(cl => cl.id === c.client_id);
                            const project = projetos?.find(p => p.id === c.project_id);
                            return {
                                id: c.id, clientId: c.client_id, clientName: client ? client.name : 'Desconhecido', projectId: c.project_id, projectName: project ? project.name : '', title: c.title, fileUrl: c.file_url, fileName: c.file_name || 'documento.pdf', fileBase64: c.file_base64 || '', uploadDate: c.upload_date || new Date().toISOString(), notes: c.notes
                            };
                        }) || [],
                        domains: dominios?.map(d => {
                            const c = mappedClients.find(client => client.id === d.client_id);
                            return {
                                id: d.id, url: d.url, clientId: d.client_id, clientName: c ? c.name : 'Desconhecido', expiryDate: d.expiry_date, provider: d.provider, status: d.status as any, notes: d.notes
                            };
                        }) || [],
                    });
                }
            },

            addClient: async (client) => {
                const id = getNextId();
                if (!client.email) {
                    throw new Error("Email é obrigatório para sincronizar com Banco de Dados.");
                }

                try {
                    // Create auth user via Edge Function
                    const tempPassword = Math.random().toString(36).slice(-8) + "Aa1!";
                    const { data: authData, error: authError } = await supabase.functions.invoke('create-client-auth', {
                        body: { email: client.email, name: client.name, password: tempPassword }
                    });

                    if (authError || authData?.error) {
                        console.error('Auth error:', authError || authData?.error)
                        throw new Error(authData?.error || authError?.message || 'Erro ao criar usuário');
                    }

                    if (!authData?.userId) {
                        throw new Error('Não foi possível criar o usuário no Auth (ID não retornado)');
                    }
                    
                    const userId = authData.userId;

                    const updatePayload: any = {};
                    if (client.phone !== undefined) updatePayload.telefone = client.phone;
                    if (client.status !== undefined) updatePayload.status = client.status;
                    if (client.corporateName !== undefined) updatePayload.empresa = client.corporateName;
                    if (client.cpf_cnpj !== undefined) updatePayload.cpf_cnpj = client.cpf_cnpj;
                    if (client.city !== undefined) updatePayload.city = client.city;
                    if (client.state !== undefined) updatePayload.state = client.state;
                    if (client.contactPerson !== undefined) updatePayload.contact_person = client.contactPerson;
                    if (client.site !== undefined) updatePayload.site = client.site;
                    if (client.origin !== undefined) updatePayload.origin = client.origin;
                    if (client.notes !== undefined) updatePayload.notes = client.notes;
                    if (client.type !== undefined) updatePayload.client_type = client.type;
                    if ((client as any).serviceTags !== undefined) updatePayload.service_tags = (client as any).serviceTags;

                    if (Object.keys(updatePayload).length > 0) {
                        await supabase.from('clientes').update(updatePayload).eq('id', userId);
                    }

                    const newClient = { ...client, id, supabaseId: userId, serviceTags: (client as any).serviceTags || ['devweb'] };
                    set((state) => ({ clients: [...state.clients, newClient] }));

                    return id;
                } catch (err: any) {
                    console.error('Error creating client:', err)
                    throw new Error(err.message || 'Erro ao criar cliente');
                }
            },
            updateClient: async (id, client) => {
                const existing = get().clients.find(c => c.id === id);
                const dbId = (client as any).supabaseId || existing?.supabaseId || id;

                const updatePayload: any = {};
                if (client.name !== undefined) updatePayload.nome = client.name;
                if (client.email !== undefined) updatePayload.email = client.email;
                if (client.phone !== undefined) updatePayload.telefone = client.phone;
                if (client.status !== undefined) updatePayload.status = client.status;
                if (client.corporateName !== undefined) updatePayload.empresa = client.corporateName;
                if (client.cpf_cnpj !== undefined) updatePayload.cpf_cnpj = client.cpf_cnpj;
                if (client.city !== undefined) updatePayload.city = client.city;
                if (client.state !== undefined) updatePayload.state = client.state;
                if (client.contactPerson !== undefined) updatePayload.contact_person = client.contactPerson;
                if (client.site !== undefined) updatePayload.site = client.site;
                if (client.origin !== undefined) updatePayload.origin = client.origin;
                if (client.notes !== undefined) updatePayload.notes = client.notes;
                if (client.type !== undefined) updatePayload.client_type = client.type;
                if ((client as any).serviceTags !== undefined) updatePayload.service_tags = (client as any).serviceTags;

                if (Object.keys(updatePayload).length > 0) {
                    const { error } = await supabase.from('clientes').update(updatePayload).eq('id', dbId);
                    if (error) throw new Error(error.message);
                }

                set((state) => ({ clients: state.clients.map(c => c.id === id ? { ...c, ...client } : c) }));
            },
            deleteClient: async (id) => {
                const client = get().clients.find(c => c.id === id);
                if (!client) return;
                
                const dbId = client.supabaseId;
                if (!dbId) {
                    set((state) => ({ clients: state.clients.filter(c => c.id !== id) }));
                    return;
                }

                // Usar a API de management com a service key via functions
                console.log('Calling delete with userId:', dbId);
                const { data, error } = await supabase.functions.invoke('delete-client-v2', {
                    body: { userId: dbId }
                });

                console.log('Delete response:', data, error);

                if (error) {
                    console.error('Delete error:', error);
                    throw new Error(error.message || 'Erro ao excluir');
                }

                if (!data?.success) {
                    console.error('Delete failed:', data);
                    throw new Error(data?.error || 'Erro ao excluir do banco');
                }

                console.log('Client deleted successfully from DB');
                set((state) => ({ clients: state.clients.filter(c => c.id !== id) }));
            },

            addProject: async (project) => {
                const id = getNextId();
                const client = get().clients.find(c => c.id === project.clientId);
                const dbClientId = client?.supabaseId || project.clientId;

                if (!dbClientId) {
                    throw new Error("Cliente não encontrado ou não sincronizado com o banco");
                }

                const { error } = await supabase.from('projetos').insert({
                    id: id,
                    client_id: dbClientId,
                    name: project.name,
                    type: project.type,
                    status: project.status,
                    value: project.value,
                    start_date: project.startDate || null,
                    deadline: project.deadline || null,
                    progress: project.progress || 0,
                    repo_link: project.repoLink,
                    site_link: project.siteLink
                });
                if (error) throw new Error(error.message);

                // Create default onboarding checklist
                const defaultTasks = [
                    { title: 'Setup Inicial (Repositório, Hospedagem, Ambiente)', priority: 'Alta' },
                    { title: 'Reunião de Kick-off e Coleta de Briefing', priority: 'Alta' },
                    { title: 'Solicitar acessos, logotipos e materiais ao cliente', priority: 'Alta' },
                    { title: 'Aprovação do Design/Wireframe', priority: 'Média' },
                    { title: 'Desenvolvimento Core / Codificação', priority: 'Média' },
                    { title: 'Revisão Mobile e Responsividade', priority: 'Alta' },
                    { title: 'Configuração Final de Domínio / SSL', priority: 'Alta' }
                ];

                const tasksToInsert = defaultTasks.map(t => ({
                    project_id: id,
                    title: t.title,
                    status: 'A Fazer',
                    priority: t.priority
                }));

                const { data: insertedTasks, error: tasksError } = await supabase.from('tarefas').insert(tasksToInsert).select();
                if (tasksError) {
                    console.error("Erro ao criar checklist do projeto:", tasksError);
                }

                const localTasks = (insertedTasks || []).map((t: any) => ({
                    id: t.id,
                    projectId: t.project_id,
                    title: t.title,
                    status: t.status as any,
                    priority: t.priority as any
                }));

                set((state) => ({
                    projects: [...state.projects, { ...project, id }],
                    tasks: [...state.tasks, ...localTasks]
                }));
                return id;
            },
            updateProject: async (id, project) => {
                const updateData: any = {};
                if (project.clientId !== undefined) {
                    const client = get().clients.find(c => c.id === project.clientId);
                    if (client?.supabaseId) updateData.client_id = client.supabaseId;
                }
                if (project.name !== undefined) updateData.name = project.name;
                if (project.type !== undefined) updateData.type = project.type;
                if (project.status !== undefined) updateData.status = project.status;
                if (project.value !== undefined) updateData.value = project.value;
                if (project.startDate !== undefined) updateData.start_date = project.startDate;
                if (project.deadline !== undefined) updateData.deadline = project.deadline;
                if (project.progress !== undefined) updateData.progress = project.progress;
                if (project.repoLink !== undefined) updateData.repo_link = project.repoLink;
                if (project.siteLink !== undefined) updateData.site_link = project.siteLink;

                if (Object.keys(updateData).length > 0) {
                    const { error } = await supabase.from('projetos').update(updateData).eq('id', id);
                    if (error) throw new Error(error.message);
                }

                set((state) => ({ projects: state.projects.map(p => p.id === id ? { ...p, ...project } : p) }));
            },
            deleteProject: async (id) => {
                const { error } = await supabase.from('projetos').delete().eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ projects: state.projects.filter(p => p.id !== id) }));
            },

            addPayment: async (payment) => {
                const id = getNextId();
                const client = payment.clientId ? get().clients.find(c => c.id === payment.clientId) : null;
                const dbClientId = client?.supabaseId;

                if (dbClientId) {
                    const { error } = await supabase.from('pagamentos').insert({
                        id: id,
                        client_id: dbClientId,
                        project_id: payment.projectId,
                        is_manual_maintenance: payment.maintenanceId === 'manual',
                        maintenance_id: payment.maintenanceId !== 'manual' ? payment.maintenanceId : null,
                        value: payment.value,
                        status: payment.status,
                        due_date: payment.dueDate || null,
                        paid_date: payment.paidDate || null,
                        method: payment.method,
                        nf: payment.nf
                    });
                    if (error) throw new Error(error.message);
                }

                set((state) => ({ payments: [...state.payments, { ...payment, id }] }));
            },
            updatePayment: async (id, payment) => {
                const updatePayload: any = {};
                if (payment.clientId) {
                    const client = get().clients.find(c => c.id === payment.clientId);
                    updatePayload.client_id = client?.supabaseId || payment.clientId;
                }
                if (payment.projectId !== undefined) updatePayload.project_id = payment.projectId || null;
                if (payment.maintenanceId !== undefined) {
                    updatePayload.maintenance_id = payment.maintenanceId === 'manual' ? null : payment.maintenanceId;
                    updatePayload.is_manual_maintenance = payment.maintenanceId === 'manual';
                }
                if (payment.value !== undefined) updatePayload.value = payment.value;
                if (payment.status !== undefined) updatePayload.status = payment.status;
                if (payment.dueDate !== undefined) updatePayload.due_date = payment.dueDate;
                if (payment.paidDate !== undefined) updatePayload.paid_date = payment.paidDate;
                if (payment.method !== undefined) updatePayload.method = payment.method;
                if (payment.nf !== undefined) updatePayload.nf = payment.nf;

                if (Object.keys(updatePayload).length > 0) {
                    const { error } = await supabase.from('pagamentos').update(updatePayload).eq('id', id);
                    if (error) console.error("Error saving payment update:", error);
                }

                set((state) => ({ payments: state.payments.map(p => p.id === id ? { ...p, ...payment } : p) }));
            },
            deletePayment: async (id) => {
                const { error } = await supabase.from('pagamentos').delete().eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ payments: state.payments.filter(p => p.id !== id) }));
            },

            addBudget: async (budget) => {
                const id = getNextId();
                const client = get().clients.find(c => c.id === budget.clientId);
                const dbClientId = client?.supabaseId || budget.clientId;

                const { error } = await supabase.from('orcamentos').insert({
                    id,
                    client_id: dbClientId,
                    title: budget.title,
                    value: budget.total,
                    status: budget.status,
                    date: budget.date,
                    valid_until: new Date(new Date(budget.date).getTime() + budget.validity * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    notes: JSON.stringify({ items: budget.items || [], notes: budget.notes || '' })
                });
                if (error) throw new Error(error.message);

                set((state) => ({ budgets: [...state.budgets, { ...budget, id }] }));
                return id;
            },
            updateBudget: async (id, budget) => {
                const client = budget.clientId ? get().clients.find(c => c.id === budget.clientId) : null;
                const dbClientId = client?.supabaseId || budget.clientId;

                const { error } = await supabase.from('orcamentos').update({
                    client_id: dbClientId,
                    title: budget.title,
                    value: (budget as any).total,
                    status: budget.status,
                    date: budget.date,
                    valid_until: (budget as any).validity ? new Date(new Date((budget as any).date || new Date()).getTime() + (budget as any).validity * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : undefined,
                    notes: JSON.stringify({ items: budget.items || [], notes: budget.notes || '' })
                }).eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ budgets: state.budgets.map(b => b.id === id ? { ...b, ...budget } : b) }));
            },
            deleteBudget: async (id) => {
                const { error } = await supabase.from('orcamentos').delete().eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ budgets: state.budgets.filter(b => b.id !== id) }));
            },

            addReceipt: async (receipt) => {
                const id = getNextId();
                const client = get().clients.find(c => c.id === receipt.clientId);
                const dbClientId = client?.supabaseId || receipt.clientId;

                const { error } = await supabase.from('recibos').insert({
                    id,
                    number: receipt.number,
                    client_id: dbClientId,
                    project_id: receipt.projectId,
                    date: receipt.date || null,
                    value: receipt.value,
                    services: receipt.services
                });
                if (error) throw new Error(error.message);

                set((state) => ({ receipts: [...state.receipts, { ...receipt, id }] }));
            },
            deleteReceipt: async (id) => {
                const { error } = await supabase.from('recibos').delete().eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ receipts: state.receipts.filter(r => r.id !== id) }));
            },

            addMaintenance: async (m) => {
                const id = getNextId();
                const client = get().clients.find(c => c.id === m.clientId);
                const dbClientId = client?.supabaseId || m.clientId;

                if (!dbClientId) {
                    throw new Error("Cliente não encontrado ou não sincronizado com o banco");
                }

                const { error } = await supabase.from('manutencoes').insert({
                    id: id,
                    client_id: dbClientId,
                    site_url: m.siteUrl,
                    service_type: m.serviceType || 'devweb',
                    status: m.status,
                    hours_included: m.hoursIncluded,
                    monthly_fee: m.monthlyFee,
                    extra_hour_fee: m.extraHourFee,
                    payment_day: m.paymentDay,
                    start_date: m.startDate || null,
                    end_date: m.endDate || null
                });
                if (error) throw new Error(error.message);

                set((state) => ({ maintenances: [...state.maintenances, { ...m, id, logs: [] }] }));
            },
            updateMaintenance: async (id, m) => {
                const { error } = await supabase.from('manutencoes').update({
                    client_id: m.clientId,
                    site_url: m.siteUrl,
                    service_type: m.serviceType || 'devweb',
                    status: m.status,
                    hours_included: m.hoursIncluded,
                    monthly_fee: m.monthlyFee,
                    extra_hour_fee: m.extraHourFee,
                    payment_day: m.paymentDay,
                    start_date: m.startDate || null,
                    end_date: m.endDate || null
                }).eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ maintenances: state.maintenances.map(mt => mt.id === id ? { ...mt, ...m } : mt) }));
            },
            deleteMaintenance: async (id) => {
                const { error } = await supabase.from('manutencoes').delete().eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ maintenances: state.maintenances.filter(mt => mt.id !== id) }));
            },

            addMaintenanceLog: async (maintenanceId, log) => {
                const id = getNextId();
                const { error } = await supabase.from('manutencao_logs').insert({
                    id,
                    maintenance_id: maintenanceId,
                    date: log.date,
                    month: log.month,
                    hours_used: log.hoursUsed,
                    description: log.description
                });
                if (error) throw new Error(error.message);

                const newLog = { ...log, id };
                set((state) => ({
                    maintenances: state.maintenances.map(mt => {
                        if (mt.id !== maintenanceId) return mt;
                        return { ...mt, logs: [...mt.logs, newLog] };
                    })
                }));
            },
            deleteMaintenanceLog: async (maintenanceId, logId) => {
                const { error } = await supabase.from('manutencao_logs').delete().eq('id', logId);
                if (error) throw new Error(error.message);

                set((state) => ({
                    maintenances: state.maintenances.map(mt => {
                        if (mt.id !== maintenanceId) return mt;
                        return { ...mt, logs: mt.logs.filter(l => l.id !== logId) };
                    })
                }));
            },

            addContract: async (c) => {
                const id = getNextId();
                const client = get().clients.find(cl => cl.id === c.clientId);
                const dbClientId = client?.supabaseId || c.clientId;

                const { error } = await supabase.from('contratos').insert({
                    id,
                    client_id: dbClientId,
                    project_id: c.projectId,
                    title: c.title,
                    file_url: c.fileUrl,
                    file_base64: c.fileBase64,
                    file_name: c.fileName,
                    notes: c.notes
                });
                if (error) throw new Error(error.message);

                set((state) => ({ contracts: [...state.contracts, { ...c, id }] }));
            },
            deleteContract: async (id) => {
                const { error } = await supabase.from('contratos').delete().eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ contracts: state.contracts.filter(c => c.id !== id) }));
            },

            addExpense: async (e) => {
                const id = getNextId();
                const { error } = await supabase.from('despesas').insert({
                    id,
                    description: e.description,
                    category: e.category,
                    value: e.value,
                    date: e.date,
                    status: e.status || 'Pendente'
                });
                if (error) throw new Error(error.message);

                set((state) => ({ expenses: [...state.expenses, { ...e, id }] }));
            },
            deleteExpense: async (id) => {
                const { error } = await supabase.from('despesas').delete().eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ expenses: state.expenses.filter(ex => ex.id !== id) }));
            },

            addTask: async (t) => {
                const id = getNextId();
                const { error } = await supabase.from('tarefas').insert({
                    id,
                    project_id: t.projectId,
                    title: t.title,
                    status: t.status,
                    priority: t.priority,
                    tags: t.tags || []
                });
                if (error) throw new Error(error.message);

                set((state) => ({ tasks: [...state.tasks, { ...t, id }] }));
            },
            updateTask: async (id, t) => {
                const currentTask = get().tasks.find(tsk => tsk.id === id);
                const mergedTags = t.tags !== undefined ? t.tags : (currentTask?.tags || []);
                const { error } = await supabase.from('tarefas').update({
                    project_id: t.projectId ?? currentTask?.projectId,
                    title: t.title ?? currentTask?.title,
                    status: t.status ?? currentTask?.status,
                    priority: t.priority ?? currentTask?.priority,
                    tags: mergedTags
                }).eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ tasks: state.tasks.map(tsk => tsk.id === id ? { ...tsk, ...t, tags: mergedTags } : tsk) }));
            },
            deleteTask: async (id) => {
                const { error } = await supabase.from('tarefas').delete().eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ tasks: state.tasks.filter(tsk => tsk.id !== id) }));
            },

            addCredential: async (c) => {
                const id = getNextId();
                const { error } = await supabase.from('credenciais').insert({
                    id,
                    project_id: c.projectId,
                    title: c.title,
                    url: c.url,
                    username: c.username,
                    password_hash: c.password,
                    notes: c.notes,
                    is_expired: c.isExpired
                });
                if (error) throw new Error(error.message);

                set((state) => ({ credentials: [...state.credentials, { ...c, id }] }));
            },
            updateCredential: async (id, c) => {
                const { error } = await supabase.from('credenciais').update({
                    project_id: c.projectId,
                    title: c.title,
                    url: c.url,
                    username: c.username,
                    password_hash: c.password,
                    notes: c.notes,
                    is_expired: c.isExpired
                }).eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ credentials: state.credentials.map(cr => cr.id === id ? { ...cr, ...c } : cr) }));
            },
            deleteCredential: async (id) => {
                const { error } = await supabase.from('credenciais').delete().eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ credentials: state.credentials.filter(cr => cr.id !== id) }));
            },

            addDomain: async (d) => {
                const id = getNextId();
                const client = get().clients.find(c => c.id === d.clientId);
                const dbClientId = client?.supabaseId || d.clientId;

                const { error } = await supabase.from('dominios').insert({
                    id,
                    url: d.url,
                    client_id: dbClientId,
                    expiry_date: d.expiryDate,
                    provider: d.provider,
                    status: d.status,
                    notes: d.notes
                });
                if (error) throw new Error(error.message);

                set((state) => ({ domains: [...state.domains, { ...d, id }] }));
            },
            updateDomain: async (id, d) => {
                const client = d.clientId ? get().clients.find(c => c.id === d.clientId) : null;
                const dbClientId = client?.supabaseId || d.clientId;

                const { error } = await supabase.from('dominios').update({
                    url: d.url,
                    client_id: dbClientId,
                    expiry_date: d.expiryDate,
                    provider: d.provider,
                    status: d.status,
                    notes: d.notes
                }).eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ domains: state.domains.map(dom => dom.id === id ? { ...dom, ...d } : dom) }));
            },
            deleteDomain: async (id) => {
                const { error } = await supabase.from('dominios').delete().eq('id', id);
                if (error) throw new Error(error.message);

                set((state) => ({ domains: state.domains.filter(dom => dom.id !== id) }));
            },

            setTheme: (theme) => {
                set({ theme });
                document.documentElement.classList.toggle('dark', theme === 'dark');
            },
            setProfile: async (newProfile) => {
                // Update local state first for immediate UI feedback
                set((state) => ({ profile: { ...state.profile, ...newProfile } }));

                // Persist to Supabase
                const currentState = get().profile;
                await supabase.from('admin_settings').upsert({
                    id: 1,
                    name: currentState.name,
                    cpf_cnpj: currentState.cpf_cnpj,
                    email: currentState.email,
                    phone: currentState.phone,
                    address: currentState.address,
                    bank_info: currentState.bankInfo,
                    logo_url: currentState.logoUrl,
                    pix_key: currentState.pixKey,
                    pix_key_type: currentState.pixKeyType,
                    updated_at: new Date().toISOString()
                });
            },

            generateMaintenanceInvoices: (monthYYYYMM) => {
                const state = get();
                const activeMaintenances = state.maintenances.filter(m => m.status === 'Ativo');

                let addedCount = 0;
                const newPayments: Payment[] = [];

                activeMaintenances.forEach(m => {
                    const existingPayment = state.payments.find(p => p.maintenanceId === m.id && p.dueDate.startsWith(monthYYYYMM));
                    if (!existingPayment) {
                        const hoursThisMonth = m.logs.filter(l => l.month === monthYYYYMM).reduce((sum, l) => sum + l.hoursUsed, 0);
                        const extraHours = Math.max(0, hoursThisMonth - m.hoursIncluded);
                        const totalAmount = m.monthlyFee + (extraHours * m.extraHourFee);

                        const day = String(m.paymentDay).padStart(2, '0');
                        const dueDate = `${monthYYYYMM}-${day}`;

                        const id = getNextId();
                        const newPayment: Payment = {
                            id,
                            clientId: m.clientId,
                            maintenanceId: m.id,
                            client: m.clientName,
                            projectId: m.projectId,
                            project: m.projectName || 'Manutenção / Hospedagem',
                            value: totalAmount,
                            status: 'Criado',
                            dueDate: dueDate
                        };
                        newPayments.push(newPayment);
                        addedCount++;

                        const client = state.clients.find(c => c.id === m.clientId);
                        const dbClientId = client?.supabaseId || m.clientId;

                        supabase.from('pagamentos').insert({
                            id, client_id: dbClientId, project_id: m.projectId, maintenance_id: m.id, value: totalAmount, status: 'Criado', due_date: dueDate, method: 'Boleto/PIX'
                        }).then();
                    }
                });

                if (newPayments.length > 0) {
                    set(state => ({ payments: [...state.payments, ...newPayments] }));
                }
            }
        }),
        {
            name: 'admin-storage',
        }
    )
);
