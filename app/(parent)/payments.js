import { useRouter } from 'expo-router';
import {
  CreditCard,
  Download,
  FileText,
  Plus,
  ShieldCheck
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { Button, Card, StatusBadge } from '../../src/components/UI';
import { useTheme } from '../../src/context/ThemeContext';
import { COLORS } from '../../src/theme/constants';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

/**
 * Mock Data for Payments & Invoicing
 */
const MOCK_INVOICES = [
  {
    id: 'INV-001',
    child: 'Timmy Johnson',
    period: 'April 2026',
    amount: '$180.00',
    status: 'Unpaid',
    dueDate: '2026-04-30',
    type: 'Monthly Tuition'
  },
  {
    id: 'INV-002',
    child: 'Timmy Johnson',
    period: 'March 2026',
    amount: '$240.00',
    status: 'Paid',
    dueDate: '2026-03-31',
    type: 'Monthly Tuition'
  }
];

export default function PaymentsScreen() {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Active'); // Active | History

  const renderInvoice = ({ item }) => (
    <TouchableOpacity activeOpacity={0.9}>
      <Card style={[styles.invoiceCard, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
        <View style={styles.invoiceHeader}>
          <View style={[styles.invoiceIconBg, { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : (item.status === 'Unpaid' ? 'rgba(239, 68, 68, 0.05)' : 'rgba(16, 185, 129, 0.05)') }]}>
            <FileText size={20} color={item.status === 'Unpaid' ? COLORS.error : COLORS.success} />
          </View>
          <View style={styles.invoiceMeta}>
            <Text style={[styles.invoiceId, { color: colors.textSecondary }]}>{item.id}</Text>
            <Text style={[styles.invoiceTitle, { color: colors.text }]}>{item.type}</Text>
          </View>
          <StatusBadge
            label={item.status}
            type={item.status === 'Unpaid' ? 'error' : 'success'}
          />
        </View>

        <View style={[styles.cardDivider, { backgroundColor: colors.border, opacity: 0.5 }]} />

        <View style={styles.invoiceDetails}>
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Student</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>{item.child}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Billing Period</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>{item.period}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Amount Due</Text>
            <Text style={[styles.invoiceAmount, { color: colors.text }]}>{item.amount}</Text>
          </View>
        </View>

        <View style={styles.invoiceActions}>
          {item.status === 'Unpaid' ? (
            <Button
              title="Pay Now"
              onPress={() => { }}
              style={[styles.payBtn, { backgroundColor: COLORS.primary }]}
              icon={CreditCard}
            />
          ) : (
            <Button
              title="Download PDF"
              variant="outline"
              onPress={() => { }}
              style={styles.downloadBtn}
              icon={Download}
            />
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Payment Summary - Elite Glassmorphic Balance */}
        <View style={[styles.summaryCard, { backgroundColor: isDark ? colors.surface : '#e2e8f0', shadowColor: colors.shadow }]}>
          <View style={styles.summaryBackground}>
            <View style={[styles.summaryBloom, { backgroundColor: COLORS.primary }]} />
            <View style={[styles.summaryBloomSmall, { backgroundColor: COLORS.secondary }]} />
          </View>

          <View style={[styles.summaryGlass, { backgroundColor: isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.7)' }]}>
            <View style={styles.summaryTop}>
              <View>
                <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Outstanding Balance</Text>
                <Text style={[styles.summaryValue, { color: colors.text }]}>$180.00</Text>
              </View>
              <TouchableOpacity activeOpacity={0.8} style={[styles.plusBtn, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
                <Plus size={24} color={COLORS.primary} />
              </TouchableOpacity>
            </View>

            <View style={[styles.summaryFooter, { borderTopColor: colors.border }]}>
              <View style={styles.footerItem}>
                <ShieldCheck size={14} color={COLORS.primary} />
                <Text style={[styles.footerText, { color: colors.textSecondary }]}>Secure In-App Payments</Text>
              </View>
              <TouchableOpacity style={[styles.methodLink, { backgroundColor: colors.surface }]}>
                <Text style={[styles.methodLinkText, { color: COLORS.primary }]}>Manage Cards</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Tab Switcher */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            onPress={() => setActiveTab('Active')}
            style={[styles.tab, activeTab === 'Active' && [styles.activeTab, { borderBottomColor: COLORS.primary }]]}
          >
            <Text style={[styles.tabText, { color: activeTab === 'Active' ? colors.text : colors.textSecondary }]}>Active Invoices</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('History')}
            style={[styles.tab, activeTab === 'History' && [styles.activeTab, { borderBottomColor: COLORS.primary }]]}
          >
            <Text style={[styles.tabText, { color: activeTab === 'History' ? colors.text : colors.textSecondary }]}>Billing History</Text>
          </TouchableOpacity>
        </View>

        {/* Invoice List */}
        <View style={styles.listSection}>
          {MOCK_INVOICES
            .filter(inv => activeTab === 'History' ? inv.status === 'Paid' : inv.status === 'Unpaid')
            .map(item => (
              <View key={item.id}>
                {renderInvoice({ item })}
              </View>
            ))}
        </View>

        {/* Security Assurance */}
        <View style={[styles.secureBanner, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <ShieldCheck size={20} color={COLORS.success} />
          <Text style={[styles.secureText, { color: colors.textSecondary }]}>
            All transactions are encrypted and processed securely. Our platform does not store your full card details.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  eliteHeaderContainer: {
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  summaryCard: {
    height: 180,
    borderRadius: 32,
    position: 'relative',
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
    marginBottom: 32,
  },
  summaryBackground: { ...StyleSheet.absoluteFillObject },
  summaryBloom: { position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: 100, opacity: 0.3 },
  summaryBloomSmall: { position: 'absolute', bottom: -30, left: -30, width: 100, height: 100, borderRadius: 50, opacity: 0.2 },
  summaryGlass: { ...StyleSheet.absoluteFillObject, padding: 24, justifyContent: 'space-between' },
  summaryTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  summaryLabel: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  summaryValue: { fontSize: 36, fontWeight: '900', marginTop: 4 },
  plusBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  summaryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: 16,
  },
  footerItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  footerText: { fontSize: 11, fontWeight: '700' },
  methodLink: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  methodLinkText: { fontSize: 11, fontWeight: 'bold' },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 24,
  },
  tab: {
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomWidth: 2,
  },
  tabText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  invoiceCard: {
    padding: 20,
    marginBottom: 16,
  },
  invoiceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  invoiceIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  invoiceMeta: {
    flex: 1,
  },
  invoiceId: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  invoiceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 2,
  },
  cardDivider: {
    height: 1,
    width: '100%',
    marginBottom: 16,
  },
  invoiceDetails: {
    gap: 12,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  invoiceAmount: {
    fontSize: 18,
    fontWeight: '900',
  },
  invoiceActions: {
    flexDirection: 'row',
    gap: 12,
  },
  payBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
  },
  downloadBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
  },
  secureBanner: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
    marginTop: 8,
  },
  secureText: {
    flex: 1,
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 16,
  }
});

