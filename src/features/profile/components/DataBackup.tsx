import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Upload, AlertTriangle } from "lucide-react"
import { toast } from "sonner"
import { useRef } from "react"

export function DataBackup() {
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleBackup = () => {
        const data = localStorage.getItem('freelancer-app-storage')
        if (!data) {
            toast.error("Nenhum dado encontrado para backup.")
            return
        }
        const blob = new Blob([data], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `backup-freelancer-${new Date().toISOString().split('T')[0]}.json`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        toast.success("Backup baixado com sucesso!")
    }

    const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        const reader = new FileReader()
        reader.onload = (event) => {
            try {
                const content = event.target?.result as string
                const parsed = JSON.parse(content)
                // Simple validation
                if (!parsed.state) {
                    throw new Error("Arquivo de backup inválido: Estado não encontrado.")
                }

                // Handle legacy backups or missing version
                let version = typeof parsed.version === 'number' ? parsed.version : 0
                let state = parsed.state

                // Migration: v0/v1 -> v2 (Add tasks)
                if (version < 2) {
                    state = {
                        ...state,
                        tasks: state.tasks || [],
                    }
                    version = 2
                }

                const newContent = JSON.stringify({ state, version })

                // Confirm action
                if (window.confirm("ATENÇÃO: Isso irá substituir TODOS os seus dados atuais pelos do backup. Deseja continuar?")) {
                    localStorage.setItem('freelancer-app-storage', newContent)
                    toast.success("Dados restaurados! Recarregando sistema...")
                    setTimeout(() => window.location.reload(), 1500)
                }
            } catch (err) {
                toast.error("Erro ao ler arquivo de backup. Verifique se é um JSON válido.")
                console.error(err)
            }
        }
        reader.readAsText(file)
        // Reset input
        if (fileInputRef.current) fileInputRef.current.value = ''
    }

    return (
        <Card className="border-orange-200 bg-orange-50/30 dark:bg-orange-950/10">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                    Backup & Restauração
                </CardTitle>
                <CardDescription>
                    Salve seus dados localmente ou recupere um backup anterior.
                    Isso garante que você nunca perca nada, mesmo limpando o navegador.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 sm:flex-row">
                <Button className="flex-1 gap-2" onClick={handleBackup} variant="outline">
                    <Download className="h-4 w-4" /> Baixar Backup (JSON)
                </Button>

                <div className="flex-1">
                    <input
                        type="file"
                        accept=".json"
                        ref={fileInputRef}
                        className="hidden"
                        onChange={handleRestore}
                    />
                    <Button
                        className="w-full gap-2 bg-orange-100 text-orange-900 override:hover:bg-orange-200 border-orange-200 dark:bg-orange-900 dark:text-orange-100 hover:bg-orange-200 dark:hover:bg-orange-800"
                        variant="outline"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <Upload className="h-4 w-4" /> Restaurar Backup
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
