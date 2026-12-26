import { ClientForm } from "./ClientForm"
import { ClientWizard } from "@/features/wizard/ClientWizard"
import { ClientAccessDialog } from "./ClientAccessDialog"
import { UpsellOpportunities } from "./UpsellOpportunities"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Edit2, Search, Plus, Users, KeyRound, Building2, User, Mail, Phone, ArrowUpRight, Code2, Megaphone, Smartphone, Filter, Trash2 } from "lucide-react"
import { useState } from "react"
import { useStore, type Client } from "@/lib/store"
import { toast } from "sonner"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type ServiceFilter = 'all' | 'devweb' | 'app' | 'social-media' | 'both-devweb-app' | 'devweb-sm' | 'app-sm' | 'all-three';

export function ClientList() {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isWizardOpen, setIsWizardOpen] = useState(false);
    const [editingClient, setEditingClient] = useState<Client | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [accessClient, setAccessClient] = useState<Client | null>(null);
    const [serviceFilter, setServiceFilter] = useState<ServiceFilter>('all');
    const { clients, deleteClient } = useStore();

    const filteredClients = clients.filter(client => {
        const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            client.email.toLowerCase().includes(searchTerm.toLowerCase());
        const tags = client.serviceTags || ['devweb'];
        let matchesFilter = true;
        if (serviceFilter === 'devweb') matchesFilter = tags.includes('devweb') && !tags.includes('app') && !tags.includes('social-media');
        else if (serviceFilter === 'app') matchesFilter = tags.includes('app') && !tags.includes('devweb') && !tags.includes('social-media');
        else if (serviceFilter === 'social-media') matchesFilter = tags.includes('social-media') && !tags.includes('devweb') && !tags.includes('app');
        else if (serviceFilter === 'both-devweb-app') matchesFilter = tags.includes('devweb') && tags.includes('app') && !tags.includes('social-media');
        else if (serviceFilter === 'devweb-sm') matchesFilter = tags.includes('devweb') && tags.includes('social-media') && !tags.includes('app');
        else if (serviceFilter === 'app-sm') matchesFilter = tags.includes('app') && tags.includes('social-media') && !tags.includes('devweb');
        else if (serviceFilter === 'all-three') matchesFilter = tags.includes('devweb') && tags.includes('app') && tags.includes('social-media');
        return matchesSearch && matchesFilter;
    });

    const handleEdit = (client: Client) => {
        setEditingClient(client);
        setIsModalOpen(true);
    };

    const handleNew = () => {
        setEditingClient(null);
        setIsWizardOpen(true);
    };

    const handleDelete = async () => {
        if (deleteId !== null) {
            try {
                await deleteClient(deleteId);
                toast.success('Cliente removido com sucesso!');
            } catch (err: any) {
                toast.error(err.message || 'Erro ao excluir cliente');
                console.error(err);
            } finally {
                setDeleteId(null);
            }
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-card p-6 rounded-2xl border shadow-sm">
                <div>
                    <h1 className="text-3xl font-bold font-heading flex items-center gap-3">
                        <div className="bg-primary/20 p-2.5 rounded-xl">
                            <Users className="h-7 w-7 text-primary" />
                        </div>
                        Base de Clientes
                    </h1>
                    <p className="text-muted-foreground mt-2 ml-1">Gerencie relacionamentos, contatos e oportunidades.</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 h-11 px-6 rounded-xl shadow-md transition-all hover:scale-105 gap-2 font-semibold text-base" onClick={handleNew}>
                    <Plus className="h-5 w-5" />
                    Novo Cliente
                </Button>
            </div>

            <UpsellOpportunities />

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-1">
                <div className="relative w-full sm:max-w-md">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por nome, email ou contato..."
                        className="pl-10 h-12 bg-card border-border shadow-sm rounded-xl focus-visible:ring-primary text-base"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-muted-foreground" />
                        <Select value={serviceFilter} onValueChange={(v: ServiceFilter) => setServiceFilter(v)}>
                            <SelectTrigger className="h-10 w-[180px] bg-card border-border shadow-sm rounded-xl text-sm">
                                <SelectValue placeholder="Filtrar por serviço" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Todos os serviços</SelectItem>
                                <SelectItem value="devweb">DevWeb (Sites)</SelectItem>
                                <SelectItem value="app">App Mobile</SelectItem>
                                <SelectItem value="social-media">Social Media</SelectItem>
                                <SelectItem value="both-devweb-app">DevWeb + App</SelectItem>
                                <SelectItem value="devweb-sm">DevWeb + SM</SelectItem>
                                <SelectItem value="app-sm">App + SM</SelectItem>
                                <SelectItem value="all-three">Todos os 3</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-lg border">
                        Total: <strong className="text-foreground">{filteredClients.length}</strong> clientes
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border bg-card shadow-sm overflow-hidden">
                <Table>
                    <TableHeader className="bg-muted/30">
                        <TableRow className="hover:bg-transparent">
                            <TableHead className="font-semibold text-muted-foreground h-12">Empresa / Cliente</TableHead>
                            <TableHead className="font-semibold text-muted-foreground">Contato Principal</TableHead>
                            <TableHead className="font-semibold text-muted-foreground">Serviço</TableHead>
                            <TableHead className="font-semibold text-muted-foreground">Origem</TableHead>
                            <TableHead className="font-semibold text-muted-foreground">Status</TableHead>
                            <TableHead className="text-right font-semibold text-muted-foreground">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredClients.map((client) => {
                            const isPF = client.cpf_cnpj?.length <= 14;
                            const tags = client.serviceTags || ['devweb'];
                            return (
                                <TableRow key={client.id} className="hover:bg-muted/40 transition-colors group">
                                    <TableCell className="font-medium py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                                {isPF ? <User className="h-5 w-5" /> : <Building2 className="h-5 w-5" />}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-base font-semibold text-foreground tracking-tight">{client.name}</span>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                                                    {client.cpf_cnpj && <span>{client.cpf_cnpj}</span>}
                                                    {client.site && (
                                                        <>
                                                            <span>•</span>
                                                            <a href={client.site} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-600 hover:underline flex items-center gap-0.5 transition-colors">
                                                                Link Site <ArrowUpRight className="h-3 w-3" />
                                                            </a>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col space-y-1">
                                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                                                <User className="h-3.5 w-3.5 text-muted-foreground" />
                                                {client.contactPerson || 'Sem contato'}
                                            </span>
                                            <span className="text-xs text-muted-foreground flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer">
                                                <Mail className="h-3 w-3" />
                                                {client.email}
                                            </span>
                                            <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                                                <Phone className="h-3 w-3" />
                                                {client.phone}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            {tags.includes('devweb') && (
                                                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 uppercase tracking-wider">
                                                    <Code2 className="h-3 w-3" /> DEV
                                                </span>
                                            )}
                                            {tags.includes('app') && (
                                                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 uppercase tracking-wider">
                                                    <Smartphone className="h-3 w-3" /> APP
                                                </span>
                                            )}
                                            {tags.includes('social-media') && (
                                                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-400 border border-violet-200 dark:border-violet-500/20 uppercase tracking-wider">
                                                    <Megaphone className="h-3 w-3" /> SM
                                                </span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        {client.origin ? (
                                            <Badge variant="outline" className="text-xs bg-muted/50 font-normal">
                                                {client.origin}
                                            </Badge>
                                        ) : (
                                            <span className="text-xs text-muted-foreground italic">-</span>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={client.status === 'Ativo' ? 'default' : 'secondary'} className={client.status === 'Ativo' ? 'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-emerald-200 dark:border-emerald-900/50' : 'text-muted-foreground border-border'}>
                                            {client.status === 'Ativo' && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />}
                                            {client.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button
                                                variant="outline" size="sm"
                                                className="h-8 shadow-sm flex items-center gap-1.5 text-primary hover:text-primary border-primary/20 hover:bg-primary/5"
                                                onClick={() => setAccessClient(client)}
                                            >
                                                <KeyRound className="h-3.5 w-3.5" />
                                                Senhas
                                            </Button>
                                            <Button variant="outline" size="icon" className="h-8 w-8 shadow-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100" onClick={() => handleEdit(client)}>
                                                <Edit2 className="h-3.5 w-3.5" />
                                            </Button>
                                            <Button 
                                                variant="outline" 
                                                size="icon" 
                                                className="h-8 w-8 shadow-sm text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20" 
                                                onClick={() => setDeleteId(client.id)}
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                        {filteredClients.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6} className="h-[400px] text-center">
                                    <div className="flex flex-col items-center justify-center space-y-3">
                                        <div className="bg-muted/30 p-4 rounded-full">
                                            <Search className="h-8 w-8 text-muted-foreground opacity-50" />
                                        </div>
                                        <h3 className="font-semibold text-lg">Nenhum cliente encontrado</h3>
                                        <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                                            Não encontramos nenhum cliente com o termo "{searchTerm}". Tente buscar por outro nome ou adicione um novo cliente.
                                        </p>
                                        <Button variant="outline" className="mt-4" onClick={handleNew}>
                                            <Plus className="h-4 w-4 mr-2" /> Cadastrar Primeiro Cliente
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <ClientForm open={isModalOpen} onOpenChange={setIsModalOpen} editingClient={editingClient} />
            <ClientWizard open={isWizardOpen} onOpenChange={setIsWizardOpen} />
            <ClientAccessDialog
                open={accessClient !== null}
                onOpenChange={(o) => { if (!o) setAccessClient(null); }}
                clientId={accessClient?.id ?? ''}
                clientName={accessClient?.name ?? ''}
                clientEmail={accessClient?.email ?? ''}
            />

            {/* Delete Confirmation */}
            <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
                <DialogContent className="sm:max-w-[400px]">
                    <DialogHeader>
                        <DialogTitle>Confirmar Exclusão</DialogTitle>
                        <DialogDescription>
                            Tem certeza que deseja remover este cliente? Esta ação não pode ser desfeita.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteId(null)}>Cancelar</Button>
                        <Button variant="destructive" onClick={handleDelete}>Confirmar Exclusão</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
