import { Document, Page, Text, View, StyleSheet, pdf } from '@react-pdf/renderer';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

const styles = StyleSheet.create({
    page: { padding: 40, fontFamily: 'Helvetica', fontSize: 10 },
    header: { fontSize: 18, fontWeight: 'bold', marginBottom: 4, color: '#6d28d9' },
    subtitle: { fontSize: 11, color: '#666', marginBottom: 20 },
    section: { marginBottom: 16 },
    sectionTitle: { fontSize: 13, fontWeight: 'bold', marginBottom: 8, color: '#333', borderBottomWidth: 1, borderBottomColor: '#e5e7eb', paddingBottom: 4 },
    row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
    label: { fontSize: 10, color: '#666' },
    value: { fontSize: 10, fontWeight: 'bold' },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, marginTop: 4, borderTopWidth: 2, borderTopColor: '#6d28d9' },
    totalLabel: { fontSize: 12, fontWeight: 'bold', color: '#333' },
    totalValue: { fontSize: 12, fontWeight: 'bold', color: '#6d28d9' },
    footer: { position: 'absolute', bottom: 30, left: 40, right: 40, textAlign: 'center', fontSize: 8, color: '#999' },
    summaryGrid: { flexDirection: 'row', gap: 12, marginBottom: 16 },
    summaryCard: { flex: 1, padding: 10, backgroundColor: '#f9fafb', borderRadius: 4 },
    summaryCardTitle: { fontSize: 8, color: '#666', marginBottom: 2 },
    summaryCardValue: { fontSize: 14, fontWeight: 'bold', color: '#333' },
});

