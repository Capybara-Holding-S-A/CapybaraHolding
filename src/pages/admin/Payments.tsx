import { DollarSign, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PaymentStats } from "@/features/payments/components/PaymentStats"
import { PaymentList } from "@/features/payments/components/PaymentList"
import { PaymentForm } from "@/features/payments/components/PaymentForm"
import { useStore, type Payment } from "@/lib/store"
import { useState } from "react"

export default function PaymentsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPayment, setEditingPayment] = useState<Payment | null>(null);
    const { payments } = useStore();

    const handleEdit = (payment: Payment) => {
        setEditingPayment(payment);
        setIsModalOpen(true);
    };

    const handleNew = () => {
        setEditingPayment(null);
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-heading flex items-center gap-2">
                        <DollarSign className="h-8 w-8 text-primary" />
                        Pagamentos
                    </h1>
                    <p className="text-muted-foreground mt-1">Controle de receitas e previsões.</p>
                </div>
                <Button onClick={handleNew}>
                    <Plus className="h-4 w-4 mr-2" /> Novo Pagamento
                </Button>
            </div>

            <PaymentStats payments={payments} />
            <PaymentList payments={payments} onEdit={handleEdit} />
            <PaymentForm open={isModalOpen} onOpenChange={setIsModalOpen} editing={editingPayment} />
        </div>
    );
}
