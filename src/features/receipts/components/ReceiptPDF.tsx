import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
    page: { padding: 40, fontFamily: 'Helvetica' },
    header: { alignItems: 'center', marginBottom: 30, borderBottomWidth: 1, borderBottomColor: '#ccc', paddingBottom: 10 },
    title: { fontSize: 24, fontWeight: 'bold' },
    subtitle: { fontSize: 12, marginTop: 5 },
    content: { marginTop: 20 },
    row: { marginTop: 8, fontSize: 13, lineHeight: 1.5 },
    label: { fontWeight: 'bold' },
    signatureSection: { marginTop: 80, alignItems: 'center' },
    signatureLine: { borderTopWidth: 1, width: 250, marginBottom: 5 },
    footer: { position: 'absolute', bottom: 30, left: 40, right: 40, textAlign: 'center', fontSize: 10, color: '#999' }
});

export const ReceiptDocument = ({ receipt }: { receipt: any }) => (
    <Document>
        <Page size="A4" style={styles.page}>
            <View style={styles.header}>
                <Text style={styles.title}>RECIBO</Text>
                <Text style={styles.subtitle}>Nº {receipt.number}</Text>
            </View>

            <View style={styles.content}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', alignSelf: 'center', marginBottom: 20 }}>R$ {receipt.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</Text>

                <Text style={styles.row}>Recebemos de <Text style={{ fontWeight: 'bold' }}>{receipt.client}</Text></Text>

                <Text style={styles.row}>A importância de R$ {receipt.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</Text>

                <Text style={styles.row}>Referente aos serviços de: {receipt.services}</Text>

                <Text style={[styles.row, { marginTop: 20 }]}>
                    Para maior clareza, d firmamos o presente.
                </Text>

                <Text style={[styles.row, { marginTop: 20 }]}>
                    Local e Data: __________________, {new Date(receipt.date).toLocaleDateString('pt-BR')}
                </Text>
            </View>

            <View style={styles.signatureSection}>
                <View style={styles.signatureLine} />
                <Text style={{ fontSize: 12 }}>Assinatura</Text>
            </View>

            <View style={styles.footer}>
                <Text>Emitido via Sistema Freelancer</Text>
            </View>
        </Page>
    </Document>
);
