import { ContractList } from "@/features/contracts/ContractList";
import { ContractUpload } from "@/features/contracts/ContractUpload";
import { FileText } from "lucide-react";

export default function ContractsPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold font-heading flex items-center gap-2">
                        <FileText className="h-8 w-8 text-primary" />
                        Contratos
                    </h1>
                    <p className="text-muted-foreground mt-1">Gerencie chaves de acesso, contratos e documentos.</p>
                </div>
                <ContractUpload />
            </div>

            <ContractList />
        </div>
    );
}
