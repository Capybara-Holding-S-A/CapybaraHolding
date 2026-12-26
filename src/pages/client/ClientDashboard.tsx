import { useEffect, useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import {
    LogOut, Activity, Wallet, Globe, Clock, CheckCircle2,
    AlertCircle, AlertTriangle, Loader2, FolderOpen, RefreshCw, KeyRound,
    CheckSquare, FileText, Lock, Eye, Download, Calculator, MessageSquare, TrendingUp, BarChart3, Calendar, Megaphone, Users, Smartphone,
    QrCode, ListTodo, Rocket, LayoutDashboard
} from "lucide-react"
import { PDFDownloadLink } from '@react-pdf/renderer';
import { BudgetDocument } from "@/features/budgets/components/BudgetPDF";
import { useStore } from "@/lib/store"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

// ---------------- Types ----------------
interface ClientInfo {
    id: string;
    nome: string;
    email: string;
    telefone?: string;
}

interface Project {
    id: string;
    name: string;
    type: string;
    status: string;
    value: number;
    progress: number;
    deadline?: string;
    site_link?: string;
}

interface Payment {
    id: string;
    value: number;
    status: string;
    due_date?: string;
    paid_date?: string;
    method?: string;
    maintenance_id?: string;
}

interface Task {
    id: string;
    project_id: string;
    title: string;
    status: string;
    priority: string;
    tags?: string[];
    created_at?: string;
}

interface Contract {
    id: string;
    client_id: string;
    title: string;
    file_url?: string;
    file_base64?: string;
    file_name?: string;
    date?: string;
}

interface Receipt {
    id: string;
    client_id: string;
    number: string;
    date?: string;
    value: number;
    services: string;
}

interface Budget {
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

// ---------------- Helpers ----------------
const currency = (v: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

const dateStr = (d?: string) =>
    d ? new Date(d + 'T00:00:00').toLocaleDateString('pt-BR') : '—';

const statusColor = (s: string) => {
    if (s === 'Ativo' || s === 'Concluído' || s === 'Pago') return 'text-emerald-600 bg-emerald-50 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/20';
    if (s === 'Pausado' || s === 'Em andamento') return 'text-primary bg-primary/10 border-primary/20 hover:bg-primary/20';
    if (s === 'Vencido' || s === 'Cancelado') return 'text-red-600 bg-red-50 border-red-200 dark:bg-red-500/10 dark:border-red-500/20';
    return 'text-muted-foreground bg-muted border-border';
};

const statusIcon = (s: string) => {
    if (s === 'Concluído' || s === 'Pago') return <CheckCircle2 size={12} />;
    if (s === 'Vencido' || s === 'Cancelado') return <AlertCircle size={12} />;
    if (s === 'Em andamento' || s === 'Ativo') return <Activity size={12} className="animate-pulse" />;
    return <Clock size={12} />;
};

// ============================================================
export function ClientDashboard() {
    const navigate = useNavigate()

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [client, setClient] = useState<ClientInfo | null>(null)
    const [projects, setProjects] = useState<Project[]>([])
    const [payments, setPayments] = useState<Payment[]>([])
    const [tasks, setTasks] = useState<Task[]>([])
    const [contracts, setContracts] = useState<Contract[]>([])
    const [receipts, setReceipts] = useState<Receipt[]>([])
    const [budgets, setBudgets] = useState<Budget[]>([])
    const [viewingBudget, setViewingBudget] = useState<Budget | null>(null)

    // Navigation state
    const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'vault' | 'documents' | 'budgets' | 'social' | 'app'>('overview')

    const [showPwdForm, setShowPwdForm] = useState(false)
    const [newPwd, setNewPwd] = useState('')
    const [pwdLoading, setPwdLoading] = useState(false)

    const [profile, setProfile] = useState(useStore(state => state.profile))

    const [serviceTags, setServiceTags] = useState<string[]>(['devweb'])
    const [socialPosts, setSocialPosts] = useState<any[]>([])
    const [socialMetrics, setSocialMetrics] = useState<any[]>([])
    const [socialTab, setSocialTab] = useState<'calendar' | 'metrics' | 'reports' | 'briefing'>('calendar')
    const [appTab, setAppTab] = useState<'build' | 'roadmap' | 'launch' | 'cms'>('build')

    // ----- Load all data -----
    useEffect(() => {
        const load = async () => {
            setLoading(true)
            setError(null)
            try {
                // 1. Who is logged in?
                const { data: { user }, error: authErr } = await supabase.auth.getUser()
                if (authErr || !user) { navigate('/login'); return; }

                // 2. Find matching client record
                const { data: clientRow, error: clientErr } = await supabase
                    .from('clientes')
                    .select('*')
                    .eq('email', user.email)
                    .maybeSingle()

                if (clientErr) throw new Error(clientErr.message)
                if (!clientRow) {
                    setError('Nenhum cadastro encontrado para este email. Fale com seu responsável.')
                    setLoading(false)
                    return
                }

                setClient(clientRow)

                // 2.5 Set service tags
                const tags = clientRow.service_tags || ['devweb'];
                setServiceTags(tags);

                // 2.6 Fetch social data if client has social-media tag
                if (tags.includes('social-media')) {
                    const { data: posts } = await supabase
                        .from('social_posts')
                        .select('*')
                        .eq('client_id', clientRow.id)
                        .order('scheduled_date', { ascending: true });
                    setSocialPosts(posts ?? []);

                    const { data: metrics } = await supabase
                        .from('social_metrics')
                        .select('*')
                        .eq('client_id', clientRow.id)
                        .order('date', { ascending: false });
                    setSocialMetrics(metrics ?? []);
                }

                // 3. Fetch Admin Profile Settings for PIX/WhatsApp
                const { data: adminSettings } = await supabase
                    .from('admin_settings')
                    .select('*')
                    .eq('id', 1)
                    .single()

                if (adminSettings) {
                    setProfile({
                        name: adminSettings.name || '',
                        cpf_cnpj: adminSettings.cpf_cnpj || '',
                        email: adminSettings.email || '',
                        phone: adminSettings.phone || '',
                        address: adminSettings.address || '',
                        bankInfo: adminSettings.bank_info || '',
                        logoUrl: adminSettings.logo_url || '',
                        pixKey: adminSettings.pix_key || '',
                        pixKeyType: adminSettings.pix_key_type || 'CPF',
                    })
                }

                // 3. Projects
                const { data: projs } = await supabase
                    .from('projetos')
                    .select('*')
                    .eq('client_id', clientRow.id)
                    .order('id', { ascending: false })

                setProjects(projs ?? [])

                // 4. Payments
                const { data: pays } = await supabase
                    .from('pagamentos')
                    .select('*')
                    .eq('client_id', clientRow.id)
                    .order('due_date', { ascending: false })

                setPayments(pays ?? [])

                // 5. Maintenance contracts


                // 6. Extended Data (Tasks, Vault, Docs)
                if (projs && projs.length > 0) {
                    const projectIds = projs.map(p => p.id);

                    const { data: tsks } = await supabase
                        .from('tarefas')
                        .select('*')
                        .in('project_id', projectIds);
                    setTasks(tsks ?? []);


                }

                const { data: contrs } = await supabase
                    .from('contratos')
                    .select('*')
                    .eq('client_id', clientRow.id);
                setContracts(contrs ?? []);

                const { data: recs } = await supabase
                    .from('recibos')
                    .select('*')
                    .eq('client_id', clientRow.id);
                setReceipts(recs ?? []);

                // 7. Budgets
                const { data: orcs } = await supabase
                    .from('orcamentos')
                    .select('*')
                    .eq('client_id', clientRow.id)
                    .order('date', { ascending: false });

                const mappedBudgets = orcs?.map(b => {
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
                        id: b.id, number: 'ORC-' + b.id.slice(0, 4), clientId: b.client_id, client: clientRow.nome, title: b.title, date: b.date, validity: 15, status: b.status || 'Enviado', total: Number(b.value) || 0, items: parsedItems, notes: parsedNotes
                    };
                }) || [];

                setBudgets(mappedBudgets);

            } catch (e: unknown) {
                setError(e instanceof Error ? e.message : 'Erro desconhecido')
            } finally {
                setLoading(false)
            }
        }
        load()

        // ── Realtime: auto-update tasks when Kanban changes ──
        const channel = supabase
            .channel('client-tarefas-realtime')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'tarefas' }, (payload) => {
                if (payload.eventType === 'UPDATE') {
                    setTasks(prev => prev.map(t => t.id === (payload.new as any).id
                        ? { ...t, status: (payload.new as any).status, tags: (payload.new as any).tags ?? t.tags }
                        : t
                    ));
                } else if (payload.eventType === 'INSERT') {
                    setTasks(prev => [...prev, payload.new as any]);
                } else if (payload.eventType === 'DELETE') {
                    setTasks(prev => prev.filter(t => t.id !== (payload.old as any).id));
                }
            })
            .subscribe();

        return () => { supabase.removeChannel(channel); };
    }, [navigate])

    const handleLogout = async () => {
        await supabase.auth.signOut()
        navigate('/login')
    }

    const handleChangePwd = async () => {
        if (newPwd.length < 6) return;
        setPwdLoading(true)
        const { error } = await supabase.auth.updateUser({ password: newPwd })
        setPwdLoading(false)
        if (!error) {
            setNewPwd('')
            setShowPwdForm(false)
            alert('Senha alterada com sucesso!')
        } else {
            alert('Erro: ' + error.message)
        }
    }

    // --- Derived data ---
    const pendingPayments = payments.filter(p => p.status === 'Pendente' || p.status === 'Vencido')
    const paidTotal = payments.filter(p => p.status === 'Pago').reduce((a, p) => a + p.value, 0)
    const pendingTotal = pendingPayments.reduce((a, p) => a + p.value, 0)

    // ============================================================
    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
                <p className="font-mono text-sm text-gray-500 tracking-widest">CARREGANDO DADOS...</p>
            </div>
        </div>
    )

    if (error) return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="text-center max-w-md p-8 border border-red-200 rounded-sm">
                <AlertTriangle className="w-8 h-8 text-red-500 mx-auto mb-4" />
                <p className="text-sm text-red-600 mb-4">{error}</p>
                <Button variant="outline" onClick={() => window.location.reload()} className="gap-2">
                    <RefreshCw size={14} /> Tentar novamente
                </Button>
            </div>
        </div>
    )

    // ============================================================
    const adminPhone = profile?.phone || '';
    const whatsappLink = adminPhone ? `https://wa.me/${adminPhone.replace(/\D/g, '')}?text=Olá!+gostaria+de+falar+sobre+meu+projeto.` : '#';

    return (
        <div className="min-h-screen bg-transparent font-sans text-foreground selection:bg-primary/30 pb-20 relative">

            {/* ── WhatsApp Floating Button ── */}
            {adminPhone && (
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fixed bottom-6 right-6 z-100 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 group"
                    title="Fale com nosso suporte via WhatsApp"
                >
                    <MessageSquare className="w-6 h-6" />
                    <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-zinc-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium">
                        Precisa de ajuda?
                    </span>
                </a>
            )}

            {/* ── WIDE BACKGROUND ── */}
            {/* Light Mode Bg */}
            <img src="/bg-client-light-v2.png" alt="" className="fixed inset-0 w-full h-full object-cover z-0 opacity-100 dark:hidden pointer-events-none transition-opacity duration-1000" />

            {/* Dark Mode Bg */}
            <div className="fixed inset-0 z-0 opacity-40 hidden dark:block mix-blend-overlay pointer-events-none transition-opacity duration-1000" style={{ backgroundImage: "url('/bg-client.png')", backgroundSize: 'cover', backgroundPosition: 'center' }} />

            {/* Gradient Overlay (Dark Mode Only) */}
            <div className="fixed inset-0 z-0 hidden dark:block bg-linear-to-b from-transparent via-background/30 to-background pointer-events-none" />

            {/* ── HEADER ── */}
            <header className="sticky top-0 z-50 bg-background/70 backdrop-blur-2xl border-b border-border/50 shadow-xs">
                <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link to="/">
                            <img src="/logo.png" alt="Logo" className="h-10 sm:h-12 md:h-14 w-auto mix-blend-multiply dark:mix-blend-normal dark:invert transition-transform hover:scale-105 duration-300" />
                        </Link>
                        <span className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider opacity-80 backdrop-blur-md">
                            PORTAL DO CLIENTE
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowPwdForm(v => !v)}
                            className="hidden sm:flex items-center gap-2 h-9 border-border/50 hover:bg-muted font-medium"
                        >
                            <KeyRound size={14} /> Trocar Senha
                        </Button>
                        <Button
                            variant="default"
                            size="sm"
                            onClick={handleLogout}
                            className="h-9 px-4 gap-2 font-bold shadow-md transition-transform hover:scale-105"
                        >
                            <LogOut size={14} /> SAIR
                        </Button>
                    </div>
                </div>

                {/* Change password inline form */}
                {showPwdForm && (
                    <div className="border-t border-border/50 bg-muted/30 px-6 py-4 max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-3 animate-in fade-in slide-in-from-top-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground w-full sm:w-auto">
                            <KeyRound size={16} className="text-primary" />
                            Nova Senha:
                        </div>
                        <input
                            type="password"
                            placeholder="Mínimo 6 caracteres"
                            value={newPwd}
                            onChange={e => setNewPwd(e.target.value)}
                            className="flex-1 w-full text-sm border border-border bg-background rounded-lg px-4 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm"
                        />
                        <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                            <Button size="sm" onClick={handleChangePwd} disabled={pwdLoading || newPwd.length < 6} className="flex-1 sm:flex-none h-9 px-6 font-semibold shadow-sm">
                                {pwdLoading ? <Loader2 size={14} className="animate-spin mr-2" /> : 'Salvar Senha'}
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => { setShowPwdForm(false); setNewPwd('') }} className="flex-1 sm:flex-none h-9">Cancelar</Button>
                        </div>
                    </div>
                )}
            </header>

            <main className="max-w-6xl mx-auto px-6 pt-10 space-y-10 relative z-10">
                {/* ── WELCOME ── */}
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <p className="text-sm font-semibold tracking-widest text-primary mb-2 uppercase">Bem-vindo(a) de volta</p>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-4 text-foreground">
                        Olá, {client?.nome?.split(' ')[0]}
                    </h1>
                    <p className="text-muted-foreground text-base border-l-4 border-primary pl-4 max-w-xl py-1">
                        Acompanhe seus projetos em andamento, informações financeiras, área de downloads e acervo de senhas.
                    </p>
                </div>

                {/* ── TABS NAV ── */}
                <div className="flex items-center gap-2 border-b border-border/50 overflow-x-auto pb-px scrollbar-hide mb-8">
                    {[
                        { id: 'overview', label: 'Visão Geral', icon: <Activity size={18} />, show: serviceTags.includes('devweb') || serviceTags.includes('app') },
                        { id: 'tasks', label: 'Andamento & Tarefas', icon: <CheckSquare size={18} />, show: serviceTags.includes('devweb') },
                        { id: 'app', label: 'Meu App', icon: <Smartphone size={18} />, show: serviceTags.includes('app') },
                        { id: 'documents', label: 'Docs & Finanças', icon: <FileText size={18} />, show: serviceTags.includes('devweb') || serviceTags.includes('app') },
                        { id: 'vault', label: 'Cofre de Senhas', icon: <Lock size={18} />, show: serviceTags.includes('devweb') || serviceTags.includes('app') },
                        { id: 'budgets', label: 'Orçamentos', icon: <Calculator size={18} />, show: serviceTags.includes('devweb') || serviceTags.includes('app') },
                        { id: 'social', label: 'Social Media', icon: <Megaphone size={18} />, show: serviceTags.includes('social-media') },
                    ].filter(t => t.show).map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all whitespace-nowrap border-b-2 relative ${activeTab === tab.id
                                ? tab.id === 'social' ? 'border-violet-500 text-violet-600' : 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-t-lg'
                                }`}
                        >
                            {tab.icon}
                            {tab.label}
                            {activeTab === tab.id && (
                                <div className={`absolute bottom-0 left-0 w-full h-[2px] animate-in fade-in zoom-in-95 ${tab.id === 'social' ? 'bg-violet-500' : 'bg-primary'}`} />
                            )}
                        </button>
                    ))}
                </div>

                {/* ── TAB CONTENT ── */}
                {activeTab === 'overview' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        {/* ── STATS ROW ── */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: 'Projetos Totais', value: projects.length, icon: <FolderOpen size={20} />, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
                                { label: 'Em Andamento', value: projects.filter(p => p.status === 'Em andamento').length, icon: <Activity size={20} />, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-500/10' },
                                { label: 'Total Investido', value: currency(paidTotal), icon: <CheckCircle2 size={20} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
                                { label: 'A Pagar', value: currency(pendingTotal), icon: <Wallet size={20} />, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-500/10' },
                            ].map((s, i) => (
                                <div key={i} className="flex flex-col p-5 rounded-2xl border border-border/50 bg-card shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className={`p-2.5 rounded-xl ${s.bg} ${s.color} transition-transform group-hover:scale-110`}>
                                            {s.icon}
                                        </div>
                                    </div>
                                    <p className="text-3xl font-extrabold tracking-tight text-foreground">{s.value}</p>
                                    <p className="text-sm font-semibold text-muted-foreground mt-1">{s.label}</p>
                                    <div className={`absolute -bottom-6 -right-6 opacity-[0.03] group-hover:scale-125 transition-transform duration-500 ${s.color}`}>
                                        {s.icon}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* ── PROJECTS ── */}
                        <div className="flex items-center justify-between mb-4 mt-2">
                            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                                <FolderOpen size={20} className="text-primary" /> Meus Projetos
                            </h2>
                            <span className="text-sm text-muted-foreground font-medium bg-muted/50 px-3 py-1 rounded-full">{projects.length} projeto(s)</span>
                        </div>

                        {projects.length === 0 ? (
                            <div className="border border-dashed border-border/60 rounded-2xl p-12 text-center bg-muted/10">
                                <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <FolderOpen className="w-8 h-8 text-muted-foreground opacity-50" />
                                </div>
                                <h3 className="font-semibold text-lg mb-1">Nenhum projeto encontrado</h3>
                                <p className="text-sm text-muted-foreground max-w-sm mx-auto">Você ainda não possui projetos em andamento ou concluídos na nossa base.</p>
                            </div>
                        ) : (
                            <div className="grid md:grid-cols-2 gap-5">
                                {projects.map(proj => (
                                    <div key={proj.id}
                                        className="group border border-border/50 rounded-2xl overflow-hidden hover:border-primary/40 bg-card shadow-sm hover:shadow-md transition-all duration-300 relative flex flex-col"
                                    >
                                        <div className="absolute top-0 left-0 w-1.5 h-full bg-linear-to-b from-primary/50 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <div className="p-6 ml-1 flex-1 flex flex-col">
                                            <div className="flex flex-col justify-between gap-4 mb-5">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                                                        <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-0.5 rounded-md border uppercase tracking-wider ${statusColor(proj.status || 'Em andamento')}`}>
                                                            {statusIcon(proj.status || 'Em andamento')} {(proj.status || 'Em andamento')}
                                                        </span>
                                                        <span className="text-[11px] font-semibold text-muted-foreground bg-muted pt-0.5 pb-0.5 px-2 rounded-md uppercase tracking-wider">{proj.type || 'Projeto Padrão'}</span>
                                                    </div>
                                                    <h3 className="text-xl font-bold text-foreground leading-tight line-clamp-2">{proj.name}</h3>
                                                </div>
                                                <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-1">
                                                    <div>
                                                        <p className="text-xs font-semibold text-muted-foreground">VALOR</p>
                                                        <p className="text-lg font-black text-foreground">{currency(proj.value)}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-xs font-semibold text-muted-foreground">PRAZO</p>
                                                        {proj.deadline ? (
                                                            <p className="text-sm font-semibold text-foreground flex items-center gap-1">
                                                                <Clock size={12} className="text-muted-foreground" /> {dateStr(proj.deadline)}
                                                            </p>
                                                        ) : (
                                                            <p className="text-sm text-muted-foreground">—</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Progress bar */}
                                            <div className="bg-muted/30 p-4 rounded-xl mt-auto">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-sm font-semibold text-muted-foreground">Progresso do Projeto</span>
                                                    <span className="text-base font-black text-primary">{proj.progress ?? 0}%</span>
                                                </div>
                                                <div className="w-full bg-muted border border-border/50 h-3 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-primary rounded-full transition-all duration-1000 relative overflow-hidden"
                                                        style={{ width: `${proj.progress ?? 0}%` }}
                                                    >
                                                        <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]" />
                                                    </div>
                                                </div>
                                            </div>

                                            {proj.site_link && (
                                                <a
                                                    href={proj.site_link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center justify-center gap-2 mt-4 text-xs font-bold uppercase tracking-wider text-primary hover:text-primary-foreground bg-primary/10 hover:bg-primary px-4 py-2.5 rounded-xl transition-colors w-full"
                                                >
                                                    <Globe size={14} /> Acessar Link do Projeto
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* ── TASKS TAB ── */}
                {activeTab === 'tasks' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="flex items-center gap-3 border-b border-border/50 pb-4 mb-6">
                            <div className="bg-primary/10 p-3 rounded-xl text-primary">
                                <CheckSquare size={24} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-foreground">Andamento & Tarefas</h2>
                                <p className="text-sm font-medium text-muted-foreground mt-1">Acompanhe a evolução do seu projeto em tempo real.</p>
                            </div>
                        </div>

                        {tasks.length === 0 ? (
                            <div className="border border-dashed border-border/60 rounded-2xl p-16 text-center bg-muted/10">
                                <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckSquare className="w-10 h-10 text-muted-foreground opacity-40" />
                                </div>
                                <h3 className="font-bold text-lg mb-1">Nenhuma tarefa registrada</h3>
                                <p className="text-sm text-muted-foreground max-w-sm mx-auto">Em breve listaremos aqui as etapas do seu projeto ativo.</p>
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {tasks.sort((a, b) => {
                                    // Status ordering: In Progress > Todo > Done
                                    const s1 = a.status === 'In Progress' ? 1 : a.status === 'Todo' ? 2 : 3;
                                    const s2 = b.status === 'In Progress' ? 1 : b.status === 'Todo' ? 2 : 3;
                                    return s1 - s2;
                                }).map(task => (
                                    <div key={task.id} className="p-5 border border-border/50 rounded-2xl bg-card shadow-sm flex flex-col sm:flex-row sm:items-center justify-between group hover:border-primary/40 hover:shadow-md transition-all gap-4">
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                                            {task.status === 'Done' ? (
                                                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                                                    <CheckCircle2 size={20} />
                                                </div>
                                            ) : task.status === 'In Progress' ? (
                                                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
                                                    <Loader2 size={20} className="animate-spin" />
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted/50 text-muted-foreground shrink-0 border border-border/50">
                                                    <Clock size={20} />
                                                </div>
                                            )}
                                            <div>
                                                <p className={`text-base font-bold ${task.status === 'Done' ? 'text-muted-foreground line-through opacity-70' : 'text-foreground'}`}>
                                                    {task.title}
                                                </p>
                                                <div className="flex flex-wrap items-center gap-2 mt-2">
                                                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md border uppercase tracking-wider
                                                        ${task.status === 'Done' ? 'border-emerald-200 text-emerald-700 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' :
                                                            task.status === 'In Progress' ? 'border-blue-200 text-blue-700 bg-blue-50 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20' :
                                                                'border-border/50 text-muted-foreground bg-muted/30'}`}
                                                    >
                                                        {task.status === 'Done' ? 'Concluído' : task.status === 'In Progress' ? 'Em Produção' : 'A Fazer'}
                                                    </span>
                                                    {task.priority === 'High' && task.status !== 'Done' && (
                                                        <span className="text-[10px] font-bold px-2 py-1 rounded-md border border-red-200 text-red-700 bg-red-50 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20 uppercase tracking-wider flex items-center gap-1">
                                                            <AlertCircle size={10} /> Alta Importância
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="sm:text-right self-start sm:self-center bg-muted/30 px-3 py-1.5 rounded-lg border border-border/50">
                                            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                                {projects.find(p => p.id === task.project_id)?.name || 'Geral'}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* ── DOCUMENTS TAB ── */}
                {activeTab === 'documents' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        {/* Contracts */}
                        <div>
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <FileText size={20} className="text-primary" /> Contratos
                            </h2>
                            {contracts.length === 0 ? (
                                <div className="border border-dashed border-border/60 rounded-2xl p-10 text-center bg-muted/10">
                                    <p className="text-sm text-muted-foreground">Nenhum contrato disponível.</p>
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 gap-4">
                                    {contracts.map(c => (
                                        <div key={c.id} className="border border-border/50 rounded-2xl p-5 bg-card">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <h3 className="font-bold text-foreground">{c.title}</h3>
                                                    <p className="text-xs text-muted-foreground mt-1">{dateStr(c.date)}</p>
                                                </div>
                                                {c.file_url && (
                                                    <a href={c.file_url} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-lg flex items-center gap-1">
                                                        <Download size={12} /> PDF
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Receipts */}
                        <div>
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <FileText size={20} className="text-emerald-600" /> Recibos de Pagamento
                            </h2>
                            {receipts.length === 0 ? (
                                <div className="border border-dashed border-border/60 rounded-2xl p-10 text-center bg-muted/10">
                                    <p className="text-sm text-muted-foreground">Nenhum recibo disponível.</p>
                                </div>
                            ) : (
                                <div className="grid gap-3">
                                    {receipts.map(r => (
                                        <div key={r.id} className="border border-border/50 rounded-xl p-4 bg-card flex items-center justify-between">
                                            <div>
                                                <p className="font-bold text-foreground">{r.number}</p>
                                                <p className="text-xs text-muted-foreground">{r.services}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-lg font-black text-foreground">{currency(r.value)}</p>
                                                <p className="text-xs text-muted-foreground">{dateStr(r.date)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Payment History */}
                        <div>
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Wallet size={20} className="text-blue-600" /> Histórico de Pagamentos
                            </h2>
                            {payments.length === 0 ? (
                                <div className="border border-dashed border-border/60 rounded-2xl p-10 text-center bg-muted/10">
                                    <p className="text-sm text-muted-foreground">Nenhum pagamento registrado.</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-border/50">
                                                <th className="text-left py-3 px-4 font-bold text-muted-foreground">DATA VENC.</th>
                                                <th className="text-left py-3 px-4 font-bold text-muted-foreground">VALOR</th>
                                                <th className="text-left py-3 px-4 font-bold text-muted-foreground">STATUS</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {payments.map(p => (
                                                <tr key={p.id} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
                                                    <td className="py-3 px-4">{dateStr(p.due_date)}</td>
                                                    <td className="py-3 px-4 font-semibold text-foreground">{currency(p.value)}</td>
                                                    <td className="py-3 px-4">
                                                        <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md border uppercase tracking-wider ${statusColor(p.status)}`}>
                                                            {statusIcon(p.status)} {p.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* ── BUDGETS TAB ── */}
                {activeTab === 'budgets' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="flex items-center gap-3 border-b border-border/50 pb-4 mb-6">
                            <div className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-xl text-emerald-600">
                                <Calculator size={24} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-foreground">Orçamentos</h2>
                                <p className="text-sm font-medium text-muted-foreground mt-1">Visualize e gerencie seus orçamentos.</p>
                            </div>
                        </div>
                        {budgets.length === 0 ? (
                            <div className="border border-dashed border-border/60 rounded-2xl p-16 text-center bg-muted/10">
                                <Calculator className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
                                <h3 className="font-bold text-lg mb-1">Nenhum orçamento disponível</h3>
                                <p className="text-sm text-muted-foreground max-w-sm mx-auto">Seus orçamentos aparecerão aqui quando forem criados.</p>
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {budgets.map(b => (
                                    <div key={b.id} className="border border-border/50 rounded-2xl p-6 bg-card hover:border-primary/40 transition-all">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h3 className="text-lg font-bold text-foreground">{b.title}</h3>
                                                <p className="text-xs text-muted-foreground mt-1">{b.number} · {dateStr(b.date)}</p>
                                            </div>
                                            <span className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-md border uppercase tracking-wider ${statusColor(b.status)}`}>
                                                {statusIcon(b.status)} {b.status}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <p className="text-2xl font-black text-foreground">{currency(b.total)}</p>
                                            <Button variant="outline" size="sm" onClick={() => setViewingBudget(b)} className="gap-2">
                                                <Eye size={14} /> Ver Detalhes
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* ── APP TAB ── */}
                {activeTab === 'app' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        {projects.filter(p => p.type === 'app' || p.type === 'mobile' || p.type === 'App Mobile').length === 0 ? (
                            <>
                                <div className="flex items-center gap-3 border-b border-border/50 pb-4 mb-6">
                                    <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl text-blue-600">
                                        <Smartphone size={24} />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black text-foreground">Meu App Mobile</h2>
                                        <p className="text-sm font-medium text-muted-foreground mt-1">Nenhum app na sua conta.</p>
                                    </div>
                                </div>
                                <div className="border border-dashed border-blue-200/50 rounded-2xl p-16 text-center bg-blue-50/20 dark:bg-blue-900/10">
                                    <Smartphone className="w-12 h-12 text-blue-500 mx-auto mb-3 opacity-50" />
                                    <h3 className="font-bold text-lg mb-1">Nenhum projeto de app encontrado</h3>
                                    <p className="text-sm text-muted-foreground">Seu app aparecerá aqui quando o desenvolvimento começar.</p>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="flex items-center gap-3 pb-2">
                                    <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl text-blue-600">
                                        <Smartphone size={24} />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black text-foreground">Meu App Mobile</h2>
                                        <p className="text-sm font-medium text-muted-foreground mt-1">Centro de controle do desenvolvimento do aplicativo.</p>
                                    </div>
                                </div>

                                {/* ── APP SUB-TABS NAV ── */}
                                <div className="flex items-center gap-2 border-b border-border/50 overflow-x-auto pb-px scrollbar-hide mb-6">
                                    <button
                                        onClick={() => setAppTab('build')}
                                        className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all whitespace-nowrap border-b-2 relative ${appTab === 'build' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-t-lg'}`}
                                    >
                                        <Smartphone size={18} /> Instalação & Testes
                                        {appTab === 'build' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary animate-in fade-in zoom-in-95" />}
                                    </button>
                                    <button
                                        onClick={() => setAppTab('roadmap')}
                                        className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all whitespace-nowrap border-b-2 relative ${appTab === 'roadmap' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-t-lg'}`}
                                    >
                                        <ListTodo size={18} /> Progresso
                                        {appTab === 'roadmap' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary animate-in fade-in zoom-in-95" />}
                                    </button>
                                    <button
                                        onClick={() => setAppTab('launch')}
                                        className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all whitespace-nowrap border-b-2 relative ${appTab === 'launch' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-t-lg'}`}
                                    >
                                        <Rocket size={18} /> Lojas (Stores)
                                        {appTab === 'launch' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary animate-in fade-in zoom-in-95" />}
                                    </button>
                                    <button
                                        onClick={() => setAppTab('cms')}
                                        className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all whitespace-nowrap border-b-2 relative ${appTab === 'cms' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-t-lg'}`}
                                    >
                                        <LayoutDashboard size={18} /> CMS / Admin
                                        {appTab === 'cms' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary animate-in fade-in zoom-in-95" />}
                                    </button>
                                </div>

                                {appTab === 'build' && (
                                    <div className="grid md:grid-cols-2 gap-5">
                                        <div className="border border-border/50 rounded-2xl p-6 bg-card">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-lg text-emerald-600">
                                                    <QrCode size={20} />
                                                </div>
                                                <h3 className="text-lg font-bold">Acessar no Expo Go</h3>
                                            </div>
                                            <p className="text-sm text-muted-foreground mb-4">Escaneie o QR Code com o aplicativo Expo Go no Android para abrir a versão mais recente de testes do app diretamente no seu celular.</p>
                                            <div className="bg-white p-4 w-40 h-40 mx-auto rounded-xl flex items-center justify-center border border-border mt-6">
                                                <QrCode size={100} className="text-slate-900" />
                                            </div>
                                            <p className="text-xs text-center text-muted-foreground mt-3 font-mono">exp://dev.capybaraholding.com</p>
                                        </div>

                                        <div className="border border-border/50 rounded-2xl p-6 bg-card flex flex-col justify-between space-y-4">
                                            <div>
                                                <div className="flex items-center gap-3 mb-4">
                                                    <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-blue-600">
                                                        <Smartphone size={20} />
                                                    </div>
                                                    <h3 className="text-lg font-bold">Instaladores Nativos</h3>
                                                </div>
                                                <p className="text-sm text-muted-foreground mb-6">Para testar funcionalidades nativas avançadas, acesse os simuladores oficiais (TestFlight) ou baixe o APK para Android.</p>
                                            </div>
                                            
                                            <div className="space-y-3 mt-auto pt-4">
                                                <button className="w-full flex items-center justify-between border border-border p-3.5 rounded-lg hover:border-primary/50 transition">
                                                    <span className="font-semibold text-sm">Convite para TestFlight (iOS)</span>
                                                    <span className="text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-3 py-1.5 rounded-md">Enviar E-mail</span>
                                                </button>
                                                <button className="w-full flex items-center justify-between border border-border p-3.5 rounded-lg hover:border-primary/50 transition">
                                                    <span className="font-semibold text-sm">Download APK (Android)</span>
                                                    <span className="text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 px-3 py-1.5 rounded-md">Baixar .apk</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {appTab === 'roadmap' && (
                                    <div className="border border-border/50 rounded-2xl overflow-hidden bg-card p-6">
                                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><ListTodo size={20} className="text-primary"/> Histórico de Versões / Changelog</h3>
                                        <div className="relative border-l border-border/50 ml-3 pl-6 space-y-6">
                                            {(() => {
                                                const appProjectIds = projects.filter(p => p.type === 'app' || p.type === 'mobile' || p.type === 'App Mobile').map(p => p.id);
                                                const versionTasks = tasks.filter(t => t.tags?.includes('versionamento') && appProjectIds.includes(t.project_id)).sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
                                                
                                                if (versionTasks.length === 0) {
                                                    return (
                                                        <div className="bg-muted/10 border border-dashed border-border/40 rounded-xl p-6 text-center">
                                                            <p className="text-sm text-muted-foreground italic">Nenhum histórico de versão disponível no momento.</p>
                                                        </div>
                                                    );
                                                }

                                                return versionTasks.map((task, index) => {
                                                    const steps = [
                                                        { id: 'Todo', label: 'Planejado' },
                                                        { id: 'In Progress', label: 'Em Dev.' },
                                                        { id: 'Done', label: 'Concluído' },
                                                    ];
                                                    const currentStep = steps.findIndex(s => s.id === task.status);

                                                    return (
                                                        <div key={task.id} className="relative pb-2">
                                                            <div className={`absolute -left-[31px] rounded-full h-4 w-4 border-4 border-card ${task.status === 'Done' ? 'bg-emerald-500' : index === 0 ? 'bg-blue-500 dark:bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}></div>
                                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
                                                                <h4 className="font-bold text-base flex items-center gap-2">
                                                                    {task.title}
                                                                    {index === 0 && task.status !== 'Done' && <span className="text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 px-2 py-0.5 rounded-md">Mais Recente</span>}
                                                                    {task.status === 'Done' && <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 px-2 py-0.5 rounded-md">✓ Entregue</span>}
                                                                </h4>
                                                                <span className="text-sm text-muted-foreground sm:ml-auto">{task.created_at ? new Date(task.created_at).toLocaleDateString('pt-BR') : '—'}</span>
                                                            </div>
                                                            <div className="flex items-center gap-0 mt-1">
                                                                {steps.map((step, si) => {
                                                                    const done = si <= currentStep;
                                                                    const active = si === currentStep && task.status !== 'Done';
                                                                    const isCheck = done && !active;
                                                                    return (
                                                                        <div key={`${task.status}-${si}`} className="flex items-center flex-1 last:flex-none">
                                                                            <div className="flex flex-col items-center gap-1">
                                                                                <div className={[
                                                                                    'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-colors',
                                                                                    done
                                                                                        ? active
                                                                                            ? 'bg-blue-500 border-blue-500 text-white animate-step-pop animate-step-glow'
                                                                                            : 'bg-emerald-500 border-emerald-500 text-white animate-step-pop'
                                                                                        : 'bg-muted border-border text-muted-foreground'
                                                                                ].join(' ')}>
                                                                                    {isCheck
                                                                                        ? <span className="animate-check-draw inline-block">✓</span>
                                                                                        : si + 1}
                                                                                </div>
                                                                                <span className={`text-[9px] font-semibold whitespace-nowrap ${done ? (active ? 'text-blue-600' : 'text-emerald-600') : 'text-muted-foreground'}`}>{step.label}</span>
                                                                            </div>
                                                                            {si < steps.length - 1 && (
                                                                                <div className={`flex-1 h-0.5 mx-1 mb-4 rounded-full overflow-hidden ${si < currentStep ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-border'}`}>
                                                                                    {si < currentStep && (
                                                                                        <div className="h-full bg-emerald-400 animate-line-grow" />
                                                                                    )}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                    );
                                                });
                                            })()}
                                        </div>
                                    </div>
                                )}

                                {appTab === 'launch' && (
                                    <div className="grid md:grid-cols-2 gap-5">
                                        <div className="border border-border/50 rounded-2xl p-6 bg-card relative overflow-hidden group">
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="font-bold text-lg flex items-center gap-2">
                                                    <svg viewBox="0 0 384 512" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path></svg>
                                                    App Store (Apple)
                                                </h3>
                                            </div>
                                            <p className="text-xs font-bold text-blue-600 mb-6 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 px-3 py-1.5 inline-block rounded-md uppercase tracking-wider">Status: Em Análise</p>
                                            
                                            <div className="space-y-4">
                                                <div className="flex justify-between items-center text-sm border-b border-border/30 pb-3">
                                                    <span className="text-muted-foreground font-medium">Última Build:</span>
                                                    <span className="font-mono font-bold">v1.0.4 (22)</span>
                                                </div>
                                                <div className="flex justify-between items-center text-sm border-b border-border/30 pb-3">
                                                    <span className="text-muted-foreground font-medium">Privacidade & Compliance:</span>
                                                    <span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded">Aprovado</span>
                                                </div>
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-muted-foreground font-medium">Previsão:</span>
                                                    <span className="font-bold">—</span>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="border border-border/50 rounded-2xl p-6 bg-card relative overflow-hidden group">
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="font-bold text-lg flex items-center gap-2">
                                                    <svg viewBox="0 0 512 512" className="w-5 h-5 fill-current text-green-500" xmlns="http://www.w3.org/2000/svg"><path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"></path></svg>
                                                    Google Play (Android)
                                                </h3>
                                            </div>
                                            <p className="text-xs font-bold text-amber-600 mb-6 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400 px-3 py-1.5 inline-block rounded-md uppercase tracking-wider">Status: Teste Fechado</p>
                                            
                                            <div className="space-y-4">
                                                <div className="flex justify-between items-center text-sm border-b border-border/30 pb-3">
                                                    <span className="text-muted-foreground font-medium">Última Release:</span>
                                                    <span className="font-mono font-bold">1.0.4</span>
                                                </div>
                                                <div className="flex justify-between items-center text-sm border-b border-border/30 pb-3">
                                                    <span className="text-muted-foreground font-medium">Formulário App Content:</span>
                                                    <span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded">Concluído</span>
                                                </div>
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-muted-foreground font-medium">Progresso de Testers:</span>
                                                    <span className="font-bold text-amber-600 dark:text-amber-400 tracking-wide">6 / 20 convites aceitos</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {appTab === 'cms' && (
                                    <div className="border border-border/50 rounded-2xl p-8 bg-card flex flex-col md:flex-row gap-8 items-center group hover:border-primary/40 transition">
                                        <div className="bg-primary/5 p-6 rounded-full border border-primary/20 group-hover:bg-primary/10 transition group-hover:scale-105 duration-300">
                                            <LayoutDashboard className="w-16 h-16 text-primary" />
                                        </div>
                                        <div className="flex-1 text-center md:text-left">
                                            <h3 className="text-2xl font-bold mb-3">Acesse seu Painel Administrativo</h3>
                                            <p className="text-muted-foreground mb-8 max-w-xl mx-auto md:mx-0">Controle usuários, altere conteúdos textuais, envie notificações push para sua base de clientes e visualize estatísticas de uso em tempo real do seu app através do nosso Backoffice especializado.</p>
                                            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                                <a href="#" className="bg-primary text-primary-foreground font-bold px-8 py-3 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                                                    <Globe size={18} /> Abrir Web Admin
                                                </a>
                                                <div className="px-5 py-3 bg-muted/50 rounded-xl text-sm font-mono text-muted-foreground flex items-center border border-border/60">
                                                    admin@empresa / ********
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                )}

                {/* ── SOCIAL TAB ── */}
                {activeTab === 'social' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="flex items-center gap-3 pb-2">
                            <div className="bg-violet-100 dark:bg-violet-900/30 p-3 rounded-xl text-violet-600">
                                <Megaphone size={24} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-foreground">Social Media</h2>
                                <p className="text-sm font-medium text-muted-foreground mt-1">Gerencie suas postagens e acompanhe métricas.</p>
                            </div>
                        </div>

                        {/* ── SOCIAL SUB-TABS NAV ── */}
                        <div className="flex items-center gap-2 border-b border-border/50 overflow-x-auto pb-px scrollbar-hide mb-6">
                            <button
                                onClick={() => setSocialTab('calendar')}
                                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all whitespace-nowrap border-b-2 relative ${socialTab === 'calendar' ? 'border-violet-500 text-violet-600' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-t-lg'}`}
                            >
                                <Calendar size={18} />
                                Calendário de Posts
                                {socialTab === 'calendar' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-violet-500 animate-in fade-in zoom-in-95" />}
                            </button>
                            <button
                                onClick={() => setSocialTab('metrics')}
                                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all whitespace-nowrap border-b-2 relative ${socialTab === 'metrics' ? 'border-violet-500 text-violet-600' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-t-lg'}`}
                            >
                                <TrendingUp size={18} />
                                Métricas
                                {socialTab === 'metrics' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-violet-500 animate-in fade-in zoom-in-95" />}
                            </button>
                            <button
                                onClick={() => setSocialTab('reports')}
                                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all whitespace-nowrap border-b-2 relative ${socialTab === 'reports' ? 'border-violet-500 text-violet-600' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-t-lg'}`}
                            >
                                <BarChart3 size={18} />
                                Relatórios
                                {socialTab === 'reports' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-violet-500 animate-in fade-in zoom-in-95" />}
                            </button>
                            <button
                                onClick={() => setSocialTab('briefing')}
                                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all whitespace-nowrap border-b-2 relative ${socialTab === 'briefing' ? 'border-violet-500 text-violet-600' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-t-lg'}`}
                            >
                                <FileText size={18} />
                                Briefing
                                {socialTab === 'briefing' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-violet-500 animate-in fade-in zoom-in-95" />}
                            </button>
                        </div>

                        {socialTab === 'calendar' && (
                            <div>
                                {socialPosts.length === 0 ? (
                                    <div className="border border-dashed border-violet-200/50 rounded-2xl p-16 text-center bg-violet-50/20 dark:bg-violet-900/10">
                                        <Calendar className="w-12 h-12 text-violet-500 mx-auto mb-3 opacity-50" />
                                        <h3 className="font-bold text-lg mb-1">Nenhum post agendado</h3>
                                        <p className="text-sm text-muted-foreground">Seus posts serão exibidos aqui quando forem criados.</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-lg font-bold">Calendário de Posts</h3>
                                        </div>
                                        <div className="grid gap-3">
                                            {socialPosts.map((post, idx) => (
                                                <div key={idx} className="border border-border/50 rounded-xl p-4 bg-card flex items-center gap-4 hover:border-violet-300 transition-colors">
                                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${getPlatformColor(post.platform)}`}>
                                                        {getPlatformIcon(post.platform)}
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="font-semibold text-foreground">{post.title}</h4>
                                                        <p className="text-xs text-muted-foreground mt-1">{dateStr(post.scheduled_date)} · {post.platform}</p>
                                                    </div>
                                                    <span className={`text-xs font-bold px-3 py-1 rounded-md border uppercase tracking-wider ${getStatusBadgeColor(post.status)}`}>
                                                        {post.status}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {socialTab === 'metrics' && (
                            <div>
                                {socialMetrics.length === 0 ? (
                                    <div className="border border-dashed border-violet-200/50 rounded-2xl p-16 text-center bg-violet-50/20 dark:bg-violet-900/10">
                                        <TrendingUp className="w-12 h-12 text-violet-500 mx-auto mb-3 opacity-50" />
                                        <h3 className="font-bold text-lg mb-1">Métricas não disponíveis</h3>
                                        <p className="text-sm text-muted-foreground">As métricas aparecerão quando forem preenchidas.</p>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                            {getSocialSummaryCards(socialMetrics).map((card, i) => (
                                                <div key={i} className="border border-border/50 rounded-2xl p-5 bg-card">
                                                    <div className={`${card.bg} ${card.color} w-10 h-10 rounded-xl flex items-center justify-center mb-3`}>
                                                        {card.icon}
                                                    </div>
                                                    <p className="text-2xl font-extrabold text-foreground">{card.value}</p>
                                                    <p className="text-xs font-semibold text-muted-foreground mt-1">{card.label}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {socialTab === 'reports' && (
                            <div className="border border-dashed border-violet-200/50 rounded-2xl p-16 text-center bg-violet-50/20 dark:bg-violet-900/10">
                                <BarChart3 className="w-12 h-12 text-violet-500 mx-auto mb-3 opacity-50" />
                                <h3 className="font-bold text-lg mb-1">Relatórios</h3>
                                <p className="text-sm text-muted-foreground">Relatórios serão gerados periodicamente.</p>
                            </div>
                        )}

                        {socialTab === 'briefing' && client && (
                            <ClientSocialBriefing clientId={client.id} />
                        )}
                    </div>
                )}

                {/* Budget PDF viewer dialog */}
                {viewingBudget && (
                    <Dialog open={!!viewingBudget} onOpenChange={() => setViewingBudget(null)}>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-auto">
                            <DialogHeader>
                                <DialogTitle>{viewingBudget.title}</DialogTitle>
                                <DialogDescription>{viewingBudget.number}</DialogDescription>
                            </DialogHeader>
                            <PDFDownloadLink document={<BudgetDocument budget={viewingBudget} client={profile} />} fileName={`${viewingBudget.number}.pdf`}>
                                <Button className="gap-2"><Download size={16} /> Baixar PDF</Button>
                            </PDFDownloadLink>
                        </DialogContent>
                    </Dialog>
                )}
            </main>
        </div>
    );
}

function getPlatformColor(platform: string): string {
    const colors: Record<string, string> = {
        instagram: 'bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400',
        facebook: 'bg-blue-600',
        tiktok: 'bg-black',
        linkedin: 'bg-blue-700',
        youtube: 'bg-red-600',
        twitter: 'bg-sky-500',
    };
    return colors[platform.toLowerCase()] || 'bg-gray-500';
}

function getPlatformIcon(platform: string) {
    switch (platform.toLowerCase()) {
        case 'instagram': return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>;
        case 'facebook': return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385h-3.047v-3.47h3.047v-2.642c0-3.021 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.953h-1.514c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385c5.737-.9 10.126-5.864 10.126-11.854z" /></svg>;
        case 'tiktok': return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg>;
        case 'linkedin': return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667h-3.554v-11.452h3.414v1.561h.046c.473-.9 1.624-1.857 3.341-1.857 3.579 0 4.238 2.354 4.238 5.415v6.333zm-15.213-11.452c-1.077 0-1.951-.888-1.951-1.98 0-1.091.874-1.98 1.951-1.98 1.078 0 1.951.889 1.951 1.98 0 1.091-.873 1.98-1.951 1.98zm1.776 11.452h-3.554v-11.452h3.554v11.452zm-8.697-14.452c-.729 0-1.316.588-1.316 1.316 0 .728.587 1.316 1.316 1.316s1.316-.588 1.316-1.316c0-.728-.587-1.316-1.316-1.316z" /></svg>;
        case 'youtube': return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>;
        default: return <Globe size={20} />;
    }
}

function getStatusBadgeColor(status: string): string {
    switch (status) {
        case 'publicado': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800';
        case 'agendado': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-200 dark:border-blue-800';
        case 'rascunho': return 'bg-gray-100 text-gray-600 dark:bg-gray-900/30 dark:text-gray-400 border border-gray-200 dark:border-gray-800';
        default: return 'bg-muted text-muted-foreground border border-border';
    }
}

function getSocialSummaryCards(metrics: any[]): any[] {
    const latestByPlatform: Record<string, any> = {};
    metrics.forEach(m => {
        if (!latestByPlatform[m.platform] || new Date(m.date) > new Date(latestByPlatform[m.platform].date)) {
            latestByPlatform[m.platform] = m;
        }
    });
    const all = Object.values(latestByPlatform);
    const totalFollowers = all.reduce((sum, m) => sum + (m.followers || 0), 0);
    const totalPosts = all.reduce((sum, m) => sum + (m.posts_count || 0), 0);
    const avgEngagement = all.length ? (all.reduce((sum, m) => sum + (Number(m.engagement_rate) || 0), 0) / all.length).toFixed(1) : '0';
    const totalReach = all.reduce((sum, m) => sum + (m.reach || 0), 0);
    return [
        { label: 'Total Seguidores', value: totalFollowers.toLocaleString('pt-BR'), icon: <Users size={20} />, color: 'text-violet-600', bg: 'bg-violet-100 dark:bg-violet-900/30' },
        { label: 'Posts Publicados', value: totalPosts.toLocaleString('pt-BR'), icon: <FileText size={20} />, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30' },
        { label: 'Engajamento Médio', value: `${avgEngagement}%`, icon: <TrendingUp size={20} />, color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
        { label: 'Alcance Total', value: totalReach.toLocaleString('pt-BR'), icon: <Eye size={20} />, color: 'text-orange-600', bg: 'bg-orange-100 dark:bg-orange-900/30' },
    ];
}

function ClientSocialBriefing({ clientId }: { clientId?: string }) {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!clientId) return;
        supabase.from('cliente_social_profiles')
            .select('*')
            .eq('client_id', clientId)
            .single()
            .then(({ data }) => {
                setProfile(data);
                setLoading(false);
            });
    }, [clientId]);

    if (loading) return <div className="h-32 flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin text-violet-500" /></div>;

    if (!profile) return (
        <div className="border border-dashed border-violet-200/50 rounded-2xl p-12 text-center bg-violet-50/30 dark:bg-violet-900/10">
            <FileText className="w-10 h-10 text-violet-500 mx-auto mb-3" />
            <h3 className="font-bold text-lg mb-1">Briefing não preenchido</h3>
            <p className="text-sm text-muted-foreground">O briefing de social media será preenchido pela nossa equipe.</p>
        </div>
    );

    const platforms = profile.platforms || [];

    return (
        <div className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {platforms.map((p: string) => (
                    <div key={p} className="border border-border/50 rounded-2xl p-5 bg-card flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${getPlatformColor(p)}`}>
                            {getPlatformIcon(p)}
                        </div>
                        <div className="flex-1">
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{p}</p>
                            <p className="font-semibold text-foreground">@{profile.handles?.[p] || 'Não informado'}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-border/50 rounded-2xl p-5 bg-card space-y-3">
                    <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Objetivo Principal</h3>
                    <p className="text-lg font-semibold text-foreground capitalize">{profile.primary_goal?.replace('-', ' ') || 'Não definido'}</p>
                </div>
                <div className="border border-border/50 rounded-2xl p-5 bg-card space-y-3">
                    <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Frequência de Posts</h3>
                    <p className="text-lg font-semibold text-foreground">{profile.post_frequency ? `${profile.post_frequency}x por semana` : 'Não definida'}</p>
                </div>
            </div>

            {profile.target_audience && (
                <div className="border border-border/50 rounded-2xl p-5 bg-card space-y-3">
                    <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Público-Alvo</h3>
                    <p className="text-foreground">{profile.target_audience}</p>
                </div>
            )}

            {(profile.brand_hashtags?.length > 0) && (
                <div className="border border-border/50 rounded-2xl p-5 bg-card space-y-3">
                    <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Hashtags de Marca</h3>
                    <div className="flex flex-wrap gap-2">
                        {profile.brand_hashtags.map((tag: string, i: number) => (
                            <span key={i} className="text-xs font-semibold bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 px-3 py-1 rounded-full">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

