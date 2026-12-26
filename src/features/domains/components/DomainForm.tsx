import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useStore, type Domain } from "@/lib/store"
import { useState, useEffect } from "react"
import { toast } from "sonner"

interface DomainFormProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editing: Domain | null;
}

export function DomainForm({ open, onOpenChange, editing }: DomainFormProps) {
    const { clients, addDomain, updateDomain } = useStore();

    const [url, setUrl] = useState("");
    const [clientId, setClientId] = useState<string>("");
    const [expiryDate, setExpiryDate] = useState("");
    const [provider, setProvider] = useState("");
    const [notes, setNotes] = useState("");

    useEffect(() => {
        if (editing) {
            setUrl(editing.url);
            setClientId(editing.clientId);
            setExpiryDate(editing.expiryDate);
            setProvider(editing.provider);
            setNotes(editing.notes || "");
        } else {
            setUrl("");
            setClientId(clients[0]?.id || "");
            setExpiryDate("");
            setProvider("");
            setNotes("");
        }
    }, [editing, open, clients]);

    const handleSave = () => {
        if (!url || !expiryDate || !clientId) {
            toast.error("Por favor, preencha URL, Cliente e Data de Vencimento.");
            return;
        }

        const client = clients.find(c => c.id === clientId);
        if (!client) {
            toast.error("Cliente inválido.");
            return;
        }

        const data: Omit<Domain, 'id'> = {
            url,
            clientId: clientId,
            clientName: client.name,
            expiryDate,
            provider,
            status: 'Ativo',
            notes,
        };

        if (editing) {
            updateDomain(editing.id, data);
            toast.success("Domínio atualizado com sucesso!");
        } else {
            addDomain(data);
            toast.success("Domínio cadastrado com sucesso!");
        }

        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{editing ? 'Editar Domínio' : 'Novo Domínio'}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="url">URL do Domínio</Label>
                        <Input
                            id="url"
                            placeholder="exemplo.com.br"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="client">Cliente</Label>
                        <select
                            id="client"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            value={clientId}
                            onChange={(e) => setClientId(e.target.value)}
                        >
                            <option value="">Selecione um cliente</option>
                            {clients.map(client => (
                                <option key={client.id} value={client.id}>{client.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="expiry">Data de Vencimento</Label>
                            <Input
                                id="expiry"
                                type="date"
                                value={expiryDate}
                                onChange={(e) => setExpiryDate(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="provider">Provedor</Label>
                            <Input
                                id="provider"
                                placeholder="ex: Registro.br"
                                value={provider}
                                onChange={(e) => setProvider(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="notes">Observações</Label>
                        <Textarea
                            id="notes"
                            placeholder="Alguma nota importante sobre este domínio..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
                    <Button onClick={handleSave}>Salvar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