const fmt = (v: number) => `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;

interface ReportData {
    month: string;
    profileName: string;
    paidPayments: { client: string; project: string; value: number; paidDate: string }[];
    pendingPayments: { client: string; project: string; value: number; dueDate: string }[];
    maintenances: { clientName: string; monthlyFee: number; hoursUsed: number; hoursIncluded: number; extraCost: number }[];
    totalReceived: number;
    totalPending: number;
    totalMaintenance: number;
}

function MonthlyReportDocument({ data }: { data: ReportData }) {
    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <Text style={styles.header}>Relatório Mensal</Text>
                <Text style={styles.subtitle}>{data.month} — {data.profileName}</Text>

                {/* Summary */}
                <View style={styles.summaryGrid}>
                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryCardTitle}>Total Recebido</Text>
                        <Text style={styles.summaryCardValue}>{fmt(data.totalReceived)}</Text>
                    </View>
                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryCardTitle}>Total Pendente</Text>
                        <Text style={styles.summaryCardValue}>{fmt(data.totalPending)}</Text>
                    </View>
                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryCardTitle}>Manutenção</Text>
                        <Text style={styles.summaryCardValue}>{fmt(data.totalMaintenance)}</Text>
                    </View>
                </View>

                {/* Paid Payments */}
                {data.paidPayments.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Pagamentos Recebidos</Text>
                        {data.paidPayments.map((p, i) => (
                            <View key={i} style={styles.row}>
                                <Text style={styles.label}>{p.client} — {p.project}</Text>
                                <Text style={styles.value}>{fmt(p.value)}</Text>
                            </View>
                        ))}
                        <View style={styles.totalRow}>
                            <Text style={styles.totalLabel}>Subtotal Recebido</Text>
                            <Text style={styles.totalValue}>{fmt(data.totalReceived)}</Text>
                        </View>
                    </View>
                )}

                {/* Pending Payments */}
                {data.pendingPayments.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Pagamentos Pendentes</Text>
                        {data.pendingPayments.map((p, i) => (
                            <View key={i} style={styles.row}>
                                <Text style={styles.label}>{p.client} — {p.project} (vence {p.dueDate})</Text>
                                <Text style={styles.value}>{fmt(p.value)}</Text>
                            </View>
                        ))}
                        <View style={styles.totalRow}>
                            <Text style={styles.totalLabel}>Subtotal Pendente</Text>
                            <Text style={styles.totalValue}>{fmt(data.totalPending)}</Text>
                        </View>
                    </View>
                )}

                {/* Maintenances */}
                {data.maintenances.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Manutenção de Sites</Text>
                        {data.maintenances.map((m, i) => (
                            <View key={i} style={styles.row}>
                                <Text style={styles.label}>
                                    {m.clientName} ({m.hoursUsed}h/{m.hoursIncluded}h)
                                    {m.extraCost > 0 ? ` +extra: ${fmt(m.extraCost)}` : ''}
                                </Text>
                                <Text style={styles.value}>{fmt(m.monthlyFee + m.extraCost)}</Text>
                            </View>
                        ))}
                        <View style={styles.totalRow}>
                            <Text style={styles.totalLabel}>Subtotal Manutenção</Text>
                            <Text style={styles.totalValue}>{fmt(data.totalMaintenance)}</Text>
                        </View>
                    </View>
                )}

                {/* Grand Total */}
                <View style={{ ...styles.totalRow, borderTopWidth: 3, paddingVertical: 10, marginTop: 10 }}>
                    <Text style={{ ...styles.totalLabel, fontSize: 14 }}>TOTAL GERAL</Text>
                    <Text style={{ ...styles.totalValue, fontSize: 14 }}>{fmt(data.totalReceived + data.totalMaintenance)}</Text>
                </View>

                <Text style={styles.footer}>Relatório gerado automaticamente por Capybara Holding — {new Date().toLocaleDateString('pt-BR')}</Text>
            </Page>
        </Document>
    );
}

export function MonthlyReportButton() {
    const { payments, maintenances, profile } = useStore();
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        setLoading(true);
        try {
            const now = new Date();
            const monthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
            const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
            const monthLabel = `${monthNames[now.getMonth()]} ${now.getFullYear()}`;

            const paidPayments = payments.filter(p => p.status === 'Pago');
            const pendingPayments = payments.filter(p => p.status !== 'Pago');

            const maintenanceData = maintenances
                .filter(m => m.status === 'Ativo')
                .map(m => {
                    const hoursUsed = m.logs.filter(l => l.month === monthStr).reduce((s, l) => s + l.hoursUsed, 0);
                    const extraHours = Math.max(0, hoursUsed - m.hoursIncluded);
                    const extraCost = extraHours * m.extraHourFee;
                    return { clientName: m.clientName, monthlyFee: m.monthlyFee, hoursUsed, hoursIncluded: m.hoursIncluded, extraCost };
                });

            const data: ReportData = {
                month: monthLabel,
                profileName: profile.name,
                paidPayments: paidPayments.map(p => ({ client: p.client, project: p.project, value: p.value, paidDate: p.paidDate || '' })),
                pendingPayments: pendingPayments.map(p => ({ client: p.client, project: p.project, value: p.value, dueDate: p.dueDate })),
                maintenances: maintenanceData,
                totalReceived: paidPayments.reduce((s, p) => s + p.value, 0),
                totalPending: pendingPayments.reduce((s, p) => s + p.value, 0),
                totalMaintenance: maintenanceData.reduce((s, m) => s + m.monthlyFee + m.extraCost, 0),
            };

            const blob = await pdf(<MonthlyReportDocument data={data} />).toBlob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `relatorio-${monthStr}.pdf`;
            a.click();
            URL.revokeObjectURL(url);
            toast.success('Relatório mensal gerado!');
        } catch {
            toast.error('Erro ao gerar relatório.');
        }
        setLoading(false);
    };

    return (
        <Button variant="outline" onClick={handleGenerate} disabled={loading} className="gap-2">
            <FileText className="h-4 w-4" />
            {loading ? 'Gerando...' : 'Relatório Mensal (PDF)'}
        </Button>
    );
}
