export const mockSummary = {
    totalReceived: 12500,
    totalPending: 4200,
    activeClients: 8,
    activeProjects: 3,
};

export const mockRevenueData = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Fev', revenue: 3000 },
    { name: 'Mar', revenue: 5000 },
    { name: 'Abr', revenue: 2780 },
    { name: 'Mai', revenue: 1890 },
    { name: 'Jun', revenue: 2390 },
];

export const mockProjects = [
    {
        id: 1,
        name: 'E-commerce Site',
        client: 'Acme Corp',
        type: 'E-commerce',
        status: 'Em Desenvolvimento',
        value: 5000,
        startDate: '2024-01-15',
        deadline: '2024-03-15',
        progress: 65,
        repoLink: 'github.com/user/project1',
        siteLink: 'project1.com'
    },
    {
        id: 2,
        name: 'Landing Page',
        client: 'TechStart',
        type: 'Landing Page',
        status: 'Concluído',
        value: 1200,
        startDate: '2024-01-01',
        deadline: '2024-01-20',
        progress: 100,
    },
    {
        id: 3,
        name: 'App Mobile',
        client: 'DeliveryFast',
        type: 'App Mobile',
        status: 'Aguardando Aprovação',
        value: 8000,
        startDate: '2024-02-01',
        deadline: '2024-06-01',
        progress: 10,
    },
    {
        id: 4,
        name: 'Sistema Web',
        client: 'João Silva',
        type: 'Sistema Web',
        status: 'Orçamento',
        value: 3500,
        startDate: '2024-03-01',
        deadline: '2024-04-15',
        progress: 0,
    },
];

export const mockRecentProjects = mockProjects.slice(0, 3);

export const mockPayments = [
    { id: 1, client: 'Acme Corp', project: 'E-commerce Site', value: 2500, status: 'Pendente', dueDate: '2024-02-28', paidDate: null, method: null, nf: null },
    { id: 2, client: 'DeliveryFast', project: 'App Mobile', value: 4000, status: 'Atrasado', dueDate: '2024-02-15', paidDate: null, method: null, nf: null },
    { id: 3, client: 'TechStart', project: 'Landing Page', value: 1200, status: 'Pago', dueDate: '2024-01-20', paidDate: '2024-01-20', method: 'PIX', nf: '001' },
    { id: 4, client: 'Acme Corp', project: 'E-commerce Site (Entrada)', value: 2500, status: 'Pago', dueDate: '2024-01-15', paidDate: '2024-01-15', method: 'Transferência', nf: '002' },
];

export const mockPendingPayments = mockPayments.filter(p => p.status === 'Pendente' || p.status === 'Atrasado');

export const mockClients = [
    { id: 1, name: 'Acme Corp', cpf_cnpj: '12.345.678/0001-90', phone: '(11) 98765-4321', email: 'contato@acme.com', city: 'São Paulo', state: 'SP', status: 'Ativo' },
    { id: 2, name: 'TechStart', cpf_cnpj: '98.765.432/0001-10', phone: '(21) 91234-5678', email: 'hello@techstart.io', city: 'Rio de Janeiro', state: 'RJ', status: 'Ativo' },
    { id: 3, name: 'DeliveryFast', cpf_cnpj: '45.678.901/0001-23', phone: '(31) 99876-5432', email: 'adm@deliveryfast.app', city: 'Belo Horizonte', state: 'MG', status: 'Inativo' },
    { id: 4, name: 'João Silva', cpf_cnpj: '123.456.789-00', phone: '(11) 95555-4444', email: 'joao.silva@email.com', city: 'Campinas', state: 'SP', status: 'Ativo' },
];

export const mockBudgets = [
    {
        id: 1,
        number: '001/2024',
        client: 'Acme Corp',
        clientId: 1,
        title: 'Redesign E-commerce',
        date: '2024-02-10',
        validity: 15,
        status: 'Aprovado',
        total: 5000,
        items: [
            { desc: 'Design UI/UX', qtd: 1, value: 2000 },
            { desc: 'Desenvolvimento Frontend', qtd: 1, value: 3000 }
        ]
    },
    {
        id: 2,
        number: '002/2024',
        client: 'João Silva',
        clientId: 4,
        title: 'Sistema de Gestão',
        date: '2024-02-18',
        validity: 7,
        status: 'Aguardando',
        total: 3500,
        items: [
            { desc: 'Levantamento de Requisitos', qtd: 1, value: 500 },
            { desc: 'Desenvolvimento', qtd: 1, value: 3000 }
        ]
    },
];

export const mockReceipts = [
    { id: 1, number: '001', client: 'TechStart', date: '2024-01-20', value: 1200, services: 'Desenvolvimento Landing Page' },
    { id: 2, number: '002', client: 'Acme Corp', date: '2024-01-15', value: 2500, services: 'Entrada Projeto E-commerce' },
];
