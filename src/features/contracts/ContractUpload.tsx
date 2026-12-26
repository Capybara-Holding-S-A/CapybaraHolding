import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useStore } from "@/lib/store"
import { Upload, FileText, Loader2 } from "lucide-react"
import { useState, useRef } from "react"
import { toast } from "sonner"

export function ContractUpload() {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Form State
    const [clientId, setClientId] = useState<string>('');
    const [projectId, setProjectId] = useState<string>('');
    const [title, setTitle] = useState('');
    const [notes, setNotes] = useState('');
    const [file, setFile] = useState<File | null>(null);

    const { clients, projects, addContract } = useStore();

    const safeProjects = projects || [];
    const clientProjects = safeProjects.filter(p => p.clientId === clientId);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (!selectedFile) return;

        if (selectedFile.type !== 'application/pdf') {
            toast.error('Apenas arquivos PDF são permitidos.');
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) { // 5MB
            toast.error('O arquivo deve ter no máximo 5MB.');
            return;
        }

        setFile(selectedFile);
    };

    const handleUpload = async () => {
        if (!clientId || !title || !file) {
            toast.error('Preencha os campos obrigatórios e selecione um arquivo.');
            return;
        }

        setLoading(true);

        try {
            // Convert to Base64
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                const base64 = reader.result as string;
                const client = clients.find(c => c.id === clientId);
                const project = projects.find(p => p.id === projectId);

                addContract({
                    clientId: clientId,
                    clientName: client?.name || 'Desconhecido',
                    projectId: projectId ? projectId : undefined,
                    projectName: project?.name,
                    title,
                    fileName: file.name,
                    fileBase64: base64,
                    uploadDate: new Date().toISOString(),
                    notes
                });

                toast.success('Contrato salvo com sucesso!');
                setOpen(false);
                resetForm();
            };
            reader.onerror = () => {
                toast.error('Erro ao ler o arquivo.');
            };
        } catch (error) {
            toast.error('Erro ao salvar contrato.');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setClientId('');
        setProjectId('');
        setTitle('');
        setNotes('');
        setFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleClientChange = (value: string) => {
        setClientId(value);
        setProjectId(''); // Reset project when client changes
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="gap-2">
                    <Upload className="h-4 w-4" />
                    Novo Contrato
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Upload de Contrato</DialogTitle>
                    <DialogDescription>
                        Armazene contratos assinados (PDF até 5MB).
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label>Cliente *</Label>
                        <Select value={clientId} onValueChange={handleClientChange}>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione o cliente" />
                            </SelectTrigger>
                            <SelectContent>
                                {clients.map(client => (
                                    <SelectItem key={client.id} value={client.id}>
                                        {client.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>Projeto (Opcional)</Label>
                        <Select value={projectId} onValueChange={setProjectId} disabled={!clientId}>
                            <SelectTrigger>
                                <SelectValue placeholder={!clientId ? "Selecione um cliente primeiro" : "Selecione o projeto"} />
                            </SelectTrigger>
                            <SelectContent>
                                {clientProjects.length > 0 ? (
                                    clientProjects.map(p => (
                                        <SelectItem key={p.id} value={p.id}>
                                            {p.name}
                                        </SelectItem>
                                    ))
                                ) : (
                                    <SelectItem value="none" disabled>Nenhum projeto encontrado</SelectItem>
                                )}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>Título do Documento *</Label>
                        <Input
                            placeholder="Ex: Contrato de Desenvolvimento Web"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Arquivo PDF *</Label>
                        <div
                            className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors max-w-full overflow-hidden"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            {file ? (
                                <div className="text-center w-full">
                                    <FileText className="h-8 w-8 text-primary mx-auto mb-2" />
                                    <p className="text-sm font-medium w-full break-all line-clamp-2" title={file.name}>{file.name}</p>
                                    <p className="text-xs text-muted-foreground mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                            ) : (
                                <div className="text-center">
                                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                                    <p className="text-sm text-muted-foreground">Clique para selecionar o PDF</p>
                                    <p className="text-xs text-muted-foreground mt-1">Máx. 5MB</p>
                                </div>
                            )}
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="application/pdf"
                                className="hidden"
                                onChange={handleFileChange}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Observações</Label>
                        <Textarea
                            placeholder="Notas adicionais..."
                            value={notes}
                            onChange={e => setNotes(e.target.value)}
                        />
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
                    <Button onClick={handleUpload} disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Salvar Contrato
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
