import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Plus, Search, Globe, Trash2, Edit2, ExternalLink, ShieldCheck, AlertTriangle, AlertOctagon, Activity } from "lucide-react"
import { useStore, type Domain } from "@/lib/store"
import { useState, useMemo } from "react"
import { toast } from "sonner"
import { DomainForm } from "./DomainForm"

export function DomainList() {
    const { domains, deleteDomain } = useStore();
    const [searchTerm, setSearchTerm] = useState("");
    const [formOpen, setFormOpen] = useState(false);
    const [editingDomain, setEditingDomain] = useState<Domain | null>(null);

    const calculateDaysRemaining = (expiryDate: string) => {
        const today = new Date();
        const expiry = new Date(expiryDate);
        const diffTime = expiry.getTime() - today.getTime();
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };

    const getStatusInfo = (expiryDate: string) => {
        const days = calculateDaysRemaining(expiryDate);
        if (days <= 0) return { label: "Expirado", color: "bg-red-500 hover:bg-red-600", iconColor: "text-red-500", alert: "destructive" as const };
        if (days <= 7) return { label: `Vence em ${days}d`, color: "bg-red-500 hover:bg-red-600", iconColor: "text-red-500", alert: "destructive" as const };
        if (days <= 30) return { label: `Vence em ${days}d`, color: "bg-orange-500 hover:bg-orange-600", iconColor: "text-orange-500", alert: "warning" as const };
        return { label: `Regular (${days}d)`, color: "bg-emerald-500 hover:bg-emerald-600", iconColor: "text-emerald-500", alert: "default" as const };
    };

    const filteredDomains = useMemo(() => {
        return domains.filter(d =>
            d.url.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.clientName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [domains, searchTerm]);

    const handleDelete = (id: string) => {
        if (window.confirm("Tem certeza que deseja remover este domínio?")) {
            deleteDomain(id);
            toast.success("Domínio removido com sucesso!");
        }
    };

    const stats = useMemo(() => {
        let safe = 0;
        let expiring = 0;
        let expired = 0;

        domains.forEach(d => {
            const days = calculateDaysRemaining(d.expiryDate);
            if (days <= 0) expired++;
            else if (days <= 30) expiring++;
            else safe++;
        });

        return { total: domains.length, safe, expiring, expired };
    }, [domains]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl shadow-inner hidden sm:block">
                        <Globe className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold font-heading">Controle de Domínios</h2>
                        <p className="text-sm text-muted-foreground mt-1">Monitore o vencimento dos domínios dos seus clientes e evite quedas.</p>
                    </div>
                </div>
                <Button onClick={() => { setEditingDomain(null); setFormOpen(true); }} className="shadow-md">
                    <Plus className="w-4 h-4 mr-2" /> Novo Domínio
                </Button>
            </div>

            {/* Premium Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-2">
                {/* Total Domains */}
                <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-primary/5 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                    <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                        <Activity className="w-24 h-24 text-primary" />
                    </div>
                    <div className="relative z-10 flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-primary/10 text-primary dark:text-primary rounded-lg shadow-inner">
                                <Activity className="w-4 h-4" />
                            </div>
                            <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Total Monitorados</h3>
                        </div>
                    </div>
                    <div className="relative z-10">
                        <div className="text-2xl font-bold font-heading text-foreground">
                            {stats.total}
                        </div>
                    </div>
                </div>

                {/* Safe Domains */}
                <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-emerald-500/5 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                    <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                        <ShieldCheck className="w-24 h-24 text-emerald-500" />
                    </div>
                    <div className="relative z-10 flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg shadow-inner">
                                <ShieldCheck className="w-4 h-4" />
                            </div>
                            <h3 className="font-heading font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Domínios Seguros</h3>
                        </div>
                    </div>
                    <div className="relative z-10">
                        <div className="text-2xl font-bold font-heading text-emerald-700 dark:text-emerald-400">
                            {stats.safe}
                        </div>
                    </div>
                </div>

                {/* Expiring Soon */}
                <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-amber-500/10 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                    <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                        <AlertTriangle className="w-24 h-24 text-amber-600" />
                    </div>
                    <div className="relative z-10 flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-lg shadow-inner">
                                <AlertTriangle className="w-4 h-4" />
                            </div>
                            <h3 className="font-heading font-semibold text-amber-700/70 dark:text-amber-400/70 uppercase tracking-wider text-[10px]">Vencendo (&lt;30d)</h3>
                        </div>
                    </div>
                    <div className="relative z-10">
                        <div className="text-2xl font-bold font-heading text-amber-600 dark:text-amber-400">
                            {stats.expiring}
                        </div>
                    </div>
                </div>

                {/* Expired */}
                <div className="relative overflow-hidden border border-border/50 shadow-sm bg-linear-to-br from-red-500/10 via-background to-background p-5 rounded-2xl group hover:shadow-md transition-all duration-300">
                    <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform group-hover:scale-110 duration-500">
                        <AlertOctagon className="w-24 h-24 text-red-600" />
                    </div>
                    <div className="relative z-10 flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg shadow-inner">
                                <AlertOctagon className="w-4 h-4" />
                            </div>
                            <h3 className="font-heading font-semibold text-red-700/70 dark:text-red-400/70 uppercase tracking-wider text-[10px]">Já Expirados</h3>
                        </div>
                    </div>
                    <div className="relative z-10">
                        <div className="text-2xl font-bold font-heading text-red-600 dark:text-red-400">
                            {stats.expired}
                        </div>
                    </div>
                </div>
            </div>

            <Card>
                <CardHeader className="pb-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Buscar por URL ou cliente..."
                            className="pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    {filteredDomains.length === 0 ? (
                        <Card className="border-dashed bg-muted/10 border-2 shadow-none mb-0">
                            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                                <div className="bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                                    <Globe className="w-12 h-12 text-primary opacity-80" />
                                </div>
                                <h3 className="font-heading text-xl font-bold text-foreground">
                                    {searchTerm ? "Nenhum domínio encontrado" : "Nenhum domínio rastreado"}
                                </h3>
                                <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
                                    {searchTerm ? "Tente ajustar os termos da sua busca." : "Comece adicionando o primeiro domínio de cliente para que o sistema monitore datas e vencimentos de forma automática."}
                                </p>
                                {!searchTerm && (
                                    <Button className="mt-6 shadow-md" onClick={() => { setEditingDomain(null); setFormOpen(true); }}>
                                        <Plus className="w-4 h-4 mr-2" /> Novo Domínio
                                    </Button>
                                )}
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="border rounded-lg overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Domínio</TableHead>
                                        <TableHead>Cliente</TableHead>
                                        <TableHead>Vencimento</TableHead>
                                        <TableHead>Provedor</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Ações</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredDomains.map(domain => {
                                        const statusInfo = getStatusInfo(domain.expiryDate);
                                        const daysRemaining = calculateDaysRemaining(domain.expiryDate);

                                        return (
                                            <TableRow key={domain.id} className={daysRemaining <= 7 ? "bg-red-500/5 hover:bg-red-500/10" : ""}>
                                                <TableCell className="font-medium">
                                                    <div className="flex items-center gap-2">
                                                        <a
                                                            href={domain.url.startsWith('http') ? domain.url : `https://${domain.url}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="hover:underline flex items-center gap-1 text-primary"
                                                        >
                                                            {domain.url}
                                                            <ExternalLink className="h-3 w-3" />
                                                        </a>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{domain.clientName}</TableCell>
                                                <TableCell>
                                                    <div className="flex flex-col">
                                                        <span>{new Date(domain.expiryDate + 'T12:00:00').toLocaleDateString('pt-BR')}</span>
                                                        <span className={`text-[10px] font-bold ${statusInfo.iconColor}`}>
                                                            {daysRemaining <= 0 ? "EXPIRADO" : `Faltam ${daysRemaining} dias`}
                                                        </span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{domain.provider}</TableCell>
                                                <TableCell>
                                                    <Badge className={`${statusInfo.color} text-white border-transparent`}>
                                                        {statusInfo.label}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-1">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => { setEditingDomain(domain); setFormOpen(true); }}
                                                        >
                                                            <Edit2 className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                                            onClick={() => handleDelete(domain.id)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>

            <DomainForm
                open={formOpen}
                onOpenChange={setFormOpen}
                editing={editingDomain}
            />
        </div>
    );
}
