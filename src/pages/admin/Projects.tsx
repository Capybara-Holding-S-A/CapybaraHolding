import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Plus, FolderKanban } from "lucide-react"
import { ProjectCard } from "@/features/projects/components/ProjectCard"
import { useState } from "react"
import { ProjectForm } from "@/features/projects/components/ProjectForm"
import { useStore, type Project } from "@/lib/store"
import { toast } from "sonner"

export default function ProjectsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const { projects, deleteProject } = useStore();

    const filterProjects = (status: string) => {
        if (status === 'todos') return projects;
        if (status === 'em_andamento') return projects.filter(p => p.status === 'Em Desenvolvimento' || p.status === 'Aguardando Aprovação');
        if (status === 'concluidos') return projects.filter(p => p.status === 'Concluído');
        if (status === 'cancelados') return projects.filter(p => p.status === 'Cancelado');
        return projects;
    };

    const tabs = [
        { value: 'todos', label: 'Todos' },
        { value: 'em_andamento', label: 'Em Andamento' },
        { value: 'concluidos', label: 'Concluídos' },
        { value: 'cancelados', label: 'Cancelados' },
    ];

    const handleEdit = (project: Project) => {
        setEditingProject(project);
        setIsModalOpen(true);
    };

    const handleNewProject = () => {
        setEditingProject(null);
        setIsModalOpen(true);
    };

    const confirmDelete = () => {
        if (deleteId !== null) {
            deleteProject(deleteId);
            toast.success('Projeto excluído.');
            setDeleteId(null);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-heading flex items-center gap-2">
                        <FolderKanban className="h-8 w-8 text-primary" />
                        Projetos
                    </h1>
                    <p className="text-muted-foreground mt-1">Gerencie seus projetos e acompanhe o progresso.</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 gap-2" onClick={handleNewProject}>
                    <Plus className="h-4 w-4" />
                    Novo Projeto
                </Button>
            </div>

            <Tabs defaultValue="todos" className="w-full">
                <TabsList className="mb-4">
                    {tabs.map(tab => (
                        <TabsTrigger key={tab.value} value={tab.value}>{tab.label}</TabsTrigger>
                    ))}
                </TabsList>

                {tabs.map(tab => (
                    <TabsContent key={tab.value} value={tab.value}>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filterProjects(tab.value).map(project => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                    onEdit={handleEdit}
                                    onDelete={(id) => setDeleteId(id)}
                                />
                            ))}
                            {filterProjects(tab.value).length === 0 && (
                                <div className="col-span-full text-center py-12 text-muted-foreground">
                                    Nenhum projeto encontrado nesta categoria.
                                </div>
                            )}
                        </div>
                    </TabsContent>
                ))}
            </Tabs>

            <ProjectForm open={isModalOpen} onOpenChange={setIsModalOpen} editing={editingProject} />

            {/* Delete Confirmation */}
            <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Excluir Projeto</DialogTitle>
                        <DialogDescription>Tem certeza que deseja excluir este projeto? Esta ação não pode ser desfeita.</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteId(null)}>Cancelar</Button>
                        <Button variant="destructive" onClick={confirmDelete}>Excluir</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
