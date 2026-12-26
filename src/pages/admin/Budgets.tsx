import { BudgetList } from "@/features/budgets/components/BudgetList"
import { BudgetForm } from "@/features/budgets/components/BudgetForm"
import { Button } from "@/components/ui/button"
import { Plus, FileText } from "lucide-react"
import { useState } from "react"
import { useStore } from "@/lib/store"

export default function BudgetsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { budgets } = useStore();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-heading flex items-center gap-2">
                        <FileText className="h-8 w-8 text-primary" />
                        Orçamentos
                    </h1>
                    <p className="text-muted-foreground mt-1">Crie e gerencie propostas comerciais.</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 gap-2" onClick={() => setIsModalOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Novo Orçamento
                </Button>
            </div>

            <BudgetList budgets={budgets} />

            <BudgetForm open={isModalOpen} onOpenChange={setIsModalOpen} />
        </div>
    );
}
