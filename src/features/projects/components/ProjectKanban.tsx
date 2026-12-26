import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useStore } from "@/lib/store";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ProjectKanbanProps {
    projectId: string;
}

export function ProjectKanban({ projectId }: ProjectKanbanProps) {
    const { tasks, projects, addTask, updateTask, deleteTask } = useStore();
    const [newTaskTitle, setNewTaskTitle] = useState("");
    const [newTaskPriority, setNewTaskPriority] = useState<"Low" | "Medium" | "High">("Medium");
    const [isVersion, setIsVersion] = useState(false);

    const projectTasks = (tasks || []).filter(t => t.projectId === projectId);
    const project = projects?.find(p => p.id === projectId);
    const isAppMobile = project?.type === 'App Mobile' || project?.type === 'Mobile' || project?.type?.toLowerCase().includes('app');

    const columns = [
        { id: "Todo", label: "A Fazer", icon: Circle, color: "text-slate-500" },
        { id: "In Progress", label: "Em Progresso", icon: Clock, color: "text-blue-500" },
        { id: "Done", label: "Concluído", icon: CheckCircle2, color: "text-emerald-500" },
    ] as const;

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        addTask({
            projectId,
            title: newTaskTitle,
            status: "Plan",
            priority: newTaskPriority,
            tags: isVersion ? ["versionamento"] : [],
        });

        setNewTaskTitle("");
        setIsVersion(false);
        toast.success("Tarefa adicionada!");
    };

    const moveTask = (taskId: string, currentStatus: string, direction: 'next' | 'prev') => {
        const statusOrder = ["Plan", "In Progress", "Done"];
        const currentIndex = statusOrder.indexOf(currentStatus);
        const newIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;

        if (newIndex >= 0 && newIndex < statusOrder.length) {
            const task = tasks.find(t => t.id === taskId);
            updateTask(taskId, { ...task, status: statusOrder[newIndex] as any });
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'High': return 'text-red-500 bg-red-50 border-red-200';
            case 'Medium': return 'text-orange-500 bg-orange-50 border-orange-200';
            case 'Low': return 'text-slate-500 bg-slate-50 border-slate-200';
            default: return 'text-slate-500';
        }
    };

    return (
        <div className="flex flex-col h-full space-y-4 min-h-0">
            <form onSubmit={handleAddTask} className="flex gap-2 items-end shrink-0">
                <div className="grid gap-2 flex-1">
                    <Label htmlFor="task">Nova Tarefa</Label>
                    <Input
                        id="task"
                        placeholder="Descreva a tarefa..."
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                    />
                </div>
                <div className="grid gap-2 w-[120px]">
                    <Label>Prioridade</Label>
                    <Select value={newTaskPriority} onValueChange={(v: any) => setNewTaskPriority(v)}>
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Low">Baixa</SelectItem>
                            <SelectItem value="Medium">Média</SelectItem>
                            <SelectItem value="High">Alta</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                {isAppMobile && (
                    <div className="flex flex-col gap-2 justify-center pb-2">
                        <Label htmlFor="versionamento" className="text-[10px]">Versão App?</Label>
                        <Switch id="versionamento" checked={isVersion} onCheckedChange={setIsVersion} />
                    </div>
                )}
                <Button type="submit">
                    <Plus className="h-4 w-4" />
                </Button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 min-h-0 pb-2">
                {columns.map(col => (
                    <div key={col.id} className="flex flex-col gap-2 rounded-lg bg-muted/50 p-2 h-full min-h-0">
                        <div className="flex items-center gap-2 p-2 font-semibold text-sm">
                            <col.icon className={`h-4 w-4 ${col.color}`} />
                            {col.label}
                            <span className="ml-auto text-xs text-muted-foreground bg-background px-2 py-0.5 rounded-full border">
                                {projectTasks.filter(t => t.status === col.id).length}
                            </span>
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-2 p-1">
                            {projectTasks.filter(t => t.status === col.id).map(task => (
                                <Card key={task.id} className="shadow-sm hover:shadow-md transition-shadow bg-background">
                                    <CardContent className="p-3 space-y-2">
                                        <div className="flex justify-between items-start gap-2">
                                            <span className="text-sm font-medium leading-tight">{task.title}</span>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-6 w-6 text-muted-foreground hover:text-destructive -mr-2 -mt-2"
                                                onClick={() => deleteTask(task.id)}
                                            >
                                                <Trash2 className="h-3 w-3" />
                                            </Button>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1">
                                                <Badge variant="outline" className={`text-[10px] px-1 py-0 h-5 border ${getPriorityColor(task.priority)}`}>
                                                    {task.priority === 'High' ? 'Alta' : task.priority === 'Medium' ? 'Média' : 'Baixa'}
                                                </Badge>
                                                {task.tags?.includes('versionamento') && (
                                                    <Badge variant="secondary" className="text-[10px] px-1 py-0 h-5 bg-purple-100 text-purple-700 hover:bg-purple-200">
                                                        Versão
                                                    </Badge>
                                                )}
                                            </div>

                                            <div className="flex gap-1">
                                                {col.id !== 'Todo' && (
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-6 w-6"
                                                        onClick={() => moveTask(task.id, task.status, 'prev')}
                                                        title="Voltar"
                                                    >
                                                        <ArrowLeft className="h-3 w-3" />
                                                    </Button>
                                                )}
                                                {col.id !== 'Done' && (
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-6 w-6"
                                                        onClick={() => moveTask(task.id, task.status, 'next')}
                                                        title="Avançar"
                                                    >
                                                        <ArrowRight className="h-3 w-3" />
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
