import { useState } from "react"
import { useStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Eye, EyeOff, KeyRound, Copy, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { encryptString, decryptString } from "@/lib/crypto"

export function ProjectVault({ projectId }: { projectId: string }) {
    const { credentials, addCredential, updateCredential, deleteCredential } = useStore();
    const projectCredentials = credentials.filter(c => c.projectId === projectId);

    const [isFormOpen, setIsFormOpen] = useState(false);


    const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
    const [decryptedPasswords, setDecryptedPasswords] = useState<Record<string, string>>({});

    // Form states
    const [title, setTitle] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [url, setUrl] = useState('');
    const [notes, setNotes] = useState('');
    const [showFormPassword, setShowFormPassword] = useState(false);


    const toggleShowPassword = async (id: string, encryptedValue: string) => {
        if (!showPasswords[id] && !decryptedPasswords[id]) {
            try {
                const decrypted = await decryptString(encryptedValue);
                setDecryptedPasswords(prev => ({ ...prev, [id]: decrypted }));
            } catch {
                toast.error("Erro ao abir cofre.");
            }
        }
        setShowPasswords(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleCopyPassword = async (encryptedValue: string, id: string) => {
        let dec = decryptedPasswords[id];
        if (!dec) {
            dec = await decryptString(encryptedValue);
            setDecryptedPasswords(prev => ({ ...prev, [id]: dec }));
        }
        copyToClipboard(dec, 'Senha');
    };

    const copyToClipboard = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        toast.info(`${label} copiado!`);
    };

    const handleOpenNew = () => {

        setTitle('');
        setUsername('');
        setPassword('');
        setUrl('');
        setNotes('');
        setShowFormPassword(false);
        setIsFormOpen(true);
    };





    const handleSave = async () => {
        if (!title.trim()) {
            toast.error("O título é obrigatório");
            return;
        }

        const data = {
            projectId,
            title,
            username,
            password: password ? await encryptString(password) : undefined,
            url,
            notes,
        };

        addCredential(data);
        toast.success("Credencial salva no cofre!");


        setIsFormOpen(false);
    };

    const handleDelete = (id: string) => {
        if (confirm("Tem certeza que deseja excluir esta credencial?")) {
            deleteCredential(id);
            toast.success("Excluída com sucesso.");
        }
    };

    return (
        <div className="flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/20 rounded-lg border p-4">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 text-primary text-xl font-heading font-semibold">
                    <KeyRound className="w-6 h-6" /> Cofre do Projeto
                </div>
                <Button onClick={handleOpenNew} size="sm" className="gap-2">
                    <Plus className="w-4 h-4" /> Nova Credencial
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4">
                {projectCredentials.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-8 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                        <KeyRound className="w-12 h-12 mb-4 opacity-20" />
                        <p>Nenhuma credencial salva neste projeto.</p>
                        <p className="text-sm">Guarde acessos de FTP, Banco de Dados, Hospedagem, etc.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {projectCredentials.map(cred => {
                            return (
                                <div key={cred.id} className={`bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group relative ${cred.isExpired ? 'grayscale opacity-60 pointer-events-none select-none' : ''}`}>
                                    {cred.isExpired && (
                                        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                                            <div className="border-4 border-red-500/50 text-red-500/50 px-4 py-1 rounded-sm font-bold text-3xl rotate-12 tracking-widest uppercase">
                                                Expirado
                                            </div>
                                        </div>
                                    )}

                                    <div className="bg-muted/50 px-4 py-3 border-b flex justify-between items-center">
                                        <h3 className="font-semibold text-sm truncate pr-2">{cred.title}</h3>
                                        <div className="flex gap-2 relative z-20">
                                            {!cred.isExpired && (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="h-7 text-[10px] uppercase tracking-wider px-2 gap-1 border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100 hover:text-orange-800 dark:bg-orange-950/30 dark:border-orange-900/50 dark:text-orange-400 pointer-events-auto"
                                                    onClick={() => {
                                                        if (confirm("Marcar esta senha como expirada? Esta ação não pode ser desfeita.")) {
                                                            updateCredential(cred.id, { isExpired: true });
                                                            toast.warning("Senha marcada como expirada.");
                                                        }
                                                    }}
                                                >
                                                    <KeyRound className="w-3 h-3" /> Informar senha expirada
                                                </Button>
                                            )}
                                            <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive pointer-events-auto" onClick={() => handleDelete(cred.id)}>
                                                <Trash2 className="w-3 h-3" />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="p-4 space-y-3 text-sm">
                                        {cred.url && (
                                            <div>
                                                <span className="text-muted-foreground text-xs block mb-1">URL / Acesso</span>
                                                <a href={cred.url.startsWith('http') ? cred.url : `https://${cred.url}`} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline break-all">
                                                    {cred.url}
                                                </a>
                                            </div>
                                        )}
                                        {cred.username && (
                                            <div>
                                                <span className="text-muted-foreground text-xs block mb-1">Usuário</span>
                                                <div className="flex items-center justify-between bg-muted/30 p-2 rounded-md font-mono text-xs">
                                                    <span className="truncate pr-2">{cred.username}</span>
                                                    <Button variant="ghost" size="icon" className="h-5 w-5 shrink-0 pointer-events-auto" onClick={() => copyToClipboard(cred.username!, 'Usuário')}>
                                                        <Copy className="h-3 w-3" />
                                                    </Button>

                                                </div>
                                            </div>
                                        )}
                                        {cred.password && (
                                            <div>
                                                <span className="text-muted-foreground text-xs block mb-1">Senha</span>
                                                <div className="flex items-center justify-between bg-muted/30 p-2 rounded-md font-mono text-xs">
                                                    <span className="truncate pr-2 select-none tracking-wider">
                                                        {showPasswords[cred.id] ? (decryptedPasswords[cred.id] || '••••••••••••') : '••••••••••••'}
                                                    </span>
                                                    <div className="flex gap-1 shrink-0 relative z-20">
                                                        <Button variant="ghost" size="icon" className="h-5 w-5 pointer-events-auto" onClick={() => toggleShowPassword(cred.id, cred.password!)}>
                                                            {showPasswords[cred.id] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                                        </Button>
                                                        <Button variant="ghost" size="icon" className="h-5 w-5 pointer-events-auto" onClick={() => handleCopyPassword(cred.password!, cred.id)}>
                                                            <Copy className="h-3 w-3" />
                                                        </Button>
                                                    </div>

                                                </div>
                                            </div>
                                        )}
                                        {cred.notes && (
                                            <div>
                                                <span className="text-muted-foreground text-xs block mb-1">Anotações</span>
                                                <p className="text-xs text-muted-foreground wrap-break-word">{cred.notes}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Nova Credencial</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label>Título (Ex: Painel Vercel) *</Label>
                            <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="Painel HostGator" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Usuário / Email</Label>
                                <Input value={username} onChange={e => setUsername(e.target.value)} placeholder="admin" />
                            </div>
                            <div className="space-y-2">
                                <Label>Senha</Label>
                                <div className="relative">
                                    <Input
                                        type={showFormPassword ? "text" : "password"}
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        placeholder="••••••"
                                        className="pr-10"
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-muted-foreground"
                                        onClick={() => setShowFormPassword(!showFormPassword)}
                                    >
                                        {showFormPassword ? (
                                            <EyeOff className="h-4 w-4" aria-hidden="true" />
                                        ) : (
                                            <Eye className="h-4 w-4" aria-hidden="true" />
                                        )}
                                    </Button>
                                </div>
                            </div>

                        </div>
                        <div className="space-y-2">
                            <Label>URL de Acesso</Label>
                            <Input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://painel.site.com.br" />
                        </div>
                        <div className="space-y-2">
                            <Label>Anotações</Label>
                            <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Porta 22, chave .pem, etc..." />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsFormOpen(false)}>Cancelar</Button>
                        <Button onClick={handleSave}>Salvar</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
