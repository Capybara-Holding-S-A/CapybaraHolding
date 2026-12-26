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
import { useStore } from "@/lib/store"
import { useState } from "react"
import { toast } from "sonner"

interface LogFormProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    maintenanceId: string;
}

export function MaintenanceLogForm({ open, onOpenChange, maintenanceId }: LogFormProps) {
    const [hoursUsed, setHoursUsed] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const { addMaintenanceLog } = useStore();

    const handleSubmit = () => {
        if (!hoursUsed || !description || !date) {
            toast.error('Preencha todos os campos.');
            return;
        }

        addMaintenanceLog(maintenanceId, {
            month: date.slice(0, 7),
            hoursUsed: Number(hoursUsed),
            description,
            date,
        });

        toast.success('Horas registradas!');
        setHoursUsed('');
        setDescription('');
        setDate(new Date().toISOString().split('T')[0]);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[400px]">
                <DialogHeader>
                    <DialogTitle>Registrar Horas</DialogTitle>
                    <DialogDescription>
                        Registre as horas de trabalho realizadas neste contrato.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                            <Label>Horas Trabalhadas *</Label>
                            <Input type="number" step="0.5" min="0.5" placeholder="1.5" value={hoursUsed} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setHoursUsed(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Data *</Label>
                            <Input type="date" value={date} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDate(e.target.value)} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>O que foi feito? *</Label>
                        <Input placeholder="Ex: Atualização de banner, correção de layout..." value={description} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDescription(e.target.value)} />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
                    <Button onClick={handleSubmit}>Registrar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
