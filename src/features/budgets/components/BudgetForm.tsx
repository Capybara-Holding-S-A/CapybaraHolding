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
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useStore } from "@/lib/store"
import { useState } from "react"
import { Plus, X } from "lucide-react"
import { toast } from "sonner"

export function BudgetForm({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
    const [clientId, setClientId] = useState('');
    const [title, setTitle] = useState('');
    const [validity, setValidity] = useState('15');
    const [notes, setNotes] = useState('');
    const [items, setItems] = useState([{ desc: '', qtd: 1, value: 0 }]);
    const { clients, budgets, addBudget, projects } = useStore();

    const selectedClient = clients.find(c => c.id === clientId);
    const clientProjects = selectedClient ? projects.filter(p => p.client === selectedClient.name) : [];

    const addItem = () => setItems([...items, { desc: '', qtd: 1, value: 0 }]);
    const removeItem = (index: number) => setItems(items.filter((_, i) => i !== index));

    const updateItem = (index: number, field: string, val: string | number) => {
        const newItems = [...items];
        (newItems[index] as Record<string, string | number>)[field] = val;
        setItems(newItems);
    };

    const total = items.reduce((acc, item) => acc + (item.qtd * item.value), 0);

    const resetForm = () => {
        setClientId('');
        setTitle('');
        setValidity('15');
        setNotes('');
        setItems([{ desc: '', qtd: 1, value: 0 }]);
    };

    const handleSubmit = () => {
        if (!clientId || !title || items.length === 0) {
            toast.error('Preencha os campos obrigatórios e adicione ao menos um item.');
            return;
        }

        const currentYear = new Date().getFullYear();
        const nextNumber = `${String(budgets.length + 1).padStart(3, '0')}/${currentYear}`;

        addBudget({
            number: nextNumber,
            client: selectedClient?.name || '',
            clientId: clientId,
            title,
            date: new Date().toISOString().split('T')[0],
            validity: Number(validity),
            status: 'Aguardando',
            total,
            items: items.filter(i => i.desc.trim()),
            notes
        });

        toast.success('Orçamento criado com sucesso!');
        resetForm();
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[700px] max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Novo Orçamento</DialogTitle>
                    <DialogDescription>
                        Crie um novo orçamento detalhado.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                    {/* Section 1: Client & Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Cliente *</Label>
                            <Select value={clientId} onValueChange={(val) => {
                                setClientId(val);
                                setTitle(''); // Clear project when client changes
                            }}>
                                <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                <SelectContent>
                                    {clients.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Projeto *</Label>
                            <Select value={title} onValueChange={setTitle} disabled={!clientId}>
                                <SelectTrigger>
                                    <SelectValue placeholder={!clientId ? "Selecione um cliente primeiro" : "Selecione o projeto"} />
                                </SelectTrigger>
                                <SelectContent>
                                    {clientProjects.length > 0 ? (
                                        clientProjects.map(p => (
                                            <SelectItem key={p.id} value={`Orçamento - ${p.name}`}>
                                                {p.name}
                                            </SelectItem>
                                        ))
                                    ) : (
                                        <SelectItem value="none" disabled>Nenhum projeto encontrado</SelectItem>
                                    )}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Validade (dias)</Label>
                            <Select value={validity} onValueChange={setValidity}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="7">7 dias</SelectItem>
                                    <SelectItem value="15">15 dias</SelectItem>
                                    <SelectItem value="30">30 dias</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Section 2: Items */}
                    <div className="space-y-4 border-t pt-4">
                        <div className="flex justify-between items-center">
                            <h3 className="text-sm font-medium">Itens do Orçamento</h3>
                            <Button size="sm" variant="outline" onClick={addItem} type="button"><Plus className="h-4 w-4 mr-2" /> Adicionar Item</Button>
                        </div>

                        {items.map((item, index) => (
                            <div key={index} className="flex gap-2 items-end bg-gray-50 p-2 rounded-md">
                                <div className="flex-1 space-y-1">
                                    <Label className="text-xs">Descrição</Label>
                                    <Input value={item.desc} onChange={(e) => updateItem(index, 'desc', e.target.value)} />
                                </div>
                                <div className="w-16 space-y-1">
                                    <Label className="text-xs">Qtd</Label>
                                    <Input type="number" value={item.qtd} onChange={(e) => updateItem(index, 'qtd', Number(e.target.value))} />
                                </div>
                                <div className="w-24 space-y-1">
                                    <Label className="text-xs">V. Unit</Label>
                                    <Input type="number" value={item.value} onChange={(e) => updateItem(index, 'value', Number(e.target.value))} />
                                </div>
                                <div className="w-24 space-y-1 text-right pb-2 font-medium text-sm">
                                    R$ {(item.qtd * item.value).toFixed(2)}
                                </div>
                                <Button variant="ghost" size="icon" className="mb-0.5 text-red-500" onClick={() => removeItem(index)} type="button">
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}

                        <div className="flex justify-end text-lg font-bold">
                            Total: R$ {total.toFixed(2)}
                        </div>
                    </div>

                    {/* Section 3: Conditions */}
                    <div className="space-y-2 border-t pt-4">
                        <Label>Observações / Condições de Pagamento</Label>
                        <Textarea placeholder="Ex: 50% entrada, 50% na entrega..." value={notes} onChange={(e) => setNotes(e.target.value)} />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)} type="button">Cancelar</Button>
                    <Button onClick={handleSubmit}>Gerar Orçamento</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
