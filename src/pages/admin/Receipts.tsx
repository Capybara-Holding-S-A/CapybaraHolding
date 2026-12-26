import { ReceiptList } from "@/features/receipts/components/ReceiptList"
import { ReceiptForm } from "@/features/receipts/components/ReceiptForm"
import { Button } from "@/components/ui/button"
import { Plus, Receipt } from "lucide-react"
import { useState } from "react"
import { useStore } from "@/lib/store"

export default function ReceiptsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { receipts } = useStore();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-heading flex items-center gap-2">
                        <Receipt className="h-8 w-8 text-primary" />
                        Recibos
                    </h1>
                    <p className="text-muted-foreground mt-1">Gere recibos profissionais.</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 gap-2" onClick={() => setIsModalOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Novo Recibo
                </Button>
            </div>

            <ReceiptList receipts={receipts} />

            <ReceiptForm open={isModalOpen} onOpenChange={setIsModalOpen} />
        </div>
    );
}
