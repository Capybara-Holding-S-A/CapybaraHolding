import { Button } from "@/components/ui/button"
import { useStore, type Payment, type Client } from "@/lib/store"
import { Copy, Check, Mail, Loader2 } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { supabase } from "@/lib/supabase"

interface PaymentReminderProps {
    payment: Payment;
    client?: Client;
}

export function PaymentReminder({ payment, client }: PaymentReminderProps) {
    const { profile } = useStore();
    const [copied, setCopied] = useState(false);
    const [sending, setSending] = useState(false);

    const handleCopy = () => {
        if (!profile.pixKey) {
            toast.error('Configure sua chave PIX no Perfil antes de gerar lembretes.');
            return;
        }

        const dueDate = new Date(payment.dueDate).toLocaleDateString();
        const value = payment.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

        const message = `Olá! 

Passando para lembrar do vencimento do *${payment.project}*
${payment.installmentNumber ? `Parcela: ${payment.installmentNumber}/${payment.installmentTotal}` : ''}

📅 Vencimento: *${dueDate}*
💰 Valor: *${value}*

Chave PIX (${profile.pixKeyType}): 
${profile.pixKey}

${profile.bankInfo ? `\nDados Bancários:\n${profile.bankInfo}` : ''}

Qualquer dúvida, estou à disposição!`;

        navigator.clipboard.writeText(message);
        setCopied(true);
        toast.success('Lembrete copiado para a área de transferência!');

        setTimeout(() => setCopied(false), 2000);
    };

    const handleSendEmail = async () => {
        if (!client?.email) {
            toast.error('Cliente sem e-mail cadastrado.');
            return;
        }

        setSending(true);
        try {
            const response = await fetch(
                'https://klsbdtsuxhjdovrlqyyx.supabase.co/functions/v1/send-payment-reminder',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`,
                    },
                    body: JSON.stringify({
                        clientEmail: client.email,
                        clientName: client.name,
                        projectName: payment.project,
                        value: payment.value,
                        dueDate: payment.dueDate,
                        companyName: profile.name || 'Capybara Holding',
                        companyEmail: profile.email || 'contato@capybaraholding.com.br'
                    })
                }
            );

            if (!response.ok) throw new Error('Erro ao enviar');

            toast.success('E-mail enviado com sucesso!');
        } catch (error) {
            console.error(error);
            toast.error('Falha ao enviar e-mail.');
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="flex gap-1">
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-blue-500 hover:text-blue-600"
                title="Copiar Lembrete"
                onClick={handleCopy}
            >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-green-500 hover:text-green-600"
                title="Enviar E-mail"
                onClick={handleSendEmail}
                disabled={sending}
            >
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
            </Button>
        </div>
    );
}
