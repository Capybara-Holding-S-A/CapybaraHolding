import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useStore } from "@/lib/store";
import { Sparkles, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function UpsellOpportunities() {
    const { clients, projects } = useStore();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upsellLeads = clients.filter(client => {
        if (client.status !== 'Ativo') return false;

        const clientProjects = projects.filter(p => p.client === client.name);

        // Exclude if there's any ongoing project
        const hasOngoing = clientProjects.some(p => p.status === 'Em Desenvolvimento' || p.status === 'Aguardando Aprovação');
        if (hasOngoing) return false;

        // Get completed projects
        const completedProjects = clientProjects.filter(p => p.status === 'Concluído' || p.status === 'Entregue');
        if (completedProjects.length === 0) return false;

        // Find the most recently completed project
        const latestProject = completedProjects.sort((a, b) => {
            const dateA = new Date(a.deadline + 'T12:00:00').getTime();
            const dateB = new Date(b.deadline + 'T12:00:00').getTime();
            return dateB - dateA;
        })[0];

        const deadline = new Date(latestProject.deadline + 'T12:00:00');
        const diffTime = today.getTime() - deadline.getTime();
        const diffMonths = diffTime / (1000 * 60 * 60 * 24 * 30.44); // Approx months

        // It's a lead if the last project was completed more than 3 months ago
        return diffMonths >= 3;
    }).map(client => {
        const clientProjects = projects.filter(p => p.client === client.name && (p.status === 'Concluído' || p.status === 'Entregue'));
        const latestProject = clientProjects.sort((a, b) => new Date(b.deadline + 'T12:00:00').getTime() - new Date(a.deadline + 'T12:00:00').getTime())[0];

        const deadline = new Date(latestProject.deadline + 'T12:00:00');
        const monthsAgo = Math.floor((today.getTime() - deadline.getTime()) / (1000 * 60 * 60 * 24 * 30.44));

        return {
            ...client,
            monthsAgo,
            lastProject: latestProject.name
        };
    }).sort((a, b) => b.monthsAgo - a.monthsAgo);

    if (upsellLeads.length === 0) return null;

    const handleWhatsApp = (phone: string, clientName: string) => {
        const cleanPhone = phone.replace(/\D/g, '');
        if (!cleanPhone) return;
        const msg = encodeURIComponent(`Olá, tudo bem? Aqui é do estúdio. Faz um tempo desde que entregamos o ${clientName}... Como estão as coisas por aí? Estava pensando em algumas melhorias pra vocês!`);
        window.open(`https://wa.me/55${cleanPhone}?text=${msg}`, '_blank');
    };

    return (
        <Card className="border-purple-200 dark:border-purple-900/50 bg-linear-to-br from-purple-50/50 to-white dark:from-purple-950/20 dark:to-background shadow-sm mb-6 overflow-hidden">
            <CardHeader className="pb-3 border-b border-purple-100/50 dark:border-purple-900/50 bg-purple-50/30 dark:bg-purple-950/20">
                <CardTitle className="text-base flex items-center gap-2 text-purple-700 dark:text-purple-400">
                    <div className="bg-purple-100 dark:bg-purple-900/40 p-1.5 rounded-md">
                        <Sparkles className="h-4 w-4" />
                    </div>
                    Oportunidades de Upsell ({upsellLeads.length})
                </CardTitle>
                <CardDescription className="text-purple-600/80 dark:text-purple-400/80">
                    Clientes antigos prontos para uma nova oferta de serviço.
                </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-purple-100 dark:divide-purple-900/30">
                    {upsellLeads.slice(0, 3).map(lead => (
                        <div key={lead.id} className="p-5 flex flex-col justify-between space-y-4 hover:bg-purple-50/40 dark:hover:bg-purple-950/30 transition-colors">
                            <div>
                                <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">{lead.name}</h4>
                                <p className="text-xs text-muted-foreground mt-1.5 line-clamp-1">
                                    Último projeto: <span className="font-medium">{lead.lastProject}</span>
                                </p>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <span className="text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-100/80 dark:bg-purple-900/40 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-800/50">
                                    Há {lead.monthsAgo} meses
                                </span>

                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 text-emerald-600 border-emerald-200 hover:text-emerald-700 hover:bg-emerald-50 hover:border-emerald-300 dark:border-emerald-900/50 dark:text-emerald-400 dark:hover:bg-emerald-950 dark:hover:text-emerald-300 gap-1.5 shadow-sm"
                                    onClick={() => handleWhatsApp(lead.phone, lead.name)}
                                >
                                    <MessageCircle className="h-3.5 w-3.5" />
                                    Contato
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
                {upsellLeads.length > 3 && (
                    <div className="p-3 text-center border-t border-purple-100 dark:border-purple-900/30 bg-purple-50/20 dark:bg-purple-950/10">
                        <span className="text-xs text-purple-600 dark:text-purple-400 font-medium flex items-center justify-center gap-1 cursor-pointer hover:underline">
                            Ver todos os {upsellLeads.length} leads na central <ArrowRight className="h-3 w-3" />
                        </span>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
