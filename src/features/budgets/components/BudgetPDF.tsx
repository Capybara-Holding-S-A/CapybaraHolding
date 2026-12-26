import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
    page: { padding: 40, fontFamily: 'Helvetica' },
    header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
    title: { fontSize: 24, fontWeight: 'bold' },
    subtitle: { fontSize: 12, color: '#666' },
    section: { margin: 10, padding: 10, flexGrow: 1 },
    clientInfo: { marginTop: 20, padding: 10, backgroundColor: '#f9fafb' },
    itemsTable: { marginTop: 20 },
    tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 5 },
    tableHeader: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#000', paddingVertical: 5, fontWeight: 'bold' },
    colDesc: { width: '60%' },
    colQtd: { width: '10%', textAlign: 'center' },
    colVal: { width: '15%', textAlign: 'right' },
    colTotal: { width: '15%', textAlign: 'right' },
    totalSection: { marginTop: 20, alignItems: 'flex-end' },
    totalLabel: { fontSize: 14, fontWeight: 'bold' },
    totalValue: { fontSize: 18, fontWeight: 'bold', color: '#8B5CF6' },
    footer: { position: 'absolute', bottom: 30, left: 40, right: 40, textAlign: 'center', fontSize: 10, color: '#999' }
});

export const BudgetDocument = ({ budget, client }: { budget: any, client: any }) => (
    <Document>
        <Page size="A4" style={styles.page}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>ORÇAMENTO</Text>
                    <Text style={styles.subtitle}>Nº {budget.number}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                    <Text style={{ fontSize: 12 }}>Data: {budget.date}</Text>
                    <Text style={{ fontSize: 12 }}>Validade: {budget.validity} dias</Text>
                </View>
            </View>

            <View style={styles.clientInfo}>
                <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 5 }}>CLIENTE</Text>
                <Text style={{ fontSize: 12 }}>{client?.name}</Text>
                <Text style={{ fontSize: 10, color: '#666' }}>{client?.email} | {client?.phone}</Text>
            </View>

            <View style={{ marginTop: 20 }}>
                <Text style={{ fontSize: 14, fontWeight: 'bold' }}>PROJETO: {budget.title}</Text>
            </View>

            <View style={styles.itemsTable}>
                <View style={styles.tableHeader}>
                    <Text style={styles.colDesc}>Descrição</Text>
                    <Text style={styles.colQtd}>Qtd</Text>
                    <Text style={styles.colVal}>Unit.</Text>
                    <Text style={styles.colTotal}>Total</Text>
                </View>
                {budget.items.map((item: any, i: number) => (
                    <View key={i} style={styles.tableRow}>
                        <Text style={styles.colDesc}>{item.desc}</Text>
                        <Text style={styles.colQtd}>{item.qtd}</Text>
                        <Text style={styles.colVal}>R$ {item.value}</Text>
                        <Text style={styles.colTotal}>R$ {item.value * item.qtd}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.totalSection}>
                <Text style={styles.totalLabel}>TOTAL</Text>
                <Text style={styles.totalValue}>R$ {budget.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</Text>
            </View>

            <View style={styles.footer}>
                <Text>Este orçamento é válido por {budget.validity} dias. Pagamento conforme condições acordadas.</Text>
            </View>
        </Page>
    </Document>
);
