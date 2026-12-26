import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/lib/store"
import { Calendar } from "lucide-react"
import { PaymentReminder } from "@/features/payments/components/PaymentReminder"
import { cn } from "@/lib/utils"

export function PaymentCalendar() {
    const { payments } = useStore();

    // Get payments for next 30 days
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const in30Days = new Date(today);
    in30Days.setDate(today.getDate() + 30);

    const upcomingPayments = payments
        .filter(p => {
            if (p.status === 'Pago') return false;
            const due = new Date(p.dueDate + 'T12:00:00');
            return due >= today && due <= in30Days;
        })
        .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

    return (
        <Card className="col-span-3">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Calendário de Recebimentos (30 dias)
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative pl-4 border-l border-muted space-y-6">
                    {upcomingPayments.length === 0 ? (
                        <p className="text-muted-foreground text-sm italic">
                            Sem recebimentos previstos para os próximos 30 dias.
                        </p>
                    ) : (
                        upcomingPayments.map((payment, _index) => {
                            const dueDate = new Date(payment.dueDate + 'T12:00:00');
                            const isToday = dueDate.toDateString() === today.toDateString();

                            return (
                                <div key={payment.id} className="relative pl-4">
                                    {/* Timeline Dot */}
                                    <div className={cn(
                                        "absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2",
                                        isToday ? "bg-primary border-primary" : "bg-card border-muted-foreground"
                                    )} />

                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className={cn("text-sm font-medium leading-none", isToday && "text-primary font-bold")}>
                                                {dueDate.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}
                                                {isToday && " (Hoje)"}
                                            </p>
                                            <p className="text-sm mt-1">{payment.client}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {payment.project}
                                                {payment.installmentNumber && ` (${payment.installmentNumber}/${payment.installmentTotal})`}
                                            </p>
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <span className="font-bold text-sm">
                                                R$ {payment.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                            </span>
                                            <div className="scale-75 origin-right">
                                                <PaymentReminder payment={payment} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
