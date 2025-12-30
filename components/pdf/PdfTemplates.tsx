"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer";
import type { Invoice, TemplateId } from "@/lib/types";
import { calculateTotals } from "@/lib/calculations";
import { formatCurrency, formatDate } from "@/lib/formatters";

Font.register({
  family: "Inter",
  fonts: [
    { src: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff", fontWeight: 400 },
    { src: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6fAZ9hjp-Ek-_EeA.woff", fontWeight: 600 },
    { src: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZ9hjp-Ek-_EeA.woff", fontWeight: 700 },
  ],
});

interface PdfProps {
  invoice: Invoice;
  currencySymbol: string;
}

const formatAddress = (party: Invoice["seller"]) => {
  const parts = [
    party.addressLine1,
    party.addressLine2,
    [party.city, party.state, party.postalCode].filter(Boolean).join(", "),
    party.country,
  ].filter(Boolean);
  return parts;
};

const classicStyles = StyleSheet.create({
  page: {
    fontFamily: "Inter",
    fontSize: 10,
    padding: 40,
    color: "#1e293b",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 3,
    borderBottomColor: "#1e293b",
    paddingBottom: 20,
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 40,
    objectFit: "contain",
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 700,
    color: "#1e293b",
    marginBottom: 10,
  },
  label: {
    fontSize: 8,
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 5,
  },
  name: {
    fontSize: 12,
    fontWeight: 600,
    marginBottom: 3,
  },
  text: {
    fontSize: 9,
    color: "#64748b",
    marginBottom: 2,
  },
  billTo: {
    backgroundColor: "#f8fafc",
    padding: 15,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 20,
  },
  table: {
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 2,
    borderBottomColor: "#1e293b",
    paddingBottom: 8,
    marginBottom: 8,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    paddingVertical: 8,
  },
  colDesc: { flex: 1 },
  colQty: { width: 50, textAlign: "right" },
  colPrice: { width: 70, textAlign: "right" },
  colTax: { width: 40, textAlign: "right" },
  colTotal: { width: 70, textAlign: "right" },
  th: { fontSize: 9, fontWeight: 700 },
  td: { fontSize: 9 },
  totalsContainer: {
    alignItems: "flex-end",
    marginBottom: 20,
  },
  totalsBox: {
    width: 200,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderTopWidth: 2,
    borderTopColor: "#1e293b",
    marginTop: 5,
  },
  grandTotalLabel: {
    fontSize: 12,
    fontWeight: 700,
  },
  grandTotalValue: {
    fontSize: 12,
    fontWeight: 700,
  },
  notes: {
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 15,
    marginTop: 10,
  },
  notesTitle: {
    fontSize: 10,
    fontWeight: 700,
    marginBottom: 5,
  },
  notesText: {
    fontSize: 9,
    color: "#64748b",
    lineHeight: 1.5,
  },
});

function ClassicPdf({ invoice, currencySymbol }: PdfProps) {
  const totals = calculateTotals(invoice);

  return (
    <Document>
      <Page size="A4" style={classicStyles.page}>
        <View style={classicStyles.header}>
          <View>
            {invoice.logo && <Image src={invoice.logo.value} style={classicStyles.logo} />}
            <Text style={classicStyles.name}>{invoice.seller.name || "Your Business"}</Text>
            {formatAddress(invoice.seller).map((line, i) => (
              <Text key={i} style={classicStyles.text}>{line}</Text>
            ))}
            {invoice.seller.email && <Text style={classicStyles.text}>{invoice.seller.email}</Text>}
            {invoice.seller.phone && <Text style={classicStyles.text}>{invoice.seller.phone}</Text>}
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={classicStyles.title}>INVOICE</Text>
            <Text style={classicStyles.text}>Invoice #: {invoice.invoiceNumber}</Text>
            <Text style={classicStyles.text}>Date: {formatDate(invoice.issueDate)}</Text>
            {invoice.dueDate && <Text style={classicStyles.text}>Due: {formatDate(invoice.dueDate)}</Text>}
          </View>
        </View>

        <View style={{ marginBottom: 20 }}>
          <Text style={classicStyles.label}>Bill To</Text>
          <View style={classicStyles.billTo}>
            <Text style={classicStyles.name}>{invoice.buyer.name || "Client Name"}</Text>
            {formatAddress(invoice.buyer).map((line, i) => (
              <Text key={i} style={classicStyles.text}>{line}</Text>
            ))}
            {invoice.buyer.email && <Text style={classicStyles.text}>{invoice.buyer.email}</Text>}
            {invoice.buyer.phone && <Text style={classicStyles.text}>{invoice.buyer.phone}</Text>}
          </View>
        </View>

        <View style={classicStyles.table}>
          <View style={classicStyles.tableHeader}>
            <Text style={[classicStyles.th, classicStyles.colDesc]}>Description</Text>
            <Text style={[classicStyles.th, classicStyles.colQty]}>Qty</Text>
            <Text style={[classicStyles.th, classicStyles.colPrice]}>Price</Text>
            <Text style={[classicStyles.th, classicStyles.colTax]}>Tax</Text>
            <Text style={[classicStyles.th, classicStyles.colTotal]}>Amount</Text>
          </View>
          {invoice.items.map((item, index) => {
            const lineTotal = totals.lineItems[index];
            return (
              <View key={item.id} style={classicStyles.tableRow}>
                <Text style={[classicStyles.td, classicStyles.colDesc]}>{item.description || "—"}</Text>
                <Text style={[classicStyles.td, classicStyles.colQty]}>{item.quantity}</Text>
                <Text style={[classicStyles.td, classicStyles.colPrice]}>
                  {formatCurrency(item.unitPrice, "USD", currencySymbol)}
                </Text>
                <Text style={[classicStyles.td, classicStyles.colTax]}>{((item.taxRate || 0) * 100).toFixed(0)}%</Text>
                <Text style={[classicStyles.td, classicStyles.colTotal, { fontWeight: 600 }]}>
                  {formatCurrency(lineTotal.lineTotal + lineTotal.lineTax, "USD", currencySymbol)}
                </Text>
              </View>
            );
          })}
        </View>

        <View style={classicStyles.totalsContainer}>
          <View style={classicStyles.totalsBox}>
            <View style={classicStyles.totalRow}>
              <Text style={classicStyles.text}>Subtotal</Text>
              <Text style={classicStyles.td}>{formatCurrency(totals.subtotal, "USD", currencySymbol)}</Text>
            </View>
            {totals.discountValue > 0 && (
              <View style={classicStyles.totalRow}>
                <Text style={[classicStyles.text, { color: "#16a34a" }]}>Discount</Text>
                <Text style={[classicStyles.td, { color: "#16a34a" }]}>
                  -{formatCurrency(totals.discountValue, "USD", currencySymbol)}
                </Text>
              </View>
            )}
            {(invoice.shipping || 0) > 0 && (
              <View style={classicStyles.totalRow}>
                <Text style={classicStyles.text}>Shipping</Text>
                <Text style={classicStyles.td}>{formatCurrency(invoice.shipping || 0, "USD", currencySymbol)}</Text>
              </View>
            )}
            {totals.taxTotal > 0 && (
              <View style={classicStyles.totalRow}>
                <Text style={classicStyles.text}>Tax</Text>
                <Text style={classicStyles.td}>{formatCurrency(totals.taxTotal, "USD", currencySymbol)}</Text>
              </View>
            )}
            <View style={classicStyles.grandTotalRow}>
              <Text style={classicStyles.grandTotalLabel}>Total Due</Text>
              <Text style={classicStyles.grandTotalValue}>
                {formatCurrency(totals.grandTotal, "USD", currencySymbol)}
              </Text>
            </View>
          </View>
        </View>

        {(invoice.notes || invoice.terms) && (
          <View style={classicStyles.notes}>
            {invoice.notes && (
              <View style={{ marginBottom: 10 }}>
                <Text style={classicStyles.notesTitle}>Notes</Text>
                <Text style={classicStyles.notesText}>{invoice.notes}</Text>
              </View>
            )}
            {invoice.terms && (
              <View>
                <Text style={classicStyles.notesTitle}>Terms & Conditions</Text>
                <Text style={classicStyles.notesText}>{invoice.terms}</Text>
              </View>
            )}
          </View>
        )}
      </Page>
    </Document>
  );
}

const minimalStyles = StyleSheet.create({
  page: {
    fontFamily: "Inter",
    fontSize: 10,
    padding: 40,
    color: "#475569",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 40,
  },
  logo: {
    width: 60,
    height: 30,
    objectFit: "contain",
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 400,
    color: "#10b981",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 10,
    color: "#94a3b8",
    marginTop: 4,
  },
  label: {
    fontSize: 8,
    color: "#10b981",
    textTransform: "uppercase",
    letterSpacing: 2,
    fontWeight: 600,
    marginBottom: 8,
  },
  parties: {
    flexDirection: "row",
    marginBottom: 30,
  },
  party: {
    flex: 1,
  },
  name: {
    fontSize: 11,
    fontWeight: 600,
    color: "#1e293b",
    marginBottom: 3,
  },
  text: {
    fontSize: 9,
    color: "#64748b",
    marginBottom: 2,
  },
  table: {
    marginBottom: 25,
  },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    paddingBottom: 10,
    marginBottom: 5,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    paddingVertical: 10,
  },
  colDesc: { flex: 1 },
  colQty: { width: 40, textAlign: "right" },
  colPrice: { width: 60, textAlign: "right" },
  colTax: { width: 35, textAlign: "right" },
  colTotal: { width: 60, textAlign: "right" },
  th: { fontSize: 8, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1 },
  td: { fontSize: 9 },
  totalsContainer: {
    alignItems: "flex-end",
    marginBottom: 25,
  },
  totalsBox: {
    width: 180,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#a7f3d0",
    marginTop: 5,
  },
  grandTotalLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: "#1e293b",
  },
  grandTotalValue: {
    fontSize: 11,
    fontWeight: 600,
    color: "#10b981",
  },
  notes: {
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
    paddingTop: 20,
  },
  footer: {
    textAlign: "center",
    marginTop: 30,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  footerText: {
    fontSize: 8,
    color: "#94a3b8",
  },
});

function MinimalPdf({ invoice, currencySymbol }: PdfProps) {
  const totals = calculateTotals(invoice);

  return (
    <Document>
      <Page size="A4" style={minimalStyles.page}>
        <View style={minimalStyles.header}>
          <View>
            {invoice.logo && <Image src={invoice.logo.value} style={minimalStyles.logo} />}
            <Text style={minimalStyles.title}>Invoice</Text>
            <Text style={minimalStyles.subtitle}>{invoice.invoiceNumber}</Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={minimalStyles.text}>Issued: {formatDate(invoice.issueDate)}</Text>
            {invoice.dueDate && <Text style={minimalStyles.text}>Due: {formatDate(invoice.dueDate)}</Text>}
          </View>
        </View>

        <View style={minimalStyles.parties}>
          <View style={minimalStyles.party}>
            <Text style={minimalStyles.label}>From</Text>
            <Text style={minimalStyles.name}>{invoice.seller.name || "Your Business"}</Text>
            {formatAddress(invoice.seller).map((line, i) => (
              <Text key={i} style={minimalStyles.text}>{line}</Text>
            ))}
            {invoice.seller.email && <Text style={minimalStyles.text}>{invoice.seller.email}</Text>}
          </View>
          <View style={minimalStyles.party}>
            <Text style={minimalStyles.label}>To</Text>
            <Text style={minimalStyles.name}>{invoice.buyer.name || "Client Name"}</Text>
            {formatAddress(invoice.buyer).map((line, i) => (
              <Text key={i} style={minimalStyles.text}>{line}</Text>
            ))}
            {invoice.buyer.email && <Text style={minimalStyles.text}>{invoice.buyer.email}</Text>}
          </View>
        </View>

        <View style={minimalStyles.table}>
          <View style={minimalStyles.tableHeader}>
            <Text style={[minimalStyles.th, minimalStyles.colDesc]}>Description</Text>
            <Text style={[minimalStyles.th, minimalStyles.colQty]}>Qty</Text>
            <Text style={[minimalStyles.th, minimalStyles.colPrice]}>Price</Text>
            <Text style={[minimalStyles.th, minimalStyles.colTax]}>Tax</Text>
            <Text style={[minimalStyles.th, minimalStyles.colTotal]}>Total</Text>
          </View>
          {invoice.items.map((item, index) => {
            const lineTotal = totals.lineItems[index];
            return (
              <View key={item.id} style={minimalStyles.tableRow}>
                <Text style={[minimalStyles.td, minimalStyles.colDesc, { color: "#1e293b" }]}>{item.description || "—"}</Text>
                <Text style={[minimalStyles.td, minimalStyles.colQty]}>{item.quantity}</Text>
                <Text style={[minimalStyles.td, minimalStyles.colPrice]}>
                  {formatCurrency(item.unitPrice, "USD", currencySymbol)}
                </Text>
                <Text style={[minimalStyles.td, minimalStyles.colTax]}>{((item.taxRate || 0) * 100).toFixed(0)}%</Text>
                <Text style={[minimalStyles.td, minimalStyles.colTotal, { fontWeight: 600, color: "#1e293b" }]}>
                  {formatCurrency(lineTotal.lineTotal + lineTotal.lineTax, "USD", currencySymbol)}
                </Text>
              </View>
            );
          })}
        </View>

        <View style={minimalStyles.totalsContainer}>
          <View style={minimalStyles.totalsBox}>
            <View style={minimalStyles.totalRow}>
              <Text style={minimalStyles.text}>Subtotal</Text>
              <Text style={minimalStyles.td}>{formatCurrency(totals.subtotal, "USD", currencySymbol)}</Text>
            </View>
            {totals.discountValue > 0 && (
              <View style={minimalStyles.totalRow}>
                <Text style={[minimalStyles.text, { color: "#10b981" }]}>Discount</Text>
                <Text style={[minimalStyles.td, { color: "#10b981" }]}>
                  -{formatCurrency(totals.discountValue, "USD", currencySymbol)}
                </Text>
              </View>
            )}
            {(invoice.shipping || 0) > 0 && (
              <View style={minimalStyles.totalRow}>
                <Text style={minimalStyles.text}>Shipping</Text>
                <Text style={minimalStyles.td}>{formatCurrency(invoice.shipping || 0, "USD", currencySymbol)}</Text>
              </View>
            )}
            {totals.taxTotal > 0 && (
              <View style={minimalStyles.totalRow}>
                <Text style={minimalStyles.text}>Tax</Text>
                <Text style={minimalStyles.td}>{formatCurrency(totals.taxTotal, "USD", currencySymbol)}</Text>
              </View>
            )}
            <View style={minimalStyles.grandTotalRow}>
              <Text style={minimalStyles.grandTotalLabel}>Total</Text>
              <Text style={minimalStyles.grandTotalValue}>
                {formatCurrency(totals.grandTotal, "USD", currencySymbol)}
              </Text>
            </View>
          </View>
        </View>

        {(invoice.notes || invoice.terms) && (
          <View style={minimalStyles.notes}>
            {invoice.notes && (
              <View style={{ marginBottom: 10 }}>
                <Text style={minimalStyles.label}>Notes</Text>
                <Text style={[minimalStyles.text, { lineHeight: 1.5 }]}>{invoice.notes}</Text>
              </View>
            )}
            {invoice.terms && (
              <View>
                <Text style={minimalStyles.label}>Terms</Text>
                <Text style={[minimalStyles.text, { lineHeight: 1.5 }]}>{invoice.terms}</Text>
              </View>
            )}
          </View>
        )}

        <View style={minimalStyles.footer}>
          <Text style={minimalStyles.footerText}>Thank you for your business</Text>
        </View>
      </Page>
    </Document>
  );
}

const boldStyles = StyleSheet.create({
  page: {
    fontFamily: "Inter",
    fontSize: 10,
    color: "#1e293b",
  },
  header: {
    backgroundColor: "#7c3aed",
    padding: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  logo: {
    width: 70,
    height: 35,
    objectFit: "contain",
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 700,
    color: "#ffffff",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 12,
    color: "#c4b5fd",
    marginTop: 4,
  },
  amountBox: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 6,
    padding: 12,
    alignItems: "flex-end",
  },
  amountLabel: {
    fontSize: 8,
    color: "#c4b5fd",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  amountValue: {
    fontSize: 18,
    fontWeight: 700,
    color: "#ffffff",
  },
  content: {
    padding: 30,
    paddingTop: 0,
  },
  parties: {
    flexDirection: "row",
    marginBottom: 25,
  },
  party: {
    flex: 1,
  },
  label: {
    fontSize: 8,
    color: "#7c3aed",
    textTransform: "uppercase",
    letterSpacing: 2,
    fontWeight: 700,
    marginBottom: 8,
  },
  name: {
    fontSize: 11,
    fontWeight: 700,
    color: "#1e293b",
    marginBottom: 3,
  },
  text: {
    fontSize: 9,
    color: "#64748b",
    marginBottom: 2,
  },
  tableContainer: {
    backgroundColor: "#f8fafc",
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: "row",
    paddingBottom: 10,
    marginBottom: 5,
  },
  tableRow: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingVertical: 10,
  },
  colDesc: { flex: 1 },
  colQty: { width: 40, textAlign: "right" },
  colPrice: { width: 60, textAlign: "right" },
  colTax: { width: 35, textAlign: "right" },
  colTotal: { width: 60, textAlign: "right" },
  th: { fontSize: 8, color: "#7c3aed", textTransform: "uppercase", letterSpacing: 1, fontWeight: 700 },
  td: { fontSize: 9 },
  totalsContainer: {
    alignItems: "flex-end",
    marginBottom: 20,
  },
  totalsBox: {
    width: 200,
    backgroundColor: "#f5f3ff",
    borderRadius: 8,
    padding: 15,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 10,
    borderTopWidth: 2,
    borderTopColor: "#c4b5fd",
    marginTop: 5,
  },
  grandTotalLabel: {
    fontSize: 12,
    fontWeight: 700,
    color: "#1e293b",
  },
  grandTotalValue: {
    fontSize: 13,
    fontWeight: 700,
    color: "#7c3aed",
  },
  notes: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 20,
  },
  notesSection: {
    flex: 1,
  },
  footer: {
    textAlign: "center",
    marginTop: 30,
  },
  footerBadge: {
    backgroundColor: "#7c3aed",
    color: "#ffffff",
    fontSize: 9,
    fontWeight: 600,
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
});

function BoldPdf({ invoice, currencySymbol }: PdfProps) {
  const totals = calculateTotals(invoice);

  return (
    <Document>
      <Page size="A4" style={boldStyles.page}>
        <View style={boldStyles.header}>
          <View>
            {invoice.logo && <Image src={invoice.logo.value} style={boldStyles.logo} />}
            <Text style={boldStyles.title}>INVOICE</Text>
            <Text style={boldStyles.subtitle}>{invoice.invoiceNumber}</Text>
          </View>
          <View style={boldStyles.amountBox}>
            <Text style={boldStyles.amountLabel}>Amount Due</Text>
            <Text style={boldStyles.amountValue}>
              {formatCurrency(totals.grandTotal, "USD", currencySymbol)}
            </Text>
          </View>
        </View>

        <View style={boldStyles.content}>
          <View style={boldStyles.parties}>
            <View style={boldStyles.party}>
              <Text style={boldStyles.label}>From</Text>
              <Text style={boldStyles.name}>{invoice.seller.name || "Your Business"}</Text>
              {formatAddress(invoice.seller).map((line, i) => (
                <Text key={i} style={boldStyles.text}>{line}</Text>
              ))}
              {invoice.seller.email && <Text style={boldStyles.text}>{invoice.seller.email}</Text>}
            </View>
            <View style={boldStyles.party}>
              <Text style={boldStyles.label}>Bill To</Text>
              <Text style={boldStyles.name}>{invoice.buyer.name || "Client Name"}</Text>
              {formatAddress(invoice.buyer).map((line, i) => (
                <Text key={i} style={boldStyles.text}>{line}</Text>
              ))}
              {invoice.buyer.email && <Text style={boldStyles.text}>{invoice.buyer.email}</Text>}
            </View>
            <View style={boldStyles.party}>
              <Text style={boldStyles.label}>Details</Text>
              <Text style={boldStyles.text}>Issue: {formatDate(invoice.issueDate)}</Text>
              {invoice.dueDate && <Text style={boldStyles.text}>Due: {formatDate(invoice.dueDate)}</Text>}
            </View>
          </View>

          <View style={boldStyles.tableContainer}>
            <View style={boldStyles.tableHeader}>
              <Text style={[boldStyles.th, boldStyles.colDesc]}>Item Description</Text>
              <Text style={[boldStyles.th, boldStyles.colQty]}>Qty</Text>
              <Text style={[boldStyles.th, boldStyles.colPrice]}>Rate</Text>
              <Text style={[boldStyles.th, boldStyles.colTax]}>Tax</Text>
              <Text style={[boldStyles.th, boldStyles.colTotal]}>Amount</Text>
            </View>
            {invoice.items.map((item, index) => {
              const lineTotal = totals.lineItems[index];
              return (
                <View key={item.id} style={boldStyles.tableRow}>
                  <Text style={[boldStyles.td, boldStyles.colDesc, { fontWeight: 600 }]}>{item.description || "—"}</Text>
                  <Text style={[boldStyles.td, boldStyles.colQty]}>{item.quantity}</Text>
                  <Text style={[boldStyles.td, boldStyles.colPrice]}>
                    {formatCurrency(item.unitPrice, "USD", currencySymbol)}
                  </Text>
                  <Text style={[boldStyles.td, boldStyles.colTax]}>{((item.taxRate || 0) * 100).toFixed(0)}%</Text>
                  <Text style={[boldStyles.td, boldStyles.colTotal, { fontWeight: 700 }]}>
                    {formatCurrency(lineTotal.lineTotal + lineTotal.lineTax, "USD", currencySymbol)}
                  </Text>
                </View>
              );
            })}
          </View>

          <View style={boldStyles.totalsContainer}>
            <View style={boldStyles.totalsBox}>
              <View style={boldStyles.totalRow}>
                <Text style={boldStyles.text}>Subtotal</Text>
                <Text style={boldStyles.td}>{formatCurrency(totals.subtotal, "USD", currencySymbol)}</Text>
              </View>
              {totals.discountValue > 0 && (
                <View style={boldStyles.totalRow}>
                  <Text style={[boldStyles.text, { color: "#16a34a" }]}>Discount</Text>
                  <Text style={[boldStyles.td, { color: "#16a34a" }]}>
                    -{formatCurrency(totals.discountValue, "USD", currencySymbol)}
                  </Text>
                </View>
              )}
              {(invoice.shipping || 0) > 0 && (
                <View style={boldStyles.totalRow}>
                  <Text style={boldStyles.text}>Shipping</Text>
                  <Text style={boldStyles.td}>{formatCurrency(invoice.shipping || 0, "USD", currencySymbol)}</Text>
                </View>
              )}
              {totals.taxTotal > 0 && (
                <View style={boldStyles.totalRow}>
                  <Text style={boldStyles.text}>Tax</Text>
                  <Text style={boldStyles.td}>{formatCurrency(totals.taxTotal, "USD", currencySymbol)}</Text>
                </View>
              )}
              <View style={boldStyles.grandTotalRow}>
                <Text style={boldStyles.grandTotalLabel}>Total</Text>
                <Text style={boldStyles.grandTotalValue}>
                  {formatCurrency(totals.grandTotal, "USD", currencySymbol)}
                </Text>
              </View>
            </View>
          </View>

          {(invoice.notes || invoice.terms) && (
            <View style={boldStyles.notes}>
              {invoice.notes && (
                <View style={boldStyles.notesSection}>
                  <Text style={boldStyles.label}>Notes</Text>
                  <Text style={[boldStyles.text, { lineHeight: 1.5 }]}>{invoice.notes}</Text>
                </View>
              )}
              {invoice.terms && (
                <View style={boldStyles.notesSection}>
                  <Text style={boldStyles.label}>Terms & Conditions</Text>
                  <Text style={[boldStyles.text, { lineHeight: 1.5 }]}>{invoice.terms}</Text>
                </View>
              )}
            </View>
          )}

          <View style={boldStyles.footer}>
            <Text style={boldStyles.footerBadge}>Thank you for your business!</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

export function getPdfDocument(invoice: Invoice, currencySymbol: string, templateId: TemplateId) {
  const props = { invoice, currencySymbol };

  switch (templateId) {
    case "minimal":
      return <MinimalPdf {...props} />;
    case "bold":
      return <BoldPdf {...props} />;
    case "classic":
    default:
      return <ClassicPdf {...props} />;
  }
}

