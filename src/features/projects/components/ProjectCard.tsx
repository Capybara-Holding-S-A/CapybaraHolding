import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Calendar, User, Edit2, Trash2, Github, Globe, KanbanSquare, KeyRound } from "lucide-react"
import { useStore, type Project } from "@/lib/store"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ProjectKanban } from "./ProjectKanban"
import { ProjectVault } from "./ProjectVault"
import { ProjectMaintenance } from "./ProjectMaintenance"
import { Settings2 } from "lucide-react"

export function ProjectCard({ project, onEdit, onDelete }: { project: Project; onEdit: (p: Project) => void; onDelete: (id: string) => void }) {
    const { payments } = useStore();
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Em Desenvolvimento': return 'bg-blue-500 hover:bg-blue-600';
            case 'Concluído': return 'bg-emerald-500 hover:bg-emerald-600';
            case 'Aguardando Aprovação': return 'bg-orange-500 hover:bg-orange-600';
            case 'Cancelado': return 'bg-red-500 hover:bg-red-600';
            default: return 'bg-slate-500';
        }
    };

    const projectPayments = payments.filter(p => p.project === project.name);
    const totalPaid = projectPayments.filter(p => p.status === 'Pago').reduce((acc, c) => acc + c.value, 0);
    const totalPending = Math.max(0, project.value - totalPaid);
    const percentPaid = project.value > 0 ? Math.round((totalPaid / project.value) * 100) : 0;

    return (
        <Card className="flex flex-col h-full hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg font-heading">{project.name}</CardTitle>
                        <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <User className="w-3 h-3 mr-1" />
                            {project.client}
                        </div>
                    </div>
                    <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(project)}>
                            <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onDelete(project.id)}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="flex-1 pb-3">
                <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline">{project.type}</Badge>
                    <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Valor Total:</span>
                        <span className="font-bold text-primary">R$ {project.value.toLocaleString('pt-BR')}</span>
                    </div>

                    <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Progresso do Projeto</span>
                            <span>{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                    </div>

                    <div className="pt-2 border-t border-dashed space-y-2">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-muted-foreground font-medium">Financeiro</span>
                            <span className={`font-semibold ${percentPaid >= 100 ? 'text-emerald-600' : 'text-blue-600'}`}>
                                {percentPaid}% Quitado
                            </span>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Recebido: <span className="text-emerald-600 font-medium">R$ {totalPaid.toLocaleString('pt-BR')}</span></span>
                            <span>Falta: <span className="text-orange-600 font-medium">R$ {totalPending.toLocaleString('pt-BR')}</span></span>
                        </div>
                        <Progress
                            value={percentPaid}
                            className="h-1.5 bg-blue-100 dark:bg-blue-950/30"
                        />
                    </div>

                    <div className="flex items-center text-xs text-muted-foreground gap-1">
                        <Calendar className="w-3 h-3" />
                        Entrega: {new Date(project.deadline + 'T12:00:00').toLocaleDateString('pt-BR')}
                    </div>
                </div>
            </CardContent>

            <CardFooter className="pt-3 border-t flex justify-between items-center">
                <div className="flex gap-2">
                    {project.repoLink && (
                        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                            <a href={`https://${project.repoLink}`} target="_blank" rel="noreferrer"><Github className="w-4 h-4" /></a>
                        </Button>
                    )}
                    {project.siteLink && (
                        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                            <a href={`https://${project.siteLink}`} target="_blank" rel="noreferrer"><Globe className="w-4 h-4" /></a>
                        </Button>
                    )}
                </div>

                <div className="flex gap-2">
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-2">
                                <KanbanSquare className="h-4 w-4" />
                                Tarefas
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-5xl h-[90vh] flex flex-col p-4 sm:p-6">
                            <DialogHeader className="shrink-0">
                                <DialogTitle>Quadro de Tarefas: {project.name}</DialogTitle>
                                <DialogDescription>Gerencie as atividades deste projeto.</DialogDescription>
                            </DialogHeader>
                            <div className="flex-1 min-h-0 mt-2">
                                <ProjectKanban projectId={project.id} />
                            </div>
                        </DialogContent>
                    </Dialog>

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-2 text-primary hover:text-primary">
                                <KeyRound className="h-4 w-4" />
                                Cofre
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl h-[80vh]">
                            <DialogHeader>
                                <DialogTitle>Cofre de Credenciais: {project.name}</DialogTitle>
                                <DialogDescription>Guarde senhas e acessos com segurança local.</DialogDescription>
                            </DialogHeader>
                            <ProjectVault projectId={project.id} />
                        </DialogContent>
                    </Dialog>

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-2 text-amber-600 hover:text-amber-700 border-amber-200 hover:bg-amber-50 dark:hover:bg-amber-950/30">
                                <Settings2 className="h-4 w-4" />
                                <span className="hidden sm:inline">Manutenções</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl h-[80vh]">
                            <DialogHeader>
                                <DialogTitle>Assinaturas e Manutenções: {project.client}</DialogTitle>
                                <DialogDescription>Acompanhamento de faturas mensais e histórico de manutenções atreladas ao cliente.</DialogDescription>
                            </DialogHeader>
                            <ProjectMaintenance clientId={project.clientId} />
                        </DialogContent>
                    </Dialog>
                </div>
            </CardFooter>
        </Card>
    );
}
