import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { supabase } from "@/lib/supabase"
import { useStore } from "@/lib/store"
import { toast } from "sonner"
import { Eye, EyeOff, KeyRound, ShieldCheck } from "lucide-react"

interface ClientAccessDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    clientId: string;
    clientName: string;
    clientEmail: string;
}

export function ClientAccessDialog({ open, onOpenChange, clientId, clientName, clientEmail }: ClientAccessDialogProps) {
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [showPwd, setShowPwd] = useState(false);
    const [loading, setLoading] = useState(false);
    const { updateClient } = useStore();

    const handleCreate = async () => {
        if (!clientEmail) {
            toast.error('Este cliente não tem email cadastrado.');
            return;
        }
        if (password.length < 6) {
            toast.error('Senha deve ter pelo menos 6 caracteres.');
            return;
        }
        if (password !== confirm) {
            toast.error('As senhas não coincidem.');
            return;
        }

        setLoading(true);
        try {
            const storeClient = useStore.getState().clients.find(c => c.id === clientId);
            
            const { data, error } = await supabase.functions.invoke('create-client-auth', {
                body: { email: clientEmail, name: clientName, password, clientId, userId: storeClient?.supabaseId }
            });

            if (error || data?.error) {
                toast.error(`Erro: ${data?.error || error?.message}`);
                return;
            }

            // ✅ Save the auth UUID as supabaseId in the store
            // This enables future project/payment inserts to use the correct UUID as client_id
            if (data?.userId) {
                updateClient(clientId, { supabaseId: data.userId } as any);
                console.log(`📌 supabaseId saved for client ${clientId}: ${data.userId}`);
            }

            const message = data?.updated
                ? `✅ Senha de acesso atualizada para ${clientEmail}`
                : `✅ Acesso criado! ${clientEmail} já pode entrar na Área do Cliente`;

            toast.success(message);
            setPassword('');
            setConfirm('');
            onOpenChange(false);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[420px] bg-card">
                <DialogHeader>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                            <KeyRound className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <DialogTitle>Definir Acesso do Cliente</DialogTitle>
                            <DialogDescription className="text-xs mt-0.5">
                                {clientName} · {clientEmail}
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <div className="space-y-4 py-2">
                    <div className="rounded-lg bg-primary/5 border border-primary/20 p-3 flex gap-2 items-start">
                        <ShieldCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            Defina uma senha temporária. O cliente usa <strong>{clientEmail}</strong> + esta senha para entrar, e pode trocá-la depois na área dele.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <Label>Senha Temporária</Label>
                        <div className="relative">
                            <Input
                                type={showPwd ? 'text' : 'password'}
                                placeholder="Mínimo 6 caracteres"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="pr-10"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPwd(!showPwd)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Confirmar Senha</Label>
                        <Input
                            type={showPwd ? 'text' : 'password'}
                            placeholder="Repita a senha"
                            value={confirm}
                            onChange={e => setConfirm(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleCreate()}
                        />
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
                    <Button onClick={handleCreate} disabled={loading} className="gap-2">
                        <KeyRound className="w-4 h-4" />
                        {loading ? 'Criando...' : 'Definir Acesso'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
